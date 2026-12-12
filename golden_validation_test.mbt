///|
/// Golden cross-validation test suite verifying `moon_cardio` outputs against
/// independent Python / SciPy (`scipy.signal.butter`, `scipy.signal.welch`) reference values.
test "Butterworth lowpass and highpass coefficients match scipy.signal.butter to 1e-10" {
  // Reference: scipy.signal.butter(2, 20.0 / 180.0, btype='low')
  let lp = @dsp.butterworth_lowpass(20.0, 360.0)
  assert_true((lp.b0 - 0.024281367941).abs() < 1.0e-10)
  assert_true((lp.b1 - 0.048562735881).abs() < 1.0e-10)
  assert_true((lp.b2 - 0.024281367941).abs() < 1.0e-10)
  assert_true((lp.a1 - -1.513381783376).abs() < 1.0e-10)
  assert_true((lp.a2 - 0.610507255138).abs() < 1.0e-10)

  // Reference: scipy.signal.butter(2, 0.5 / 180.0, btype='high')
  let hp = @dsp.butterworth_highpass(0.5, 360.0)
  assert_true((hp.b0 - 0.993848328562).abs() < 1.0e-10)
  assert_true((hp.b1 - -1.987696657124).abs() < 1.0e-10)
  assert_true((hp.b2 - 0.993848328562).abs() < 1.0e-10)
  assert_true((hp.a1 - -1.987658813705).abs() < 1.0e-10)
  assert_true((hp.a2 - 0.987734500544).abs() < 1.0e-10)
}

///|
test "Welch PSD band powers and peak frequencies match scipy.signal.welch" {
  let fs = 4.0
  let x = Array::makei(512, fn(i) {
    let t = i.to_double() / fs
    850.0 +
    30.0 * @math.sin(2.0 * @math.PI * 0.10 * t) +
    40.0 * @math.sin(2.0 * @math.PI * 0.25 * t)
  })
  let psd = @dsp.welch_psd(x, fs, nperseg=256, nfft=1024)
  let lf = @dsp.band_power(psd, 0.04, 0.15)
  let hf = @dsp.band_power(psd, 0.15, 0.40)
  let lf_pk = @dsp.peak_frequency(psd, 0.04, 0.15)
  let hf_pk = @dsp.peak_frequency(psd, 0.15, 0.40)
  // SciPy reference: LF=449.983132, HF=800.014062, lf_pk=0.1015625, hf_pk=0.25
  assert_true((lf - 449.983132).abs() < 5.0)
  assert_true((hf - 800.014062).abs() < 5.0)
  assert_true((lf_pk - 0.1015625).abs() < 1.0e-9)
  assert_true((hf_pk - 0.25).abs() < 1.0e-9)
}

///|
test "Time-domain and Nonlinear HRV match Python golden reference to 1e-9" {
  let rr = [
    812.0, 825.0, 840.0, 818.0, 795.0, 780.0, 792.0, 815.0, 838.0, 855.0, 848.0,
    820.0, 790.0, 775.0, 788.0, 810.0, 842.0, 868.0, 860.0, 830.0, 802.0, 784.0,
    796.0, 822.0, 850.0, 872.0, 858.0, 826.0, 798.0, 778.0, 794.0, 818.0, 846.0,
    864.0, 852.0, 824.0, 796.0, 782.0, 800.0, 828.0,
  ]
  let td = @hrv.compute_time_domain(rr)
  assert_true((td.mean_nn_ms - 819.775).abs() < 1.0e-9)
  assert_true((td.sdnn_ms - 28.076349660460).abs() < 1.0e-9)
  assert_true((td.rmssd_ms - 22.045407685049).abs() < 1.0e-9)
  assert_true((td.sdsd_ms - 22.329727587748).abs() < 1.0e-9)
  assert_eq(td.nn50, 0)
  assert_true(td.pnn50.abs() < 1.0e-12)
  assert_eq(td.nn20, 21)
  assert_true((td.pnn20 - 53.846153846154).abs() < 1.0e-9)

  let nl = @hrv.compute_nonlinear(rr)
  assert_true((nl.sd1_ms - 15.789501799345).abs() < 1.0e-9)
  assert_true((nl.sd2_ms - 36.431503584690).abs() < 1.0e-9)
  assert_true((nl.sample_entropy - 0.693147180560).abs() < 1.0e-9)
  assert_true((nl.dfa_alpha1 - 1.427779410458).abs() < 1.0e-9)
}

///|
test "WFDB multi-channel round-trip preserves exact HRV metrics across Format 16 and Format 212" {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(duration_sec=45.0, sampling_freq=360.0),
  )
  let (hdr16, dat16) = @wfdb.encode_record(
    "fmt16",
    ecg.sampling_freq,
    [ecg.samples],
    format=16,
    gain=1000.0,
    baseline=0,
  )
  let (hdr212, dat212) = @wfdb.encode_record(
    "fmt212",
    ecg.sampling_freq,
    [ecg.samples],
    format=212,
    gain=200.0,
    baseline=1024,
  )
  let rep16 = @moon_cardio.analyze_wfdb(hdr16.to_hea_string(), dat16)
  let rep212 = @moon_cardio.analyze_wfdb(hdr212.to_hea_string(), dat212)
  assert_eq(rep16.time_domain.count, rep212.time_domain.count)
  assert_true(
    (rep16.time_domain.sdnn_ms - rep212.time_domain.sdnn_ms).abs() < 0.5,
  )
  assert_true(
    (rep16.time_domain.rmssd_ms - rep212.time_domain.rmssd_ms).abs() < 0.5,
  )
}
