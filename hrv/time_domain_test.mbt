///|
test "time-domain HRV matches exact closed-form analytical values" {
  // Hand-verified sequence: [800, 860, 800, 860, 800]
  // Mean = 824.0 ms
  // Diffs = [+60, -60, +60, -60] -> RMSSD = 60.0 ms, NN50 = 4, pNN50 = 100%, NN20 = 4, pNN20 = 100%
  // Sample variance = (3*(24)^2 + 2*(36)^2) / 4 = (1728 + 2592) / 4 = 1080 -> SDNN = sqrt(1080) = 32.86335345
  let nn = [800.0, 860.0, 800.0, 860.0, 800.0]
  let m = @hrv.compute_time_domain(nn)
  assert_eq(m.count, 5)
  assert_true((m.mean_nn_ms - 824.0).abs() < 1.0e-12)
  assert_true((m.sdnn_ms - 1080.0.sqrt()).abs() < 1.0e-10)
  assert_true((m.rmssd_ms - 60.0).abs() < 1.0e-12)
  assert_eq(m.nn50, 4)
  assert_true((m.pnn50 - 100.0).abs() < 1.0e-12)
  assert_eq(m.nn20, 4)
  assert_true((m.pnn20 - 100.0).abs() < 1.0e-12)
  assert_true((m.median_nn_ms - 800.0).abs() < 1.0e-12)
  assert_true((m.min_hr_bpm - 60000.0 / 860.0).abs() < 1.0e-10)
  assert_true((m.max_hr_bpm - 60000.0 / 800.0).abs() < 1.0e-10)
}

///|
test "constant heart rate produces zero variability" {
  let nn = Array::make(20, 1000.0)
  let m = @hrv.compute_time_domain(nn)
  assert_true((m.mean_nn_ms - 1000.0).abs() < 1.0e-12)
  assert_true((m.mean_hr_bpm - 60.0).abs() < 1.0e-12)
  assert_true(m.sdnn_ms.abs() < 1.0e-12)
  assert_true(m.rmssd_ms.abs() < 1.0e-12)
  assert_eq(m.nn50, 0)
  assert_true(m.pnn50.abs() < 1.0e-12)
}

///|
test "geometric HTI and TINN are physiologically valid on 5-minute tachogram" {
  let nn = @synth.generate_rr_tachogram(
    300.0,
    mean_hr_bpm=68.0,
    lf_amp_ms=30.0,
    hf_amp_ms=40.0,
    jitter_ms=8.0,
  )
  let m = @hrv.compute_time_domain(nn)
  assert_true(m.hti > 3.0 && m.hti < 50.0)
  assert_true(m.tinn_ms > 50.0 && m.tinn_ms < 600.0)
  assert_true(m.sdnn_ms > 20.0 && m.sdnn_ms < 100.0)
}

///|
test "insufficient or non-positive NN raises HrvError" {
  let r1 = Ok(@hrv.compute_time_domain([800.0])) catch { e => Err(e) }
  assert_true(r1 is Err(@hrv.InsufficientData(_)))
  let r2 = Ok(@hrv.compute_time_domain([800.0, -50.0])) catch { e => Err(e) }
  assert_true(r2 is Err(@hrv.InsufficientData(_)))
}
