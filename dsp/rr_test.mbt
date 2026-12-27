///|
test "clean_rr_intervals detects and interpolates ectopic PVC and missing beat" {
  // Steady ~800 ms sinus rhythm with one ectopic 420 ms beat (index 5) and one 1700 ms pause (index 10)
  let raw = [
    800.0, 805.0, 795.0, 802.0, 798.0, 420.0, 804.0, 796.0, 801.0, 799.0, 1700.0,
    803.0, 797.0, 800.0,
  ]
  let cleaned = @dsp.clean_rr_intervals(raw)
  assert_eq(cleaned.rejected_indices, [5, 10])
  assert_eq(cleaned.nn_ms.length(), raw.length())
  // Interpolated values should sit right between neighbors (~800 ms)
  assert_true((cleaned.nn_ms[5] - 801.0).abs() < 1.0e-6)
  assert_true((cleaned.nn_ms[10] - 801.0).abs() < 1.0e-6)
  assert_true((cleaned.artifact_ratio - 2.0 / 14.0).abs() < 1.0e-9)

  // Non-interpolated mode drops flagged beats
  let dropped = @dsp.clean_rr_intervals(raw, interpolate=false)
  assert_eq(dropped.nn_ms.length(), 12)
}

///|
test "natural cubic spline accurately reconstructs smooth 0.25 Hz sinusoid" {
  let times : Array[Double] = []
  let vals : Array[Double] = []
  // Uneven heartbeat timestamps (~0.8s spacing)
  let mut t = 0.0
  for i = 0; i < 40; i = i + 1 {
    times.push(t)
    vals.push(800.0 + 40.0 * @math.sin(2.0 * @math.PI * 0.25 * t))
    t += 0.78 + 0.04 * (i % 3).to_double()
  }
  let resampled = @dsp.resample_cubic_spline(times, vals, target_fs=4.0)
  assert_eq(resampled.sampling_freq, 4.0)
  assert_true(resampled.values.length() > 100)
  // Check accuracy in interior against analytical sinusoid
  let mut max_err = 0.0
  for i = 8; i < resampled.values.length() - 8; i = i + 1 {
    let expected = 800.0 +
      40.0 * @math.sin(2.0 * @math.PI * 0.25 * resampled.times_sec[i])
    let err = (resampled.values[i] - expected).abs()
    if err > max_err {
      max_err = err
    }
  }
  assert_true(max_err < 1.5)
}

///|
test "r_peaks_to_rr_ms converts sample indices accurately" {
  let peaks = [360, 720, 1008, 1368]
  let rr = @dsp.r_peaks_to_rr_ms(peaks, 360.0)
  assert_eq(rr.length(), 3)
  assert_true((rr[0] - 1000.0).abs() < 1.0e-9)
  assert_true((rr[1] - 800.0).abs() < 1.0e-9)
  assert_true((rr[2] - 1000.0).abs() < 1.0e-9)
}

///|
test "parse_rr_csv handles headers, comments, mixed delimiters, and seconds auto-conversion" {
  let csv_sec =
    #|# Polar H10 export
    #|rr_interval_sec
    #|0.800, 0.850; 0.790
    #|0.820 0.810
  let ms = @dsp.parse_rr_csv(csv_sec)
  assert_eq(ms.length(), 5)
  assert_true((ms[0] - 800.0).abs() < 1.0e-9)
  assert_true((ms[1] - 850.0).abs() < 1.0e-9)
  assert_true((ms[4] - 810.0).abs() < 1.0e-9)

  // Already in milliseconds -> kept unchanged
  let csv_ms = "rr_ms\n795, 810, 825, 800"
  let kept = @dsp.parse_rr_csv(csv_ms)
  assert_eq(kept, [795.0, 810.0, 825.0, 800.0])

  // Multi-column wearable CSV with timestamp + RR header
  let csv_two_col =
    #|# Kubios / Polar export
    #|timestamp_s,rr_ms
    #|0.812,812.0
    #|1.637,825.0
    #|2.477,840.0
  assert_eq(@dsp.parse_rr_csv(csv_two_col), [812.0, 825.0, 840.0])

  // Headerless 2-column (monotonic timestamp, RR in seconds)
  let csv_pair = "0.80,0.800\n1.62,0.820\n2.45,0.830\n3.26,0.810"
  let pair_ms = @dsp.parse_rr_csv(csv_pair)
  assert_eq(pair_ms.length(), 4)
  assert_true((pair_ms[0] - 800.0).abs() < 1.0e-9)
  assert_true((pair_ms[3] - 810.0).abs() < 1.0e-9)
}
