///|
test "FFT and IFFT satisfy round-trip and Parseval energy conservation" {
  let n = 64
  let input = Array::makei(n, fn(i) {
    let x = @math.sin(2.0 * @math.PI * 5.0 * i.to_double() / n.to_double()) +
      0.4 * @math.cos(2.0 * @math.PI * 13.0 * i.to_double() / n.to_double())
    @dsp.Complex::new(x, 0.0)
  })
  let spec = @dsp.fft_radix2(input)
  let recovered = @dsp.ifft_radix2(spec)

  let mut time_energy = 0.0
  let mut freq_energy = 0.0
  for i = 0; i < n; i = i + 1 {
    assert_true((recovered[i].re - input[i].re).abs() < 1.0e-10)
    assert_true(recovered[i].im.abs() < 1.0e-10)
    time_energy += input[i].norm_sq()
    freq_energy += spec[i].norm_sq()
  }
  assert_true((time_energy - freq_energy / n.to_double()).abs() < 1.0e-9)
}

///|
test "Welch PSD locates exact LF (0.10 Hz) and HF (0.25 Hz) peaks and conserves variance" {
  // 4 Hz uniform signal for 256 s = 1024 samples
  // Variance of A1*sin(w1 t) + A2*sin(w2 t) = (A1^2 + A2^2)/2 = (40^2 + 30^2)/2 = 1250 ms^2
  let fs = 4.0
  let n = 1024
  let sig = Array::makei(n, fn(i) {
    let t = i.to_double() / fs
    850.0 +
    40.0 * @math.sin(2.0 * @math.PI * 0.10 * t) +
    30.0 * @math.sin(2.0 * @math.PI * 0.25 * t)
  })
  let psd = @dsp.welch_psd(sig, fs, nperseg=256, nfft=1024)
  let lf_peak = @dsp.peak_frequency(psd, 0.04, 0.15)
  let hf_peak = @dsp.peak_frequency(psd, 0.15, 0.40)
  assert_true((lf_peak - 0.10).abs() < 0.01)
  assert_true((hf_peak - 0.25).abs() < 0.01)

  let lf_power = @dsp.band_power(psd, 0.04, 0.15) // expected ~ 40^2 / 2 = 800
  let hf_power = @dsp.band_power(psd, 0.15, 0.40) // expected ~ 30^2 / 2 = 450
  assert_true((lf_power - 800.0).abs() < 80.0)
  assert_true((hf_power - 450.0).abs() < 50.0)
}

///|
test "Lomb-Scargle PSD recovers LF and HF frequencies directly from unevenly spaced beats" {
  let rrs = @synth.generate_rr_tachogram(
    240.0,
    mean_hr_bpm=70.0,
    lf_amp_ms=30.0,
    lf_freq_hz=0.10,
    hf_amp_ms=40.0,
    hf_freq_hz=0.25,
  )
  let times = @dsp.rr_timestamps_sec(rrs)
  let psd = @dsp.lomb_scargle_psd(
    times,
    rrs,
    f_min_hz=0.0033,
    f_max_hz=0.50,
    num_freqs=500,
  )
  let lf_peak = @dsp.peak_frequency(psd, 0.04, 0.15)
  let hf_peak = @dsp.peak_frequency(psd, 0.15, 0.40)
  assert_true((lf_peak - 0.10).abs() < 0.01)
  assert_true((hf_peak - 0.25).abs() < 0.01)

  let lf_pow = @dsp.band_power(psd, 0.04, 0.15) // ~ 30^2 / 2 = 450
  let hf_pow = @dsp.band_power(psd, 0.15, 0.40) // ~ 40^2 / 2 = 800
  assert_true(hf_pow > lf_pow)
  assert_true((lf_pow - 450.0).abs() < 120.0)
  assert_true((hf_pow - 800.0).abs() < 180.0)
}

///|
test "Burg AR(p) model guarantees stable poles, recovers AR(2) coefficients, and conserves Parseval variance" {
  // 1. Recover true AR(2) process: x[n] = 1.2*x[n-1] - 0.65*x[n-2] + e[n]
  let mut s2 = 42UL
  let ar2_seq : Array[Double] = [0.0, 0.0]
  for _i = 0; _i < 600; _i = _i + 1 {
    s2 = s2 * 6364136223846793005UL + 1442695040888963407UL
    let e = ((s2 >> 33).to_double() / 2147483648.0 - 0.5) * 2.0
    let len = ar2_seq.length()
    ar2_seq.push(1.2 * ar2_seq[len - 1] - 0.65 * ar2_seq[len - 2] + e)
  }
  let steady : Array[Double] = Array::makei(500, fn(i) { ar2_seq[i + 100] })
  let m2 = @dsp.fit_burg_ar(steady, order=2)
  assert_true((m2.coeffs[0] - 1.0).abs() < 1.0e-12)
  assert_true((m2.coeffs[1] - -1.2).abs() < 0.08)
  assert_true((m2.coeffs[2] - 0.65).abs() < 0.08)

  // 2. Realistic HRV-like dual-band stochastic signal (0.10 Hz LF + 0.25 Hz HF + physiological noise)
  let fs = 4.0
  let n = 480
  let mut state = 135792468UL
  let sig = Array::makei(n, fn(i) {
    state = state * 6364136223846793005UL + 1442695040888963407UL
    let jitter = ((state >> 33).to_double() / 2147483648.0 - 0.5) * 30.0
    let t = i.to_double() / fs
    850.0 +
    30.0 * @math.sin(2.0 * @math.PI * 0.10 * t) +
    40.0 * @math.sin(2.0 * @math.PI * 0.25 * t) +
    jitter
  })
  let model = @dsp.fit_burg_ar(sig, order=16)
  assert_eq(model.order, 16)
  for k in model.reflection_coeffs {
    assert_true(k.abs() < 1.0)
  }

  let psd = @dsp.burg_ar_psd(sig, fs, order=16, nfft=4096)
  let lf_pk = @dsp.peak_frequency(psd, 0.04, 0.15)
  let hf_pk = @dsp.peak_frequency(psd, 0.15, 0.40)
  assert_true((lf_pk - 0.10).abs() < 0.01)
  assert_true((hf_pk - 0.25).abs() < 0.01)

  // Parseval conservation: integral of AR PSD over [0, fs/2] must closely match sample variance
  let mut mean = 0.0
  for x in sig {
    mean += x
  }
  mean /= n.to_double()
  let mut sig_var = 0.0
  for x in sig {
    let d = x - mean
    sig_var += d * d
  }
  sig_var /= n.to_double()
  let total_var = @dsp.band_power(psd, 0.0, 0.5 * fs)
  assert_true((total_var - sig_var).abs() / sig_var < 0.05)
}
