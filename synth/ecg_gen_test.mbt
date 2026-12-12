///|
test "pqrst_wave has expected Lead II P, Q, R, S, T polarities" {
  assert_true(@synth.pqrst_wave(-0.160) > 0.10) // P wave positive
  assert_true(@synth.pqrst_wave(-0.024) < -0.05) // Q wave negative
  assert_true(@synth.pqrst_wave(0.0) > 1.15) // R peak sharp positive
  assert_true(@synth.pqrst_wave(0.026) < -0.15) // S wave negative
  assert_true(@synth.pqrst_wave(0.255) > 0.25) // T wave positive
}

///|
test "generate_ecg produces clean R-peaks matching ground truth" {
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=10.0,
    sampling_freq=360.0,
    mean_hr_bpm=60.0,
    lf_amp_ms=0.0,
    hf_amp_ms=0.0,
  )
  let ecg = @synth.generate_ecg(cfg)
  assert_eq(ecg.samples.length(), 3600)
  // At 60 bpm from t=0.5s to t=9.65s -> 10 beats (0.5, 1.5, ..., 9.5)
  assert_eq(ecg.true_r_peaks.length(), 10)
  for r in ecg.true_r_peaks {
    assert_true(ecg.samples[r] > 1.1)
  }
  for rr in ecg.true_rr_ms {
    assert_true((rr - 1000.0).abs() < 5.0)
  }
}

///|
test "generate_ecg with noise is deterministic for identical seed" {
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=5.0,
    baseline_wander_mv=0.25,
    powerline_mv=0.08,
    noise_std_mv=0.03,
    seed=12345UL,
  )
  let a = @synth.generate_ecg(cfg)
  let b = @synth.generate_ecg(cfg)
  assert_eq(a.samples, b.samples)
  assert_eq(a.true_r_peaks, b.true_r_peaks)
}

///|
test "generate_rr_tachogram preserves mean HR and physiological bounds" {
  let rrs = @synth.generate_rr_tachogram(
    120.0,
    mean_hr_bpm=75.0,
    lf_amp_ms=20.0,
    hf_amp_ms=30.0,
    jitter_ms=5.0,
  )
  assert_true(rrs.length() > 130)
  let mut sum = 0.0
  for rr in rrs {
    assert_true(rr >= 300.0 && rr <= 2000.0)
    sum += rr
  }
  let mean = sum / rrs.length().to_double()
  // 75 bpm -> 800 ms mean RR
  assert_true((mean - 800.0).abs() < 20.0)
}
