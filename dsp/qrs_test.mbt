///|
test "Pan-Tompkins achieves 100% F1 and <3ms error on clean 30s resting ECG" {
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=30.0,
    sampling_freq=360.0,
    mean_hr_bpm=72.0,
    lf_amp_ms=25.0,
    hf_amp_ms=35.0,
  )
  let ecg = @synth.generate_ecg(cfg)
  let detected = @dsp.detect_r_peaks_pan_tompkins(
    ecg.samples,
    ecg.sampling_freq,
  )
  let m = @dsp.evaluate_r_peaks(
    detected,
    ecg.true_r_peaks,
    ecg.sampling_freq,
    tolerance_ms=30.0,
  )
  assert_eq(m.false_negatives, 0)
  assert_eq(m.false_positives, 0)
  assert_true(m.f1 > 0.999)
  assert_true(m.mean_abs_error_ms < 3.0)
}

///|
test "Pan-Tompkins maintains >98% F1 under strong baseline wander, 50Hz hum, and Gaussian noise" {
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=30.0,
    sampling_freq=360.0,
    mean_hr_bpm=78.0,
    lf_amp_ms=30.0,
    hf_amp_ms=40.0,
    baseline_wander_mv=0.45,
    powerline_mv=0.12,
    noise_std_mv=0.05,
    seed=20261212UL,
  )
  let ecg = @synth.generate_ecg(cfg)
  let detected = @dsp.detect_r_peaks_pan_tompkins(
    ecg.samples,
    ecg.sampling_freq,
  )
  let m = @dsp.evaluate_r_peaks(
    detected,
    ecg.true_r_peaks,
    ecg.sampling_freq,
    tolerance_ms=40.0,
  )
  assert_true(m.sensitivity >= 0.98)
  assert_true(m.ppv >= 0.98)
  assert_true(m.mean_abs_error_ms < 6.0)
}

///|
test "Pan-Tompkins handles tachycardia (135 bpm) and bradycardia (45 bpm)" {
  let fast = @synth.generate_ecg(
    @synth.EcgSimConfig::default(
      duration_sec=20.0,
      sampling_freq=250.0,
      mean_hr_bpm=135.0,
      lf_amp_ms=10.0,
      hf_amp_ms=10.0,
    ),
  )
  let det_fast = @dsp.detect_r_peaks_pan_tompkins(
    fast.samples,
    fast.sampling_freq,
  )
  let mf = @dsp.evaluate_r_peaks(
    det_fast,
    fast.true_r_peaks,
    fast.sampling_freq,
  )
  assert_true(mf.f1 >= 0.98)

  let slow = @synth.generate_ecg(
    @synth.EcgSimConfig::default(
      duration_sec=25.0,
      sampling_freq=250.0,
      mean_hr_bpm=45.0,
      lf_amp_ms=15.0,
      hf_amp_ms=15.0,
    ),
  )
  let det_slow = @dsp.detect_r_peaks_pan_tompkins(
    slow.samples,
    slow.sampling_freq,
  )
  let ms = @dsp.evaluate_r_peaks(
    det_slow,
    slow.true_r_peaks,
    slow.sampling_freq,
  )
  assert_true(ms.f1 >= 0.98)
}

///|
test "Pan-Tompkins handles inverted lead polarity" {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(duration_sec=15.0, sampling_freq=360.0),
  )
  let inverted = Array::makei(ecg.samples.length(), fn(i) { -ecg.samples[i] })
  let det = @dsp.detect_r_peaks_pan_tompkins(inverted, ecg.sampling_freq)
  let m = @dsp.evaluate_r_peaks(det, ecg.true_r_peaks, ecg.sampling_freq)
  assert_true(m.f1 >= 0.98)
}
