///|
test "Poincaré SD1 and SD2 satisfy exact Brennan identity SD1^2 + SD2^2 = 2 * SDNN^2" {
  let nn = @synth.generate_rr_tachogram(
    180.0,
    mean_hr_bpm=72.0,
    lf_amp_ms=25.0,
    hf_amp_ms=35.0,
    jitter_ms=6.0,
  )
  let td = @hrv.compute_time_domain(nn)
  let nl = @hrv.compute_nonlinear(nn)

  // Exact mathematical identities (Brennan et al., IEEE TBME 2001)
  assert_true((nl.sd1_ms - td.sdsd_ms / 2.0.sqrt()).abs() < 1.0e-10)
  let lhs = nl.sd1_ms * nl.sd1_ms + nl.sd2_ms * nl.sd2_ms
  let rhs = 2.0 * td.sdnn_ms * td.sdnn_ms
  assert_true((lhs - rhs).abs() < 1.0e-8)
  assert_true(nl.ellipse_area_ms2 > 0.0)
  assert_true(nl.csi > 0.0 && nl.cvi > 0.0)
}

///|
test "Sample Entropy distinguishes regular sinusoid from noisy tachogram" {
  // Pure periodic oscillation -> very low entropy
  let regular = Array::makei(120, fn(i) {
    850.0 + 30.0 * @math.sin(2.0 * @math.PI * i.to_double() / 10.0)
  })
  // Multi-component noisy tachogram -> significantly higher entropy
  let noisy = @synth.generate_rr_tachogram(
    150.0,
    mean_hr_bpm=72.0,
    lf_amp_ms=15.0,
    hf_amp_ms=15.0,
    jitter_ms=25.0,
    seed=999UL,
  )
  let se_reg = @hrv.sample_entropy(regular)
  let se_noisy = @hrv.sample_entropy(noisy)
  let ae_reg = @hrv.approx_entropy(regular)
  let ae_noisy = @hrv.approx_entropy(noisy)
  assert_true(se_noisy > se_reg + 0.5)
  assert_true(ae_noisy > ae_reg + 0.3)
}

///|
test "DFA alpha1 distinguishes uncorrelated white noise (~0.5) from Brownian walk (~1.5)" {
  // Deterministic LCG-generated white noise & integrated Brownian walk
  let white : Array[Double] = []
  let brown : Array[Double] = []
  let mut state = 123456789UL
  let mut walk = 0.0
  for _i = 0; _i < 400; _i = _i + 1 {
    state = state * 6364136223846793005UL + 1442695040888963407UL
    let u = (state >> 33).to_double() / 2147483648.0 - 0.5
    white.push(u)
    walk += u
    brown.push(walk)
  }
  let a1_white = @hrv.dfa_exponent(white, 4, 16)
  let a1_brown = @hrv.dfa_exponent(brown, 4, 16)
  assert_true(a1_white > 0.30 && a1_white < 0.75)
  assert_true(a1_brown > 1.25 && a1_brown < 1.75)
}

///|
test "Welch, Lomb-Scargle, and Burg AR frequency-domain HRV agree on LF/HF ratio and peaks" {
  let nn = @synth.generate_rr_tachogram(
    300.0,
    mean_hr_bpm=70.0,
    lf_amp_ms=20.0,
    lf_freq_hz=0.10,
    hf_amp_ms=40.0,
    hf_freq_hz=0.25,
    jitter_ms=5.0,
    seed=2026UL,
  )
  let welch = @hrv.compute_frequency_domain_welch(nn)
  let lomb = @hrv.compute_frequency_domain_lomb(nn)
  let ar = @hrv.compute_frequency_domain_ar(nn, order=16)

  // All three methods must locate LF peak at ~0.10 Hz and HF peak at ~0.25 Hz
  assert_true((welch.lf_peak_hz - 0.10).abs() < 0.015)
  assert_true((welch.hf_peak_hz - 0.25).abs() < 0.015)
  assert_true((lomb.lf_peak_hz - 0.10).abs() < 0.015)
  assert_true((lomb.hf_peak_hz - 0.25).abs() < 0.015)
  assert_true((ar.lf_peak_hz - 0.10).abs() < 0.015)
  assert_true((ar.hf_peak_hz - 0.25).abs() < 0.015)

  // Normalized units must sum to 100
  assert_true((welch.lf_norm + welch.hf_norm - 100.0).abs() < 1.0e-9)
  assert_true((lomb.lf_norm + lomb.hf_norm - 100.0).abs() < 1.0e-9)
  assert_true((ar.lf_norm + ar.hf_norm - 100.0).abs() < 1.0e-9)

  // Since LF amp=20 and HF amp=40 -> power ratio LF/HF should be ~ (20/40)^2 = 0.25
  assert_true(welch.lf_hf_ratio > 0.15 && welch.lf_hf_ratio < 0.40)
  assert_true(lomb.lf_hf_ratio > 0.15 && lomb.lf_hf_ratio < 0.40)
  assert_true(ar.lf_hf_ratio > 0.15 && ar.lf_hf_ratio < 0.45)
}

///|
test "Baevsky Stress Index matches exact formula and separates relaxed vs stressed HRV" {
  // Hand-verified sequence: 10 intervals in [700, 900] ms -> MxDMn = 0.200 s
  // 50 ms bins: [700,750), [750,800), [800,850), [850,900], [900,950)
  // Put 6 beats in [800,850) -> Mo = 825 ms = 0.825 s, AMo = 60%
  // SI = 60 / (2 * 0.825 * 0.200) = 60 / 0.33 = 181.8181818...
  let hand = [
    700.0, 760.0, 805.0, 810.0, 815.0, 820.0, 825.0, 830.0, 870.0, 900.0,
  ]
  let sm = @hrv.compute_stress_index(hand)
  assert_true((sm.mo_sec - 0.825).abs() < 1.0e-9)
  assert_true((sm.amo_percent - 60.0).abs() < 1.0e-9)
  assert_true((sm.mxdmn_sec - 0.200).abs() < 1.0e-9)
  assert_true((sm.stress_index - 60.0 / 0.33).abs() < 1.0e-9)
  assert_true((sm.stress_index_sqrt - (60.0 / 0.33).sqrt()).abs() < 1.0e-9)

  // Physiological sanity: stressed low-variability HR (95 bpm, tight RR) >> relaxed (62 bpm, wide RSA)
  let relaxed = @synth.generate_rr_tachogram(
    180.0,
    mean_hr_bpm=62.0,
    lf_amp_ms=35.0,
    hf_amp_ms=45.0,
    jitter_ms=10.0,
  )
  let stressed = @synth.generate_rr_tachogram(
    180.0,
    mean_hr_bpm=95.0,
    lf_amp_ms=8.0,
    hf_amp_ms=5.0,
    jitter_ms=3.0,
  )
  let si_rel = @hrv.compute_stress_index(relaxed)
  let si_str = @hrv.compute_stress_index(stressed)
  assert_true(si_str.stress_index > si_rel.stress_index * 4.0)
}
