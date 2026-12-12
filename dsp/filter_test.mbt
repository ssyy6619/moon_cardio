///|
fn rms_slice(xs : Array[Double], start : Int32, end : Int32) -> Double {
  let mut acc = 0.0
  let count = end - start
  for i = start; i < end; i = i + 1 {
    acc += xs[i] * xs[i]
  }
  (acc / count.to_double()).sqrt()
}

///|
test "Butterworth lowpass passes 5 Hz and attenuates 80 Hz" {
  let fs = 360.0
  let n = 1800
  let low_sig = Array::makei(n, fn(i) {
    @math.sin(2.0 * @math.PI * 5.0 * i.to_double() / fs)
  })
  let high_sig = Array::makei(n, fn(i) {
    @math.sin(2.0 * @math.PI * 80.0 * i.to_double() / fs)
  })
  let lp = @dsp.butterworth_lowpass(20.0, fs)
  let out_low = @dsp.filtfilt_biquad(lp, low_sig)
  let out_high = @dsp.filtfilt_biquad(lp, high_sig)
  let rms_low_in = rms_slice(low_sig, 200, 1600)
  let rms_low_out = rms_slice(out_low, 200, 1600)
  let rms_high_out = rms_slice(out_high, 200, 1600)
  // Passband gain near 1.0; stopband heavily attenuated (>40 dB for 4th-order effective)
  assert_true((rms_low_out / rms_low_in - 1.0).abs() < 0.03)
  assert_true(rms_high_out < 0.01)
}

///|
test "Notch filter removes 50 Hz powerline interference while preserving 10 Hz" {
  let fs = 360.0
  let n = 2000
  let sig = Array::makei(n, fn(i) {
    let t = i.to_double() / fs
    @math.sin(2.0 * @math.PI * 10.0 * t) +
    0.5 * @math.sin(2.0 * @math.PI * 50.0 * t)
  })
  let pure_10 = Array::makei(n, fn(i) {
    let t = i.to_double() / fs
    @math.sin(2.0 * @math.PI * 10.0 * t)
  })
  let notch = @dsp.notch_filter(50.0, fs, q=30.0)
  let cleaned = @dsp.filtfilt_biquad(notch, sig)
  // Compare cleaned output against pure 10 Hz signal in steady interior
  let mut err_sq = 0.0
  for i = 400; i < 1600; i = i + 1 {
    let d = cleaned[i] - pure_10[i]
    err_sq += d * d
  }
  let rmse = (err_sq / 1200.0).sqrt()
  assert_true(rmse < 0.02)
}

///|
test "filtfilt preserves zero phase shift on impulse/R-peak timing" {
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=8.0,
    sampling_freq=360.0,
    mean_hr_bpm=60.0,
    lf_amp_ms=0.0,
    hf_amp_ms=0.0,
    baseline_wander_mv=0.4,
    powerline_mv=0.1,
  )
  let ecg = @synth.generate_ecg(cfg)
  let cleaned = @dsp.clean_ecg(
    ecg.samples,
    ecg.sampling_freq,
    lowcut_hz=0.5,
    highcut_hz=40.0,
    powerline_hz=Some(50.0),
  )
  // For each interior ground-truth R-peak, local maximum in cleaned ECG must remain within +/- 1 sample
  for b = 1; b < ecg.true_r_peaks.length() - 1; b = b + 1 {
    let r = ecg.true_r_peaks[b]
    let mut best_i = r
    let mut best_v = cleaned[r]
    for i = r - 10; i <= r + 10; i = i + 1 {
      if cleaned[i] > best_v {
        best_v = cleaned[i]
        best_i = i
      }
    }
    assert_true((best_i - r).abs() <= 1)
  }
}

///|
test "invalid filter cutoff raises DspError" {
  let r1 = Ok(@dsp.butterworth_lowpass(200.0, 360.0)) catch { e => Err(e) }
  assert_true(r1 is Err(@dsp.InvalidParameter(_)))
  let r2 = Ok(@dsp.butterworth_bandpass(40.0, 10.0, 360.0)) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@dsp.InvalidParameter(_)))
}
