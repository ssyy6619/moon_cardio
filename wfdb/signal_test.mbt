///|
test "format 212 MIT-BIH exact 3-byte packing and sign extension" {
  // Hand-verified MIT-BIH 100.dat first frame: MLII=995 (0x3E3), V5=1011 (0x3F3)
  // b0 = 0xE3, b1 = (0x03) | (0x03 << 4) = 0x33, b2 = 0xF3
  let raw = Bytes::from_array([b'\xE3', b'\x33', b'\xF3'])
  let ch = @wfdb.decode_format212(raw, 2, num_samples=1)
  assert_eq(ch[0], [995])
  assert_eq(ch[1], [1011])

  // Negative extreme values: -2048 (0x800) and -1 (0xFFF)
  // b0 = 0x00, b1 = 0x08 | 0xF0 = 0xF8, b2 = 0xFF
  let neg_raw = Bytes::from_array([b'\x00', b'\xF8', b'\xFF'])
  let neg_ch = @wfdb.decode_format212(neg_raw, 2, num_samples=1)
  assert_eq(neg_ch[0], [-2048])
  assert_eq(neg_ch[1], [-1])

  // Re-encode must match byte-for-byte
  assert_eq(@wfdb.encode_format212([[995], [1011]]), raw)
  assert_eq(@wfdb.encode_format212([[-2048], [-1]]), neg_raw)
}

///|
test "format 212 odd total sample count round-trip" {
  let samples = [[-2048, -1, 0, 1024, 2047]]
  let encoded = @wfdb.encode_format212(samples)
  // 5 samples -> 2 full triples (6 bytes) + 2 bytes = 8 bytes
  assert_eq(encoded.length(), 8)
  let decoded = @wfdb.decode_format212(encoded, 1, num_samples=5)
  assert_eq(decoded, samples)
}

///|
test "format 16 multi-channel round-trip with extremes" {
  let ch0 = [-32768, -1000, 0, 1234, 32767]
  let ch1 = [32767, 500, -1, -32768, 42]
  let encoded = @wfdb.encode_format16([ch0, ch1])
  assert_eq(encoded.length(), 20)
  let decoded = @wfdb.decode_format16(encoded, 2, num_samples=5)
  assert_eq(decoded[0], ch0)
  assert_eq(decoded[1], ch1)
}

///|
test "format 61 big-endian and format 80 offset-binary decoding" {
  // Format 61: 0x0102 = 258, 0xFFFE = -2
  let b61 = Bytes::from_array([b'\x01', b'\x02', b'\xFF', b'\xFE'])
  let d61 = @wfdb.decode_format61(b61, 1, num_samples=2)
  assert_eq(d61[0], [258, -2])

  // Format 80: 0 -> -128, 128 -> 0, 255 -> 127
  let b80 = Bytes::from_array([b'\x00', b'\x80', b'\xFF'])
  let d80 = @wfdb.decode_format80(b80, 1, num_samples=3)
  assert_eq(d80[0], [-128, 0, 127])
}

///|
test "checksum verification detects corruption and validates encode_record" {
  let phys0 = [0.0, 0.5, 1.25, -0.75, 0.1]
  let phys1 = [-0.2, 0.0, 0.3, 0.8, -0.5]
  let (hdr, dat) = @wfdb.encode_record(
    "synth01",
    360.0,
    [phys0, phys1],
    format=212,
    gain=200.0,
    baseline=1024,
    descriptions=["MLII", "V5"],
    comments=["synthetic test record"],
  )
  // Serialize & re-parse header + decode with checksum verification
  let reparsed = @wfdb.parse_header(hdr.to_hea_string())
  let decoded = @wfdb.decode_signals(reparsed, dat, verify_checksum=true)
  assert_eq(decoded.physical.length(), 2)
  for i = 0; i < phys0.length(); i = i + 1 {
    assert_true((decoded.physical[0][i] - phys0[i]).abs() < 0.0051)
    assert_true((decoded.physical[1][i] - phys1[i]).abs() < 0.0051)
  }

  // Corrupt one byte -> must trigger ChecksumMismatch
  let corrupted = dat.to_array()
  corrupted[0] = (corrupted[0].to_int() ^ 0x01).to_byte()
  let res = Ok(
    @wfdb.decode_signals(
      reparsed,
      Bytes::from_array(corrupted),
      verify_checksum=true,
    ),
  ) catch {
    e => Err(e)
  }
  assert_true(res is Err(@wfdb.ChecksumMismatch(_)))
}

///|
test "format 212 out-of-range sample rejected" {
  let r = Ok(@wfdb.encode_format212([[2048]])) catch { e => Err(e) }
  assert_true(r is Err(@wfdb.InvalidSignalData(_)))
}
