///|
test "end-to-end WFDB Format 212 -> Pan-Tompkins -> HRV -> SVG pipeline" {
  let (report, ecg_svg, pc_svg, psd_svg) = @moon_cardio.run_synthetic_demo()
  assert_eq(report.record_name, "demo_mitbih_212")
  assert_true(report.time_domain.count > 120)
  // Mean HR should closely track 70 bpm
  assert_true((report.time_domain.mean_hr_bpm - 70.0).abs() < 2.0)
  // Both Welch and Lomb-Scargle should identify ~0.10 Hz LF and ~0.25 Hz HF peaks
  assert_true((report.freq_lomb.lf_peak_hz - 0.10).abs() < 0.02)
  assert_true((report.freq_lomb.hf_peak_hz - 0.25).abs() < 0.02)
  assert_true(report.nonlinear.sd1_ms > 5.0)
  assert_true(report.nonlinear.sd2_ms > 10.0)

  let md = report.to_markdown()
  assert_true(md.contains("# Clinical ECG & HRV Report"))
  assert_true(md.contains("SDNN"))
  assert_true(md.contains("Lomb-Scargle"))
  assert_true(md.contains("Burg-AR"))
  assert_true(md.contains("QTc (Bazett)"))
  assert_true(md.contains("Baevsky Stress Index"))

  let json_str = report.to_json_string()
  assert_true(json_str.contains("\"demo_mitbih_212\""))
  assert_true(json_str.contains("\"sample_entropy\""))
  assert_true(json_str.contains("\"burg_ar\""))
  assert_true(json_str.contains("\"qtc_bazett_ms\""))

  assert_true(ecg_svg.has_prefix("<svg "))
  assert_true(pc_svg.has_prefix("<svg "))
  assert_true(psd_svg.has_prefix("<svg "))
  let (tacho_svg, beat_svg) = @moon_cardio.render_extended_svgs(report)
  assert_true(tacho_svg.has_prefix("<svg "))
  assert_true(beat_svg.has_prefix("<svg "))
  assert_true(report.sqi is Some(_))
  assert_true(report.edr is Some(_))
  assert_true(report.morphology is Some(_))
}

///|
test "analyze_wfdb rejects out-of-range channel index" {
  let hea = "tiny 1 360 2\ntiny.dat 16 200 16 0 0 0 0 MLII\n"
  let dat = Bytes::from_array([b'\x00', b'\x00', b'\x00', b'\x00'])
  let r = Ok(@moon_cardio.analyze_wfdb(hea, dat, channel=3)) catch {
    e => Err(e)
  }
  assert_true(r is Err(@moon_cardio.InvalidChannel(3)))
}

///|
test "analyze_rr_csv parses wearable seconds CSV and runs full HRV report" {
  let csv =
    #|# Wearable export
    #|rr_sec
    #|0.812, 0.825, 0.840, 0.818, 0.795, 0.780, 0.792, 0.815, 0.838, 0.855
    #|0.848, 0.820, 0.790, 0.775, 0.788, 0.810, 0.842, 0.868, 0.860, 0.830
  let rep = @moon_cardio.analyze_rr_csv(csv, record_name="wearable_demo")
  assert_eq(rep.record_name, "wearable_demo")
  assert_eq(rep.time_domain.count, 20)
  assert_true(rep.time_domain.sdnn_ms > 20.0)
  assert_true(rep.stress.stress_index > 0.0)
}
