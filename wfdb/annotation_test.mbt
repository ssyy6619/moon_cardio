///|
test "MIT-BIH .atr round-trip with standard beats, SKIP (>1023), AUX, SUB, CHN, NUM" {
  let anns = [
    @wfdb.Annotation::new(18, 28, aux="(N"), // Rhythm change + AUX even length
    @wfdb.Annotation::new(77, 1), // Normal beat N (delta = 59)
    @wfdb.Annotation::new(370, 1, subtyp=2, chan=1, num=3), // N with metadata
    @wfdb.Annotation::new(2500, 5, aux="PVC"), // PVC with SKIP (delta = 2130 > 1023) + odd AUX
    @wfdb.Annotation::new(2860, 1), // Normal beat (inherits chan=1, num=3)
  ]
  let encoded = @wfdb.encode_annotations(anns)
  let decoded = @wfdb.decode_annotations(encoded)
  assert_eq(decoded.length(), 5)
  assert_eq(decoded[0].sample, 18)
  assert_eq(decoded[0].symbol, "+")
  assert_eq(decoded[0].aux, "(N")
  assert_eq(decoded[1].sample, 77)
  assert_eq(decoded[1].symbol, "N")
  assert_eq(decoded[2].sample, 370)
  assert_eq(decoded[2].subtyp, 2)
  assert_eq(decoded[2].chan, 1)
  assert_eq(decoded[2].num, 3)
  assert_eq(decoded[3].sample, 2500)
  assert_eq(decoded[3].symbol, "V")
  assert_eq(decoded[3].aux, "PVC")
  assert_eq(decoded[4].sample, 2860)
  assert_eq(decoded[4].symbol, "N")
}

///|
test "hand-crafted MIT-BIH binary bytes with PDP-11 SKIP decode accurately" {
  // Beat 1: code=1 (N), delta=77 -> word = (1 << 10) | 77 = 0x044D -> LE: 0x4D, 0x04
  // SKIP: code=59, interval=0 -> word = (59 << 10) = 0xEC00 -> LE: 0x00, 0xEC
  // PDP-11 32-bit offset = 70000 = 0x00011170 -> hi16=0x0001 (0x01, 0x00), lo16=0x1170 (0x70, 0x11)
  // Beat 2: code=5 (V), delta=0 -> word = (5 << 10) = 0x1400 -> LE: 0x00, 0x14
  // EOF: 0x00, 0x00
  let raw = Bytes::from_array([
    b'\x4D', b'\x04', b'\x00', b'\xEC', b'\x01', b'\x00', b'\x70', b'\x11', b'\x00',
    b'\x14', b'\x00', b'\x00',
  ])
  let decoded = @wfdb.decode_annotations(raw)
  assert_eq(decoded.length(), 2)
  assert_eq(decoded[0].sample, 77)
  assert_eq(decoded[0].symbol, "N")
  assert_eq(decoded[1].sample, 70077)
  assert_eq(decoded[1].symbol, "V")
}

///|
test "extract beat samples and compute RR intervals in ms" {
  let anns = [
    @wfdb.Annotation::new(0, 28, aux="(N"), // non-beat rhythm marker
    @wfdb.Annotation::new(360, 1), // t = 1.0 s (N)
    @wfdb.Annotation::new(720, 1), // t = 2.0 s (N) -> RR = 1000 ms
    @wfdb.Annotation::new(900, 5), // t = 2.5 s (V, ectopic) -> RR = 500 ms
    @wfdb.Annotation::new(1440, 1), // t = 4.0 s (N) -> RR = 1500 ms
  ]
  let all_beats = @wfdb.extract_beat_samples(anns, normal_only=false)
  assert_eq(all_beats, [360, 720, 900, 1440])
  let norm_beats = @wfdb.extract_beat_samples(anns, normal_only=true)
  assert_eq(norm_beats, [360, 720, 1440])
  let rr = @wfdb.annotations_to_rr_ms(anns, 360.0)
  assert_eq(rr.length(), 3)
  assert_true((rr[0] - 1000.0).abs() < 1.0e-9)
  assert_true((rr[1] - 500.0).abs() < 1.0e-9)
  assert_true((rr[2] - 1500.0).abs() < 1.0e-9)
}

///|
test "symbol_to_code round trips core MIT-BIH symbols" {
  let symbols = ["N", "L", "R", "V", "A", "F", "/", "+", "Q"]
  for sym in symbols {
    match @wfdb.symbol_to_code(sym) {
      Some(c) => assert_eq(@wfdb.annotation_symbol(c), sym)
      None => assert_true(false)
    }
  }
}
