///|
test "parse canonical MIT-BIH 100.hea header" {
  let hea =
    #|100 2 360 650000
    #|100.dat 212 200 11 1024 995 -22131 0 MLII
    #|100.dat 212 200 11 1024 1011 20052 0 V5
    #|# 69 M 1085 1629 x1
    #|# Aldomet, Inderal
  let rec = @wfdb.parse_header(hea)
  assert_eq(rec.record_name, "100")
  assert_eq(rec.num_signals, 2)
  assert_eq(rec.sampling_freq, 360.0)
  assert_eq(rec.num_samples, 650000)
  assert_eq(rec.signals.length(), 2)
  assert_eq(rec.signals[0].file_name, "100.dat")
  assert_eq(rec.signals[0].format, 212)
  assert_eq(rec.signals[0].gain, 200.0)
  assert_eq(rec.signals[0].adc_res, 11)
  assert_eq(rec.signals[0].adc_zero, 1024)
  assert_eq(rec.signals[0].baseline, 1024)
  assert_eq(rec.signals[0].init_value, 995)
  assert_eq(rec.signals[0].checksum, -22131)
  assert_eq(rec.signals[0].description, "MLII")
  assert_eq(rec.signals[1].checksum, 20052)
  assert_eq(rec.signals[1].description, "V5")
  assert_eq(rec.comments, ["69 M 1085 1629 x1", "Aldomet, Inderal"])
}

///|
test "parse extended header with baseline, units, skew, offset, and counter freq" {
  let hea =
    #|rec01/3 1 500/1000(10) 10000 08:30:00.500 12/12/2026
    #|rec01.dat 16x2:1+64 400(-128)/uV 16 0 12 -500 512 ECG Lead II
  let rec = @wfdb.parse_header(hea)
  assert_eq(rec.record_name, "rec01")
  assert_eq(rec.num_segments, Some(3))
  assert_eq(rec.sampling_freq, 500.0)
  assert_eq(rec.counter_freq, Some(1000.0))
  assert_eq(rec.base_counter, Some(10.0))
  assert_eq(rec.base_time, Some("08:30:00.500"))
  assert_eq(rec.base_date, Some("12/12/2026"))
  let sig = rec.signals[0]
  assert_eq(sig.format, 16)
  assert_eq(sig.samples_per_frame, 2)
  assert_eq(sig.skew, 1)
  assert_eq(sig.byte_offset, 64)
  assert_eq(sig.gain, 400.0)
  assert_eq(sig.baseline, -128)
  assert_eq(sig.units, "uV")
  assert_eq(sig.adc_res, 16)
  assert_eq(sig.adc_zero, 0)
  assert_eq(sig.block_size, 512)
  assert_eq(sig.description, "ECG Lead II")

  // Round-trip serialization
  let serialized = rec.to_hea_string()
  let reparsed = @wfdb.parse_header(serialized)
  assert_eq(reparsed, rec)
}

///|
test "adc_to_physical and physical_to_adc round trip" {
  let sig = @wfdb.SignalSpec::new(
    "test.dat",
    212,
    gain=200.0,
    baseline=1024,
    adc_zero=1024,
  )
  assert_true((sig.adc_to_physical(1024) - 0.0).abs() < 1.0e-12)
  assert_true((sig.adc_to_physical(1224) - 1.0).abs() < 1.0e-12)
  assert_true((sig.adc_to_physical(995) - -0.145).abs() < 1.0e-12)
  assert_eq(sig.physical_to_adc(1.0), 1224)
  assert_eq(sig.physical_to_adc(-0.145), 995)
}

///|
test "minimal header applies standard WFDB defaults" {
  let hea =
    #|minrec 1
    #|minrec.dat 16
  let rec = @wfdb.parse_header(hea)
  assert_eq(rec.sampling_freq, 250.0)
  assert_eq(rec.num_samples, 0)
  let sig = rec.signals[0]
  assert_eq(sig.gain, 200.0)
  assert_eq(sig.adc_res, 12)
  assert_eq(sig.adc_zero, 0)
  assert_eq(sig.baseline, 0)
  assert_eq(sig.units, "mV")
}

///|
test "zero gain and CRLF endings handled per WFDB spec" {
  let hea = "rec_crlf 1 250 10\r\nrec.dat 16 0 12 0\r\n#compact comment\r\n"
  let rec = @wfdb.parse_header(hea)
  assert_eq(rec.signals[0].gain, 200.0)
  assert_eq(rec.comments, ["compact comment"])
}

///|
test "malformed header raises WfdbError" {
  let r1 = Ok(@wfdb.parse_header("")) catch { e => Err(e) }
  assert_true(r1 is Err(_))
  let r2 = Ok(@wfdb.parse_header("onlyname\n")) catch { e => Err(e) }
  assert_true(r2 is Err(_))
  let r3 = Ok(@wfdb.parse_header("rec 2 360 100\nrec.dat 16\n")) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(_))
  let r4 = Ok(@wfdb.parse_header("rec 1 -100 10\nrec.dat 16\n")) catch {
    e => Err(e)
  }
  assert_true(r4 is Err(_))
  let r5 = Ok(@wfdb.parse_header("rec 1 360 10\nrec.dat 16 200(10\n")) catch {
    e => Err(e)
  }
  assert_true(r5 is Err(_))
}
