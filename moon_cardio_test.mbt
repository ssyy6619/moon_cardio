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
