///|
test "assess_ecg_sqi distinguishes clean ECG (Good) from flatline and heavy drift (Poor)" {
  let clean = @synth.generate_ecg(
    @synth.EcgSimConfig::default(duration_sec=15.0, sampling_freq=360.0),
  )
  let sqi_good = @dsp.assess_ecg_sqi(clean.samples, clean.sampling_freq)
  assert_eq(sqi_good.grade, @dsp.Good)
  assert_true(sqi_good.kurtosis > 8.0)
  assert_true(sqi_good.baseline_power_ratio > 0.85)
  assert_true(sqi_good.flatline_ratio < 0.05)

  // Flatline (detached electrode)
  let flat = Array::make(1000, 0.5)
  let sqi_flat = @dsp.assess_ecg_sqi(flat, 360.0)
  assert_eq(sqi_flat.grade, @dsp.Poor)
  assert_true(sqi_flat.flatline_ratio > 0.99)

  // Pure low-frequency sine wave (massive baseline artifact, no QRS spikes -> kurtosis ~ 1.5)
  let drift = Array::makei(2000, fn(i) {
    2.0 * @math.sin(2.0 * @math.PI * 0.25 * i.to_double() / 360.0)
  })
  let sqi_drift = @dsp.assess_ecg_sqi(drift, 360.0)
  assert_eq(sqi_drift.grade, @dsp.Poor)
  assert_true(sqi_drift.kurtosis < 2.0)
}

///|
test "estimate_respiration_rate recovers exact 15 breaths/min (0.25 Hz) from RSA and amplitude modulation" {
  // 0.25 Hz breathing = 15.0 breaths/min
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(
      duration_sec=90.0,
      sampling_freq=360.0,
      mean_hr_bpm=72.0,
      lf_amp_ms=5.0,
      hf_amp_ms=40.0,
    ),
  )
  let peaks = @dsp.detect_r_peaks_pan_tompkins(ecg.samples, ecg.sampling_freq)
  let edr_rsa = @dsp.estimate_respiration_rate(
    ecg.samples,
    peaks,
    ecg.sampling_freq,
    use_amplitude=false,
  )
  assert_true((edr_rsa.resp_rate_bpm - 15.0).abs() < 1.0)
  assert_true(edr_rsa.spectral_purity > 0.4)

  // Also verify amplitude-modulated ECG (thoracic impedance at 0.30 Hz = 18 breaths/min)
  let modulated = Array::makei(ecg.samples.length(), fn(i) {
    let t = i.to_double() / ecg.sampling_freq
    let env = 1.0 + 0.25 * @math.sin(2.0 * @math.PI * 0.30 * t)
    ecg.samples[i] * env
  })
  let edr_amp = @dsp.estimate_respiration_rate(
    modulated,
    peaks,
    ecg.sampling_freq,
    use_amplitude=true,
  )
  assert_true((edr_amp.resp_rate_bpm - 18.0).abs() < 1.2)
  assert_eq(edr_amp.method_name, "EDR-Amplitude")
}
