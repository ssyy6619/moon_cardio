///|
/// Errors raised while parsing or encoding PhysioNet WFDB records.
#derive(Eq, Debug)
pub suberror WfdbError {
  InvalidHeader(String)
  UnsupportedFormat(Int32)
  InvalidSignalData(String)
  ChecksumMismatch(channel~ : Int32, expected~ : Int32, actual~ : Int32)
  InvalidAnnotation(String)
}

///|
/// Specification for a single channel in a WFDB `.hea` header file.
#derive(Eq, Debug)
pub(all) struct SignalSpec {
  file_name : String
  format : Int32
  samples_per_frame : Int32
  skew : Int32
  byte_offset : Int32
  gain : Double
  baseline : Int32
  units : String
  adc_res : Int32
  adc_zero : Int32
  init_value : Int32
  checksum : Int32
  block_size : Int32
  description : String
}

///|
/// Parsed PhysioNet WFDB `.hea` record header.
#derive(Eq, Debug)
pub(all) struct RecordHeader {
  record_name : String
  num_segments : Int32?
  num_signals : Int32
  sampling_freq : Double
  counter_freq : Double?
  base_counter : Double?
  num_samples : Int32
  base_time : String?
  base_date : String?
  signals : Array[SignalSpec]
  comments : Array[String]
}

///|
/// Construct a `SignalSpec` with standard WFDB defaults (gain=200.0 mV, 12-bit ADC).
pub fn SignalSpec::new(
  file_name : String,
  format : Int32,
  gain~ : Double = 200.0,
  baseline~ : Int32 = 0,
  units~ : String = "mV",
  adc_res~ : Int32 = 12,
  adc_zero~ : Int32 = 0,
  init_value~ : Int32 = 0,
  checksum~ : Int32 = 0,
  block_size~ : Int32 = 0,
  samples_per_frame~ : Int32 = 1,
  skew~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
  description~ : String = "",
) -> SignalSpec {
  {
    file_name,
    format,
    samples_per_frame,
    skew,
    byte_offset,
    gain: if gain == 0.0 {
      200.0
    } else {
      gain
    },
    baseline,
    units,
    adc_res,
    adc_zero,
    init_value,
    checksum,
    block_size,
    description,
  }
}

///|
/// Convert a raw digital ADC sample into physical units (e.g., mV).
pub fn SignalSpec::adc_to_physical(self : SignalSpec, sample : Int32) -> Double {
  let effective_gain = if self.gain == 0.0 { 200.0 } else { self.gain }
  (sample - self.baseline).to_double() / effective_gain
}

///|
/// Convert a physical value (e.g., mV) into a quantized digital ADC integer sample.
pub fn SignalSpec::physical_to_adc(self : SignalSpec, value : Double) -> Int32 {
  let effective_gain = if self.gain == 0.0 { 200.0 } else { self.gain }
  @math.round(value * effective_gain + self.baseline.to_double()).to_int()
}

///|
fn ascii_lower(s : String) -> String {
  let sb = StringBuilder()
  for ch in s {
    let code = ch.to_int()
    if code >= 65 && code <= 90 {
      sb.write_char((code + 32).unsafe_to_char())
    } else {
      sb.write_char(ch)
    }
  }
  sb.to_string()
}

///|
/// Look up the 0-based channel index matching a lead description (case-insensitive,
/// e.g., `"MLII"`, `"V5"`, `"II"`). Returns `None` if no channel matches.
pub fn RecordHeader::find_channel(self : RecordHeader, name : String) -> Int32? {
  let target = ascii_lower(name[:].trim().to_owned())
  for i = 0; i < self.signals.length(); i = i + 1 {
    if ascii_lower(self.signals[i].description[:].trim().to_owned()) == target {
      return Some(i)
    }
  }
  None
}

///|
/// Total recording duration in seconds derived from `num_samples / sampling_freq`.
pub fn RecordHeader::duration_sec(self : RecordHeader) -> Double {
  if self.sampling_freq > 0.0 {
    self.num_samples.to_double() / self.sampling_freq
  } else {
    0.0
  }
}

///|
fn split_ws(line : StringView) -> Array[String] {
  let tokens : Array[String] = []
  let buf = StringBuilder()
  for ch in line {
    if ch == ' ' || ch == '\t' || ch == '\r' {
      if !buf.is_empty() {
        tokens.push(buf.to_string())
        buf.reset()
      }
    } else {
      buf.write_char(ch)
    }
  }
  if !buf.is_empty() {
    tokens.push(buf.to_string())
  }
  tokens
}

///|
fn parse_int_field(s : StringView, context : String) -> Int32 raise WfdbError {
  @string.parse_int(s) catch {
    _ => raise InvalidHeader("invalid integer in \{context}: '\{s}'")
  }
}

///|
fn parse_double_field(
  s : StringView,
  context : String,
) -> Double raise WfdbError {
  @string.parse_double(s) catch {
    _ => raise InvalidHeader("invalid float in \{context}: '\{s}'")
  }
}

///|
/// Parse format field of the form `FORMAT[xSPF][:SKEW][+OFFSET]`.
fn parse_format_field(
  field : String,
) -> (Int32, Int32, Int32, Int32) raise WfdbError {
  let mut rest : StringView = field[:]
  let mut byte_offset = 0
  let mut skew = 0
  let mut spf = 1

  match rest.split_once("+") {
    Some((lhs, rhs)) => {
      byte_offset = parse_int_field(rhs, "format byte_offset")
      rest = lhs
    }
    None => ()
  }
  match rest.split_once(":") {
    Some((lhs, rhs)) => {
      skew = parse_int_field(rhs, "format skew")
      rest = lhs
    }
    None => ()
  }
  match rest.split_once("x") {
    Some((lhs, rhs)) => {
      spf = parse_int_field(rhs, "format samples_per_frame")
      if spf <= 0 {
        raise InvalidHeader("samples_per_frame must be positive: \{spf}")
      }
      rest = lhs
    }
    None => ()
  }
  let fmt = parse_int_field(rest, "signal format")
  (fmt, spf, skew, byte_offset)
}

///|
/// Parse gain field of the form `GAIN[(BASELINE)][/UNITS]`.
/// Returns `(gain, explicit_baseline_opt, units)`.
fn parse_gain_field(field : String) -> (Double, Int32?, String) raise WfdbError {
  let mut rest : StringView = field[:]
  let mut units = "mV"
  let mut baseline_opt : Int32? = None

  match rest.split_once("/") {
    Some((lhs, rhs)) => {
      if !rhs.is_empty() {
        units = rhs.to_owned()
      }
      rest = lhs
    }
    None => ()
  }
  match rest.split_once("(") {
    Some((lhs, rhs)) =>
      match rhs.split_once(")") {
        Some((b_str, trailing)) => {
          if !trailing.is_empty() {
            raise InvalidHeader(
              "unexpected trailing characters in gain: '\{field}'",
            )
          }
          baseline_opt = Some(parse_int_field(b_str, "signal baseline"))
          rest = lhs
        }
        None => raise InvalidHeader("unclosed '(' in gain field: '\{field}'")
      }
    None => ()
  }
  let raw_gain = parse_double_field(rest, "signal gain")
  let gain = if raw_gain == 0.0 { 200.0 } else { raw_gain }
  (gain, baseline_opt, units)
}

///|
/// Parse sampling frequency field of the form `FREQ[/COUNTER_FREQ[(BASE_COUNTER)]]`.
fn parse_freq_field(
  field : String,
) -> (Double, Double?, Double?) raise WfdbError {
  match field[:].split_once("/") {
    None => {
      let fs = parse_double_field(field[:], "sampling frequency")
      if fs <= 0.0 {
        raise InvalidHeader("sampling frequency must be positive: \{fs}")
      }
      (fs, None, None)
    }
    Some((fs_str, rhs)) => {
      let fs = parse_double_field(fs_str, "sampling frequency")
      if fs <= 0.0 {
        raise InvalidHeader("sampling frequency must be positive: \{fs}")
      }
      match rhs.split_once("(") {
        None => {
          let cf = parse_double_field(rhs, "counter frequency")
          (fs, Some(cf), None)
        }
        Some((cf_str, bc_rest)) =>
          match bc_rest.split_once(")") {
            Some((bc_str, trailing)) => {
              if !trailing.is_empty() {
                raise InvalidHeader(
                  "unexpected trailing text in frequency field: '\{field}'",
                )
              }
              let cf = parse_double_field(cf_str, "counter frequency")
              let bc = parse_double_field(bc_str, "base counter")
              (fs, Some(cf), Some(bc))
            }
            None =>
              raise InvalidHeader("unclosed '(' in frequency field: '\{field}'")
          }
      }
    }
  }
}

///|
/// Extract description preserving internal spaces starting at the 9th token (index 8).
fn extract_description(line : StringView) -> String {
  let mut token_idx = 0
  let mut in_token = false
  let chars = line.to_array()
  let n = chars.length()
  let mut i = 0
  while i < n {
    let ch = chars[i]
    let is_ws = ch == ' ' || ch == '\t' || ch == '\r'
    if is_ws {
      in_token = false
    } else if !in_token {
      if token_idx == 8 {
        let buf = StringBuilder()
        while i < n {
          if chars[i] != '\r' {
            buf.write_char(chars[i])
          }
          i += 1
        }
        return buf.to_string()[:].trim().to_owned()
      }
      in_token = true
      token_idx += 1
    }
    i += 1
  }
  ""
}

///|
/// Parse a PhysioNet WFDB `.hea` header text into a `RecordHeader`.
pub fn parse_header(text : String) -> RecordHeader raise WfdbError {
  let data_lines : Array[StringView] = []
  let comments : Array[String] = []

  for raw_line in text[:].split("\n") {
    let trimmed = raw_line.trim()
    if trimmed.is_empty() {
      continue
    }
    if trimmed.has_prefix("#") {
      let after_hash = trimmed.clamped_view(start=1)
      let cleaned = if after_hash.has_prefix(" ") {
        after_hash.clamped_view(start=1).to_owned()
      } else {
        after_hash.to_owned()
      }
      comments.push(cleaned)
    } else {
      data_lines.push(trimmed)
    }
  }

  if data_lines.is_empty() {
    raise InvalidHeader("empty WFDB header")
  }

  let rec_tokens = split_ws(data_lines[0])
  if rec_tokens.length() < 2 {
    raise InvalidHeader(
      "record line must have at least record_name and num_signals",
    )
  }

  let (record_name, num_segments) = match rec_tokens[0][:].split_once("/") {
    Some((name_sv, seg_sv)) =>
      (name_sv.to_owned(), Some(parse_int_field(seg_sv, "num_segments")))
    None => (rec_tokens[0], None)
  }

  let num_signals = parse_int_field(rec_tokens[1][:], "num_signals")
  if num_signals < 0 {
    raise InvalidHeader("num_signals cannot be negative: \{num_signals}")
  }

  let (sampling_freq, counter_freq, base_counter) = if rec_tokens.length() >= 3 {
    parse_freq_field(rec_tokens[2])
  } else {
    (250.0, None, None)
  }

  let num_samples = if rec_tokens.length() >= 4 {
    let ns = parse_int_field(rec_tokens[3][:], "num_samples")
    if ns < 0 {
      raise InvalidHeader("num_samples cannot be negative: \{ns}")
    }
    ns
  } else {
    0
  }

  let base_time = if rec_tokens.length() >= 5 {
    Some(rec_tokens[4])
  } else {
    None
  }
  let base_date = if rec_tokens.length() >= 6 {
    Some(rec_tokens[5])
  } else {
    None
  }

  if data_lines.length() - 1 < num_signals {
    raise InvalidHeader(
      "expected \{num_signals} signal specification lines, found \{data_lines.length() - 1}",
    )
  }

  let signals : Array[SignalSpec] = []
  for idx = 0; idx < num_signals; idx = idx + 1 {
    let line = data_lines[idx + 1]
    let toks = split_ws(line)
    if toks.length() < 2 {
      raise InvalidHeader(
        "signal line \{idx} must have at least file_name and format",
      )
    }
    let file_name = toks[0]
    let (format, samples_per_frame, skew, byte_offset) = parse_format_field(
      toks[1],
    )
    let (gain, baseline_opt, units) = if toks.length() >= 3 {
      parse_gain_field(toks[2])
    } else {
      (200.0, None, "mV")
    }
    let adc_res = if toks.length() >= 4 {
      parse_int_field(toks[3][:], "adc_res")
    } else {
      12
    }
    let adc_zero = if toks.length() >= 5 {
      parse_int_field(toks[4][:], "adc_zero")
    } else {
      0
    }
    let baseline = match baseline_opt {
      Some(b) => b
      None => adc_zero
    }
    let init_value = if toks.length() >= 6 {
      parse_int_field(toks[5][:], "init_value")
    } else {
      adc_zero
    }
    let checksum = if toks.length() >= 7 {
      parse_int_field(toks[6][:], "checksum")
    } else {
      0
    }
    let block_size = if toks.length() >= 8 {
      parse_int_field(toks[7][:], "block_size")
    } else {
      0
    }
    let description = extract_description(line)

    signals.push({
      file_name,
      format,
      samples_per_frame,
      skew,
      byte_offset,
      gain,
      baseline,
      units,
      adc_res,
      adc_zero,
      init_value,
      checksum,
      block_size,
      description,
    })
  }

  {
    record_name,
    num_segments,
    num_signals,
    sampling_freq,
    counter_freq,
    base_counter,
    num_samples,
    base_time,
    base_date,
    signals,
    comments,
  }
}

///|
fn format_double_clean(v : Double) -> String {
  let rounded = @math.round(v)
  if (v - rounded).abs() < 1.0e-9 && v.abs() < 1.0e12 {
    rounded.to_int().to_string()
  } else {
    v.to_string()
  }
}

///|
/// Serialize a `RecordHeader` back to standard PhysioNet WFDB `.hea` format text.
pub fn RecordHeader::to_hea_string(self : RecordHeader) -> String {
  let sb = StringBuilder()
  sb.write_string(self.record_name)
  match self.num_segments {
    Some(seg) => {
      sb.write_char('/')
      sb.write_string(seg.to_string())
    }
    None => ()
  }
  sb.write_char(' ')
  sb.write_string(self.signals.length().to_string())
  sb.write_char(' ')
  sb.write_string(format_double_clean(self.sampling_freq))
  match self.counter_freq {
    Some(cf) => {
      sb.write_char('/')
      sb.write_string(format_double_clean(cf))
      match self.base_counter {
        Some(bc) => {
          sb.write_char('(')
          sb.write_string(format_double_clean(bc))
          sb.write_char(')')
        }
        None => ()
      }
    }
    None => ()
  }
  if self.num_samples > 0 || self.base_time is Some(_) {
    sb.write_char(' ')
    sb.write_string(self.num_samples.to_string())
  }
  match self.base_time {
    Some(bt) => {
      sb.write_char(' ')
      sb.write_string(bt)
      match self.base_date {
        Some(bd) => {
          sb.write_char(' ')
          sb.write_string(bd)
        }
        None => ()
      }
    }
    None => ()
  }
  sb.write_char('\n')

  for sig in self.signals {
    sb.write_string(sig.file_name)
    sb.write_char(' ')
    sb.write_string(sig.format.to_string())
    if sig.samples_per_frame != 1 {
      sb.write_char('x')
      sb.write_string(sig.samples_per_frame.to_string())
    }
    if sig.skew != 0 {
      sb.write_char(':')
      sb.write_string(sig.skew.to_string())
    }
    if sig.byte_offset != 0 {
      sb.write_char('+')
      sb.write_string(sig.byte_offset.to_string())
    }
    sb.write_char(' ')
    sb.write_string(format_double_clean(sig.gain))
    if sig.baseline != sig.adc_zero {
      sb.write_char('(')
      sb.write_string(sig.baseline.to_string())
      sb.write_char(')')
    }
    if sig.units != "mV" && !sig.units.is_empty() {
      sb.write_char('/')
      sb.write_string(sig.units)
    }
    sb.write_char(' ')
    sb.write_string(sig.adc_res.to_string())
    sb.write_char(' ')
    sb.write_string(sig.adc_zero.to_string())
    sb.write_char(' ')
    sb.write_string(sig.init_value.to_string())
    sb.write_char(' ')
    sb.write_string(sig.checksum.to_string())
    sb.write_char(' ')
    sb.write_string(sig.block_size.to_string())
    if !sig.description.is_empty() {
      sb.write_char(' ')
      sb.write_string(sig.description)
    }
    sb.write_char('\n')
  }

  for comment in self.comments {
    sb.write_string("# ")
    sb.write_string(comment)
    sb.write_char('\n')
  }

  sb.to_string()
}
