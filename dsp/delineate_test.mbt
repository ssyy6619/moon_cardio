///|
test "delineate_ecg accurately recovers clinical PR, QRS, QT, QTc and averaged beat template" {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(
      duration_sec=20.0,
      sampling_freq=360.0,
      mean_hr_bpm=70.0,
      lf_amp_ms=15.0,
      hf_amp_ms=20.0,
    ),
  )
  let peaks = @dsp.detect_r_peaks_pan_tompkins(ecg.samples, ecg.sampling_freq)
  let morph = @dsp.delineate_ecg(ecg.samples, peaks, ecg.sampling_freq)

  assert_true(morph.beat_count >= 18)
  // Expected Lead II synthetic morphology: PR ~ 165ms, QRS ~ 88ms, QT ~ 393ms, QTcB ~ 424ms
  assert_true(morph.median_pr_ms > 130.0 && morph.median_pr_ms < 210.0)
  assert_true(morph.median_qrs_ms > 60.0 && morph.median_qrs_ms < 120.0)
  assert_true(morph.median_qt_ms > 340.0 && morph.median_qt_ms < 450.0)
  assert_true(morph.qtc_bazett_ms > 370.0 && morph.qtc_bazett_ms < 480.0)
  assert_true(
    morph.qtc_fridericia_ms > 360.0 && morph.qtc_fridericia_ms < 470.0,
  )
  assert_true(
    morph.median_r_amplitude_mv > 1.0 && morph.median_r_amplitude_mv < 1.5,
  )

  // Check fiducial ordering on an interior beat: P_onset < P_peak < Q_onset <= Q_peak < R < S <= S_offset < T_peak < T_offset
  let b = morph.beats[morph.beat_count / 2]
  assert_true(b.p_onset < b.p_peak)
  assert_true(b.p_peak < b.q_onset)
  assert_true(b.q_onset <= b.q_peak)
  assert_true(b.q_peak < b.r_peak)
  assert_true(b.r_peak < b.s_peak)
  assert_true(b.s_peak <= b.s_offset)
  assert_true(b.s_offset < b.t_peak)
  assert_true(b.t_peak < b.t_offset)

  // Beat-averaged template peak should sit at pre_s = round(0.250 * 360) = 90
  assert_eq(morph.average_beat.length(), 90 + 162 + 1)
  assert_true(morph.average_beat[90] > 1.15)
}
