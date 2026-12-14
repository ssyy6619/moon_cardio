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

///|
test "format 24 and format 32 high-resolution signed codecs round-trip with extremes" {
  let ch24_a = [-8388608, -100000, -1, 0, 123456, 8388607]
  let ch24_b = [8388607, 42, -8388608, 1000, -50000, 0]
  let enc24 = @wfdb.encode_format24([ch24_a, ch24_b])
  assert_eq(enc24.length(), 6 * 2 * 3)
  let dec24 = @wfdb.decode_format24(enc24, 2, num_samples=6)
  assert_eq(dec24[0], ch24_a)
  assert_eq(dec24[1], ch24_b)

  let bad24 = Ok(@wfdb.encode_format24([[8388608]])) catch { e => Err(e) }
  assert_true(bad24 is Err(@wfdb.InvalidSignalData(_)))

  let ch32 = [-2147483648, -100000000, -1, 0, 99999999, 2147483647]
  let enc32 = @wfdb.encode_format32([ch32])
  assert_eq(enc32.length(), 24)
  let dec32 = @wfdb.decode_format32(enc32, 1, num_samples=6)
  assert_eq(dec32[0], ch32)
}

///|
test "encode_record supports formats 24, 32, 61, 80 and case-insensitive channel lookup" {
  let phys_mlii = [0.0, 0.25, 1.10, -0.35, 0.15]
  let phys_v5 = [-0.10, 0.05, 0.85, -0.20, 0.0]

  for fmt in [24, 32, 61] {
    let (hdr, dat) = @wfdb.encode_record(
      "multi_\{fmt}",
      500.0,
      [phys_mlii, phys_v5],
      format=fmt,
      gain=1000.0,
      descriptions=["MLII", "V5"],
    )
    let reparsed = @wfdb.parse_header(hdr.to_hea_string())
    assert_eq(reparsed.find_channel("mlii"), Some(0))
    assert_eq(reparsed.find_channel("V5"), Some(1))
    assert_eq(reparsed.find_channel("aVR"), None)
    assert_true((reparsed.duration_sec() - 0.01).abs() < 1.0e-12)

    let sig = @wfdb.decode_signals(reparsed, dat, verify_checksum=true)
    match sig.channel_by_name("mlii") {
      Some(vals) =>
        for i = 0; i < phys_mlii.length(); i = i + 1 {
          assert_true((vals[i] - phys_mlii[i]).abs() < 0.002)
        }
      None => assert_true(false)
    }
  }

  let (hdr80, dat80) = @wfdb.encode_record(
    "fmt80",
    250.0,
    [[0.0, 0.5, -0.5]],
    format=80,
    gain=100.0,
    baseline=0,
    descriptions=["II"],
  )
  let sig80 = @wfdb.decode_signals(hdr80, dat80, verify_checksum=true)
  assert_true((sig80.physical[0][1] - 0.5).abs() < 0.02)
}
