///|
test "web bridge returns valid JSON payloads across synthetic, MIT-BIH presets, and RR text" {
  let s_json = @web.run_synthetic_web(30.0, 72.0, 20.0, 35.0, 0.2, 0.05, 0.02)
  let s_parsed = @json.parse(s_json[:])
  assert_true(s_parsed is Object(_))
  assert_true(s_json.contains("\"ok\":true"))
  assert_true(s_json.contains("\"qtc_bazett_ms\""))

  for id in ["100", "101", "119"] {
    let m_json = @web.run_mitbih_preset_web(id)
    let m_parsed = @json.parse(m_json[:])
    assert_true(m_parsed is Object(_))
    assert_true(m_json.contains("\"ok\":true"))
    assert_true(m_json.contains("\"checksum_verified\":true"))
    assert_true(m_json.contains("\"f1_percent\":100.00"))
  }

  // Test RR text parsing with header, comments, and auto-detected seconds -> ms conversion
  let rr_csv =
    #|# Polar H10 export
    #|rr_sec
    #|0.812, 0.825, 0.840, 0.818, 0.795, 0.780, 0.792, 0.815, 0.838, 0.855
    #|0.848, 0.820, 0.790, 0.775, 0.788, 0.810, 0.842, 0.868, 0.860, 0.830
  let r_json = @web.analyze_rr_text_web(rr_csv, "polar_demo")
  let r_parsed = @json.parse(r_json[:])
  assert_true(r_parsed is Object(_))
  assert_true(r_json.contains("\"ok\":true"))
  assert_true(r_json.contains("\"polar_demo\""))

  // Error path stays structured JSON without throwing
  let err_json = @web.run_mitbih_preset_web("999")
  let err_parsed = @json.parse(err_json[:])
  assert_true(err_parsed is Object(_))
  assert_true(err_json.contains("\"ok\":false"))
}
