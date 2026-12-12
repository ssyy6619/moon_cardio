///|
/// Standard WFDB / MIT-BIH annotation entry decoded from an `.atr` binary stream.
#derive(Eq, Debug)
pub(all) struct Annotation {
  sample : Int32
  code : Int32
  symbol : String
  subtyp : Int32
  chan : Int32
  num : Int32
  aux : String
}

///|
/// Special WFDB annotation extension codes defined in `wfdb/annot.c`.
const ANN_SKIP : Int32 = 59

///|
const ANN_NUM : Int32 = 60

///|
const ANN_SUB : Int32 = 61

///|
const ANN_CHN : Int32 = 62

///|
const ANN_AUX : Int32 = 63

///|
/// Map a standard MIT-BIH / WFDB numeric annotation code to its canonical symbol string.
pub fn annotation_symbol(code : Int32) -> String {
  match code {
    1 => "N"
    2 => "L"
    3 => "R"
    4 => "a"
    5 => "V"
    6 => "F"
    7 => "J"
    8 => "A"
    9 => "S"
    10 => "E"
    11 => "j"
    12 => "/"
    13 => "Q"
    14 => "~"
    16 => "|"
    18 => "s"
    19 => "T"
    20 => "*"
    21 => "D"
    22 => "\""
    23 => "="
    24 => "p"
    25 => "B"
    26 => "^"
    27 => "t"
    28 => "+"
    29 => "u"
    30 => "?"
    31 => "!"
    32 => "["
    33 => "]"
    34 => "e"
    35 => "n"
    37 => "x"
    38 => "f"
    39 => "("
    40 => ")"
    41 => "r"
    _ => "?"
  }
}

///|
/// Map a canonical MIT-BIH annotation symbol string to its numeric WFDB code.
pub fn symbol_to_code(symbol : String) -> Int32? {
  match symbol {
    "N" => Some(1)
    "L" => Some(2)
    "R" => Some(3)
    "a" => Some(4)
    "V" => Some(5)
    "F" => Some(6)
    "J" => Some(7)
    "A" => Some(8)
    "S" => Some(9)
    "E" => Some(10)
    "j" => Some(11)
    "/" => Some(12)
    "Q" => Some(13)
    "~" => Some(14)
    "|" => Some(16)
    "s" => Some(18)
    "T" => Some(19)
    "*" => Some(20)
    "D" => Some(21)
    "\"" => Some(22)
    "=" => Some(23)
    "p" => Some(24)
    "B" => Some(25)
    "^" => Some(26)
    "t" => Some(27)
    "+" => Some(28)
    "u" => Some(29)
    "?" => Some(30)
    "!" => Some(31)
    "[" => Some(32)
    "]" => Some(33)
    "e" => Some(34)
    "n" => Some(35)
    "x" => Some(37)
    "f" => Some(38)
    "(" => Some(39)
    ")" => Some(40)
    "r" => Some(41)
    _ => None
  }
}

///|
/// Return `true` if `code` corresponds to a cardiac beat annotation per AAMI / MIT-BIH.
pub fn is_beat_code(code : Int32) -> Bool {
  (code >= 1 && code <= 13) ||
  code == 25 ||
  code == 31 ||
  code == 34 ||
  code == 35 ||
  code == 38 ||
  code == 41
}

///|
/// Return `true` if `code` represents a normal sinus beat (`N`, `L`, `R`, `e`, `j`).
pub fn is_normal_beat_code(code : Int32) -> Bool {
  code == 1 || code == 2 || code == 3 || code == 11 || code == 34
}

///|
/// Construct a standard WFDB `Annotation`.
pub fn Annotation::new(
  sample : Int32,
  code : Int32,
  subtyp~ : Int32 = 0,
  chan~ : Int32 = 0,
  num~ : Int32 = 0,
  aux~ : String = "",
) -> Annotation {
  { sample, code, symbol: annotation_symbol(code), subtyp, chan, num, aux, }
}

///|
fn sign_extend_8(v : Int32) -> Int32 {
  let b = v & 0xFF
  if b >= 128 {
    b - 256
  } else {
    b
  }
}

///|
/// Decode a binary PhysioNet WFDB `.atr` annotation stream (MIT-BIH standard format).
/// Handles standard 16-bit code/interval words, PDP-11 32-bit `SKIP` (code 59),
/// `NUM` (60), `SUB` (61), `CHN` (62), and 2-byte aligned `AUX` (63) metadata.
pub fn decode_annotations(bytes : Bytes) -> Array[Annotation] raise WfdbError {
  let anns : Array[Annotation] = []
  let len = bytes.length()
  let mut pos = 0
  let mut cur_sample = 0
  let mut cur_chan = 0
  let mut cur_num = 0

  while pos + 1 < len {
    let lo = bytes[pos].to_int()
    let hi = bytes[pos + 1].to_int()
    pos += 2
    let word = lo | (hi << 8)
    let code = (word >> 10) & 0x3F
    let interval = word & 0x03FF

    if code == 0 && interval == 0 {
      break
    }

    if code == ANN_SKIP {
      if pos + 4 > len {
        raise InvalidAnnotation("truncated SKIP record at byte \{pos}")
      }
      // PDP-11 mixed endian: high 16-bit word (LE) first, then low 16-bit word (LE)
      let hi16 = bytes[pos].to_int() | (bytes[pos + 1].to_int() << 8)
      let lo16 = bytes[pos + 2].to_int() | (bytes[pos + 3].to_int() << 8)
      pos += 4
      let delta = (hi16 << 16) | lo16
      cur_sample += delta
    } else if code == ANN_NUM {
      let n = sign_extend_8(interval)
      cur_num = n
      if !anns.is_empty() {
        let last = anns[anns.length() - 1]
        anns[anns.length() - 1] = { ..last, num: n, }
      }
    } else if code == ANN_SUB {
      let s = sign_extend_8(interval)
      if !anns.is_empty() {
        let last = anns[anns.length() - 1]
        anns[anns.length() - 1] = { ..last, subtyp: s, }
      }
    } else if code == ANN_CHN {
      let c = sign_extend_8(interval)
      cur_chan = c
      if !anns.is_empty() {
        let last = anns[anns.length() - 1]
        anns[anns.length() - 1] = { ..last, chan: c, }
      }
    } else if code == ANN_AUX {
      let aux_len = interval
      let padded = aux_len + (aux_len & 1)
      if pos + padded > len {
        raise InvalidAnnotation("truncated AUX string at byte \{pos}")
      }
      let sb = StringBuilder()
      for i = 0; i < aux_len; i = i + 1 {
        let ch = bytes[pos + i].to_int()
        if ch != 0 {
          sb.write_char(ch.unsafe_to_char())
        }
      }
      pos += padded
      if !anns.is_empty() {
        let last = anns[anns.length() - 1]
        anns[anns.length() - 1] = { ..last, aux: sb.to_string(), }
      }
    } else {
      cur_sample += interval
      anns.push({
        sample: cur_sample,
        code,
        symbol: annotation_symbol(code),
        subtyp: 0,
        chan: cur_chan,
        num: cur_num,
        aux: "",
      })
    }
  }
  anns
}

///|
fn push_u16_le(out : Array[Byte], word : Int32) -> Unit {
  out.push((word & 0xFF).to_byte())
  out.push(((word >> 8) & 0xFF).to_byte())
}

///|
/// Encode an array of `Annotation` records into a standard PhysioNet WFDB `.atr` binary stream.
pub fn encode_annotations(
  annotations : Array[Annotation],
) -> Bytes raise WfdbError {
  let out : Array[Byte] = Array(capacity=annotations.length() * 4 + 2)
  let mut prev_sample = 0
  let mut prev_chan = 0
  let mut prev_num = 0

  for ann in annotations {
    if ann.code <= 0 || ann.code >= 59 {
      raise InvalidAnnotation(
        "annotation code must be in 1..58, got \{ann.code}",
      )
    }
    let delta = ann.sample - prev_sample
    let mut rem = delta
    if delta < 0 || delta > 1023 {
      // Emit SKIP (code 59, interval 0) + 4-byte PDP-11 signed 32-bit offset
      push_u16_le(out, ANN_SKIP << 10)
      let hi16 = (delta >> 16) & 0xFFFF
      let lo16 = delta & 0xFFFF
      push_u16_le(out, hi16)
      push_u16_le(out, lo16)
      rem = 0
    }
    push_u16_le(out, ((ann.code & 0x3F) << 10) | (rem & 0x03FF))
    prev_sample = ann.sample

    if ann.num != prev_num {
      push_u16_le(out, (ANN_NUM << 10) | (ann.num & 0xFF))
      prev_num = ann.num
    }
    if ann.subtyp != 0 {
      push_u16_le(out, (ANN_SUB << 10) | (ann.subtyp & 0xFF))
    }
    if ann.chan != prev_chan {
      push_u16_le(out, (ANN_CHN << 10) | (ann.chan & 0xFF))
      prev_chan = ann.chan
    }
    if !ann.aux.is_empty() {
      let chars = ann.aux.to_array()
      let n = chars.length()
      if n > 255 {
        raise InvalidAnnotation("AUX string exceeds 255 bytes")
      }
      push_u16_le(out, (ANN_AUX << 10) | n)
      for ch in chars {
        out.push((ch.to_int() & 0xFF).to_byte())
      }
      if (n & 1) == 1 {
        out.push(b'\x00')
      }
    }
  }

  // EOF marker: two zero bytes
  push_u16_le(out, 0)
  Bytes::from_array(out)
}

///|
/// Extract sample indices of all cardiac beat annotations (or normal sinus beats only).
pub fn extract_beat_samples(
  annotations : Array[Annotation],
  normal_only~ : Bool = false,
) -> Array[Int32] {
  let beats : Array[Int32] = []
  for ann in annotations {
    let keep = if normal_only {
      is_normal_beat_code(ann.code)
    } else {
      is_beat_code(ann.code)
    }
    if keep {
      beats.push(ann.sample)
    }
  }
  beats
}

///|
/// Compute consecutive beat-to-beat RR (or NN) intervals in milliseconds from annotations.
pub fn annotations_to_rr_ms(
  annotations : Array[Annotation],
  sampling_freq : Double,
  normal_only~ : Bool = false,
) -> Array[Double] {
  let beats = extract_beat_samples(annotations, normal_only~)
  if beats.length() < 2 || sampling_freq <= 0.0 {
    return []
  }
  let rr : Array[Double] = Array(capacity=beats.length() - 1)
  for i = 1; i < beats.length(); i = i + 1 {
    let dt_ms = (beats[i] - beats[i - 1]).to_double() * 1000.0 / sampling_freq
    rr.push(dt_ms)
  }
  rr
}
