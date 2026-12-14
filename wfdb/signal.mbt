///|
/// Decoded multi-channel WFDB signal record containing both digital ADC counts
/// and scaled physical unit waveforms (e.g., mV).
#derive(Eq, Debug)
pub(all) struct SignalData {
  header : RecordHeader
  digital : Array[Array[Int32]]
  physical : Array[Array[Double]]
}

///|
/// Compute the standard WFDB signed 16-bit modular checksum for a channel's digital samples.
pub fn compute_checksum(samples : Array[Int32]) -> Int32 {
  let mut sum = 0
  for s in samples {
    sum = (sum + s) & 0xFFFF
  }
  if sum >= 32768 {
    sum - 65536
  } else {
    sum
  }
}

///|
fn sign_extend_12(u : Int32) -> Int32 {
  if u >= 2048 {
    u - 4096
  } else {
    u
  }
}

///|
fn sign_extend_16(u : Int32) -> Int32 {
  if u >= 32768 {
    u - 65536
  } else {
    u
  }
}

///|
/// Decode raw interleaved digital samples from WFDB Format 16 (16-bit signed little-endian).
pub fn decode_format16(
  bytes : Bytes,
  num_channels : Int32,
  num_samples~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
) -> Array[Array[Int32]] raise WfdbError {
  if num_channels <= 0 {
    raise InvalidSignalData("num_channels must be positive")
  }
  if byte_offset < 0 || byte_offset > bytes.length() {
    raise InvalidSignalData("byte_offset out of range: \{byte_offset}")
  }
  let avail_bytes = bytes.length() - byte_offset
  let bytes_per_frame = num_channels * 2
  let max_frames = avail_bytes / bytes_per_frame
  let frames = if num_samples > 0 {
    if num_samples > max_frames {
      raise InvalidSignalData(
        "format 16 buffer too short: need \{num_samples} frames, have \{max_frames}",
      )
    }
    num_samples
  } else {
    max_frames
  }

  let channels : Array[Array[Int32]] = Array::makei(num_channels, fn(_) {
    Array(capacity=frames)
  })
  let mut pos = byte_offset
  for _f = 0; _f < frames; _f = _f + 1 {
    for c = 0; c < num_channels; c = c + 1 {
      let lo = bytes[pos].to_int()
      let hi = bytes[pos + 1].to_int()
      channels[c].push(sign_extend_16(lo | (hi << 8)))
      pos += 2
    }
  }
  channels
}

///|
/// Encode multi-channel digital samples into WFDB Format 16 (16-bit signed little-endian).
pub fn encode_format16(channels : Array[Array[Int32]]) -> Bytes raise WfdbError {
  if channels.is_empty() {
    raise InvalidSignalData("cannot encode zero channels")
  }
  let frames = channels[0].length()
  for c = 1; c < channels.length(); c = c + 1 {
    if channels[c].length() != frames {
      raise InvalidSignalData("all channels must have equal sample counts")
    }
  }
  let out : Array[Byte] = Array(capacity=frames * channels.length() * 2)
  for f = 0; f < frames; f = f + 1 {
    for c = 0; c < channels.length(); c = c + 1 {
      let v = channels[c][f] & 0xFFFF
      out.push((v & 0xFF).to_byte())
      out.push(((v >> 8) & 0xFF).to_byte())
    }
  }
  Bytes::from_array(out)
}

///|
/// Decode raw interleaved digital samples from WFDB Format 61 (16-bit signed big-endian).
pub fn decode_format61(
  bytes : Bytes,
  num_channels : Int32,
  num_samples~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
) -> Array[Array[Int32]] raise WfdbError {
  if num_channels <= 0 {
    raise InvalidSignalData("num_channels must be positive")
  }
  if byte_offset < 0 || byte_offset > bytes.length() {
    raise InvalidSignalData("byte_offset out of range: \{byte_offset}")
  }
  let avail_bytes = bytes.length() - byte_offset
  let max_frames = avail_bytes / (num_channels * 2)
  let frames = if num_samples > 0 {
    if num_samples > max_frames {
      raise InvalidSignalData(
        "format 61 buffer too short: need \{num_samples} frames, have \{max_frames}",
      )
    }
    num_samples
  } else {
    max_frames
  }

  let channels : Array[Array[Int32]] = Array::makei(num_channels, fn(_) {
    Array(capacity=frames)
  })
  let mut pos = byte_offset
  for _f = 0; _f < frames; _f = _f + 1 {
    for c = 0; c < num_channels; c = c + 1 {
      let hi = bytes[pos].to_int()
      let lo = bytes[pos + 1].to_int()
      channels[c].push(sign_extend_16(lo | (hi << 8)))
      pos += 2
    }
  }
  channels
}

///|
/// Decode raw interleaved digital samples from WFDB Format 80 (8-bit offset binary, bias 128).
pub fn decode_format80(
  bytes : Bytes,
  num_channels : Int32,
  num_samples~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
) -> Array[Array[Int32]] raise WfdbError {
  if num_channels <= 0 {
    raise InvalidSignalData("num_channels must be positive")
  }
  if byte_offset < 0 || byte_offset > bytes.length() {
    raise InvalidSignalData("byte_offset out of range: \{byte_offset}")
  }
  let avail_bytes = bytes.length() - byte_offset
  let max_frames = avail_bytes / num_channels
  let frames = if num_samples > 0 {
    if num_samples > max_frames {
      raise InvalidSignalData(
        "format 80 buffer too short: need \{num_samples} frames, have \{max_frames}",
      )
    }
    num_samples
  } else {
    max_frames
  }

  let channels : Array[Array[Int32]] = Array::makei(num_channels, fn(_) {
    Array(capacity=frames)
  })
  let mut pos = byte_offset
  for _f = 0; _f < frames; _f = _f + 1 {
    for c = 0; c < num_channels; c = c + 1 {
      channels[c].push(bytes[pos].to_int() - 128)
      pos += 1
    }
  }
  channels
}

///|
/// Decode raw interleaved digital samples from WFDB Format 212
/// (MIT-BIH standard: pairs of 12-bit signed two's complement samples packed into 3 bytes).
pub fn decode_format212(
  bytes : Bytes,
  num_channels : Int32,
  num_samples~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
) -> Array[Array[Int32]] raise WfdbError {
  if num_channels <= 0 {
    raise InvalidSignalData("num_channels must be positive")
  }
  if byte_offset < 0 || byte_offset > bytes.length() {
    raise InvalidSignalData("byte_offset out of range: \{byte_offset}")
  }
  let avail_bytes = bytes.length() - byte_offset
  // Total 12-bit samples available in buffer:
  // Each 3 bytes yield 2 samples; a trailing 2 bytes yield 1 sample.
  let full_triples = avail_bytes / 3
  let rem_bytes = avail_bytes % 3
  let max_total_samples = full_triples * 2 +
    (if rem_bytes == 2 { 1 } else { 0 })
  let max_frames = max_total_samples / num_channels

  let frames = if num_samples > 0 {
    if num_samples > max_frames {
      raise InvalidSignalData(
        "format 212 buffer too short: need \{num_samples} frames (\{num_samples * num_channels} samples), have \{max_total_samples} samples",
      )
    }
    num_samples
  } else {
    max_frames
  }

  let total_needed = frames * num_channels
  let flat : Array[Int32] = Array(capacity=total_needed)
  let mut pos = byte_offset
  let mut decoded = 0
  while decoded < total_needed {
    if decoded + 1 < total_needed {
      let b0 = bytes[pos].to_int()
      let b1 = bytes[pos + 1].to_int()
      let b2 = bytes[pos + 2].to_int()
      let u0 = b0 | ((b1 & 0x0F) << 8)
      let u1 = b2 | ((b1 & 0xF0) << 4)
      flat.push(sign_extend_12(u0))
      flat.push(sign_extend_12(u1))
      pos += 3
      decoded += 2
    } else {
      // Single trailing sample (odd total sample count)
      let b0 = bytes[pos].to_int()
      let b1 = bytes[pos + 1].to_int()
      let u0 = b0 | ((b1 & 0x0F) << 8)
      flat.push(sign_extend_12(u0))
      decoded += 1
    }
  }

  let channels : Array[Array[Int32]] = Array::makei(num_channels, fn(_) {
    Array(capacity=frames)
  })
  let mut idx = 0
  for _f = 0; _f < frames; _f = _f + 1 {
    for c = 0; c < num_channels; c = c + 1 {
      channels[c].push(flat[idx])
      idx += 1
    }
  }
  channels
}

///|
/// Encode multi-channel digital samples into WFDB Format 212
/// (12-bit signed two's complement packed 2 samples per 3 bytes).
pub fn encode_format212(
  channels : Array[Array[Int32]],
) -> Bytes raise WfdbError {
  if channels.is_empty() {
    raise InvalidSignalData("cannot encode zero channels")
  }
  let frames = channels[0].length()
  for c = 1; c < channels.length(); c = c + 1 {
    if channels[c].length() != frames {
      raise InvalidSignalData("all channels must have equal sample counts")
    }
  }
  let total = frames * channels.length()
  let flat : Array[Int32] = Array(capacity=total)
  for f = 0; f < frames; f = f + 1 {
    for c = 0; c < channels.length(); c = c + 1 {
      let s = channels[c][f]
      if s < -2048 || s > 2047 {
        raise InvalidSignalData(
          "format 212 sample out of 12-bit signed range [-2048, 2047]: \{s}",
        )
      }
      flat.push(s)
    }
  }

  let out : Array[Byte] = Array(capacity=(total + 1) / 2 * 3)
  let mut i = 0
  while i < total {
    let v0 = flat[i] & 0xFFF
    let v1 = if i + 1 < total { flat[i + 1] & 0xFFF } else { 0 }
    let b0 = v0 & 0xFF
    let b1 = ((v0 >> 8) & 0x0F) | (((v1 >> 8) & 0x0F) << 4)
    let b2 = v1 & 0xFF
    out.push(b0.to_byte())
    out.push(b1.to_byte())
    if i + 1 < total {
      out.push(b2.to_byte())
    }
    i += 2
  }
  Bytes::from_array(out)
}

///|
/// Sign-extend a 24-bit unsigned integer into signed 32-bit range `[-8388608, 8388607]`.
fn sign_extend_24(u : Int32) -> Int32 {
  if u >= 8388608 {
    u - 16777216
  } else {
    u
  }
}

///|
/// Encode multi-channel digital samples into WFDB Format 61 (16-bit signed big-endian).
pub fn encode_format61(channels : Array[Array[Int32]]) -> Bytes raise WfdbError {
  if channels.is_empty() {
    raise InvalidSignalData("cannot encode zero channels")
  }
  let frames = channels[0].length()
  for c = 1; c < channels.length(); c = c + 1 {
    if channels[c].length() != frames {
      raise InvalidSignalData("all channels must have equal sample counts")
    }
  }
  let out : Array[Byte] = Array(capacity=frames * channels.length() * 2)
  for f = 0; f < frames; f = f + 1 {
    for c = 0; c < channels.length(); c = c + 1 {
      let v = channels[c][f] & 0xFFFF
      out.push(((v >> 8) & 0xFF).to_byte())
      out.push((v & 0xFF).to_byte())
    }
  }
  Bytes::from_array(out)
}

///|
/// Encode multi-channel digital samples into WFDB Format 80 (8-bit offset binary, bias 128).
pub fn encode_format80(channels : Array[Array[Int32]]) -> Bytes raise WfdbError {
  if channels.is_empty() {
    raise InvalidSignalData("cannot encode zero channels")
  }
  let frames = channels[0].length()
  for c = 1; c < channels.length(); c = c + 1 {
    if channels[c].length() != frames {
      raise InvalidSignalData("all channels must have equal sample counts")
    }
  }
  let out : Array[Byte] = Array(capacity=frames * channels.length())
  for f = 0; f < frames; f = f + 1 {
    for c = 0; c < channels.length(); c = c + 1 {
      let s = channels[c][f]
      if s < -128 || s > 127 {
        raise InvalidSignalData(
          "format 80 sample out of signed 8-bit range [-128, 127]: \{s}",
        )
      }
      out.push((s + 128).to_byte())
    }
  }
  Bytes::from_array(out)
}

///|
/// Decode raw interleaved digital samples from WFDB Format 24 (24-bit signed little-endian).
pub fn decode_format24(
  bytes : Bytes,
  num_channels : Int32,
  num_samples~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
) -> Array[Array[Int32]] raise WfdbError {
  if num_channels <= 0 {
    raise InvalidSignalData("num_channels must be positive")
  }
  if byte_offset < 0 || byte_offset > bytes.length() {
    raise InvalidSignalData("byte_offset out of range: \{byte_offset}")
  }
  let avail_bytes = bytes.length() - byte_offset
  let max_frames = avail_bytes / (num_channels * 3)
  let frames = if num_samples > 0 {
    if num_samples > max_frames {
      raise InvalidSignalData(
        "format 24 buffer too short: need \{num_samples} frames, have \{max_frames}",
      )
    }
    num_samples
  } else {
    max_frames
  }

  let channels : Array[Array[Int32]] = Array::makei(num_channels, fn(_) {
    Array(capacity=frames)
  })
  let mut pos = byte_offset
  for _f = 0; _f < frames; _f = _f + 1 {
    for c = 0; c < num_channels; c = c + 1 {
      let b0 = bytes[pos].to_int()
      let b1 = bytes[pos + 1].to_int()
      let b2 = bytes[pos + 2].to_int()
      channels[c].push(sign_extend_24(b0 | (b1 << 8) | (b2 << 16)))
      pos += 3
    }
  }
  channels
}

///|
/// Encode multi-channel digital samples into WFDB Format 24 (24-bit signed little-endian).
pub fn encode_format24(channels : Array[Array[Int32]]) -> Bytes raise WfdbError {
  if channels.is_empty() {
    raise InvalidSignalData("cannot encode zero channels")
  }
  let frames = channels[0].length()
  for c = 1; c < channels.length(); c = c + 1 {
    if channels[c].length() != frames {
      raise InvalidSignalData("all channels must have equal sample counts")
    }
  }
  let out : Array[Byte] = Array(capacity=frames * channels.length() * 3)
  for f = 0; f < frames; f = f + 1 {
    for c = 0; c < channels.length(); c = c + 1 {
      let s = channels[c][f]
      if s < -8388608 || s > 8388607 {
        raise InvalidSignalData(
          "format 24 sample out of 24-bit signed range [-8388608, 8388607]: \{s}",
        )
      }
      let v = s & 0xFFFFFF
      out.push((v & 0xFF).to_byte())
      out.push(((v >> 8) & 0xFF).to_byte())
      out.push(((v >> 16) & 0xFF).to_byte())
    }
  }
  Bytes::from_array(out)
}

///|
/// Decode raw interleaved digital samples from WFDB Format 32 (32-bit signed little-endian).
pub fn decode_format32(
  bytes : Bytes,
  num_channels : Int32,
  num_samples~ : Int32 = 0,
  byte_offset~ : Int32 = 0,
) -> Array[Array[Int32]] raise WfdbError {
  if num_channels <= 0 {
    raise InvalidSignalData("num_channels must be positive")
  }
  if byte_offset < 0 || byte_offset > bytes.length() {
    raise InvalidSignalData("byte_offset out of range: \{byte_offset}")
  }
  let avail_bytes = bytes.length() - byte_offset
  let max_frames = avail_bytes / (num_channels * 4)
  let frames = if num_samples > 0 {
    if num_samples > max_frames {
      raise InvalidSignalData(
        "format 32 buffer too short: need \{num_samples} frames, have \{max_frames}",
      )
    }
    num_samples
  } else {
    max_frames
  }

  let channels : Array[Array[Int32]] = Array::makei(num_channels, fn(_) {
    Array(capacity=frames)
  })
  let mut pos = byte_offset
  for _f = 0; _f < frames; _f = _f + 1 {
    for c = 0; c < num_channels; c = c + 1 {
      let b0 = bytes[pos].to_int()
      let b1 = bytes[pos + 1].to_int()
      let b2 = bytes[pos + 2].to_int()
      let b3 = bytes[pos + 3].to_int()
      channels[c].push(b0 | (b1 << 8) | (b2 << 16) | (b3 << 24))
      pos += 4
    }
  }
  channels
}

///|
/// Encode multi-channel digital samples into WFDB Format 32 (32-bit signed little-endian).
pub fn encode_format32(channels : Array[Array[Int32]]) -> Bytes raise WfdbError {
  if channels.is_empty() {
    raise InvalidSignalData("cannot encode zero channels")
  }
  let frames = channels[0].length()
  for c = 1; c < channels.length(); c = c + 1 {
    if channels[c].length() != frames {
      raise InvalidSignalData("all channels must have equal sample counts")
    }
  }
  let out : Array[Byte] = Array(capacity=frames * channels.length() * 4)
  for f = 0; f < frames; f = f + 1 {
    for c = 0; c < channels.length(); c = c + 1 {
      let v = channels[c][f]
      out.push((v & 0xFF).to_byte())
      out.push(((v >> 8) & 0xFF).to_byte())
      out.push(((v >> 16) & 0xFF).to_byte())
      out.push(((v >> 24) & 0xFF).to_byte())
    }
  }
  Bytes::from_array(out)
}

///|
/// Retrieve the physical-unit waveform array for a named lead (case-insensitive, e.g. `"MLII"`).
pub fn SignalData::channel_by_name(
  self : SignalData,
  name : String,
) -> Array[Double]? {
  match self.header.find_channel(name) {
    Some(idx) =>
      if idx >= 0 && idx < self.physical.length() {
        Some(self.physical[idx])
      } else {
        None
      }
    None => None
  }
}

///|
/// Decode a WFDB `.dat` signal byte stream using metadata from `header`.
/// Optionally validates per-channel 16-bit checksums (when header checksum != 0).
pub fn decode_signals(
  header : RecordHeader,
  dat_bytes : Bytes,
  verify_checksum~ : Bool = true,
) -> SignalData raise WfdbError {
  let num_channels = header.signals.length()
  if num_channels == 0 {
    raise InvalidSignalData("header declares zero signals")
  }
  let fmt = header.signals[0].format
  let offset = header.signals[0].byte_offset
  for c = 1; c < num_channels; c = c + 1 {
    if header.signals[c].format != fmt {
      raise InvalidSignalData(
        "mixed formats across channels in single .dat buffer are not supported",
      )
    }
  }

  let digital = match fmt {
    16 =>
      decode_format16(
        dat_bytes,
        num_channels,
        num_samples=header.num_samples,
        byte_offset=offset,
      )
    24 =>
      decode_format24(
        dat_bytes,
        num_channels,
        num_samples=header.num_samples,
        byte_offset=offset,
      )
    32 =>
      decode_format32(
        dat_bytes,
        num_channels,
        num_samples=header.num_samples,
        byte_offset=offset,
      )
    61 =>
      decode_format61(
        dat_bytes,
        num_channels,
        num_samples=header.num_samples,
        byte_offset=offset,
      )
    80 =>
      decode_format80(
        dat_bytes,
        num_channels,
        num_samples=header.num_samples,
        byte_offset=offset,
      )
    212 =>
      decode_format212(
        dat_bytes,
        num_channels,
        num_samples=header.num_samples,
        byte_offset=offset,
      )
    _ => raise UnsupportedFormat(fmt)
  }

  if verify_checksum {
    for c = 0; c < num_channels; c = c + 1 {
      let expected = header.signals[c].checksum
      if expected != 0 {
        let actual = compute_checksum(digital[c])
        if actual != expected {
          raise ChecksumMismatch(channel=c, expected~, actual~)
        }
      }
    }
  }

  let physical : Array[Array[Double]] = Array::makei(num_channels, fn(c) {
    let spec = header.signals[c]
    let src = digital[c]
    Array::makei(src.length(), fn(i) { spec.adc_to_physical(src[i]) })
  })

  { header, digital, physical, }
}

///|
/// Build a complete WFDB `.hea` header and encoded `.dat` bytes from physical-unit signals.
pub fn encode_record(
  record_name : String,
  sampling_freq : Double,
  physical_channels : Array[Array[Double]],
  format~ : Int32 = 16,
  gain~ : Double = 200.0,
  baseline~ : Int32 = 0,
  descriptions~ : Array[String] = [],
  comments~ : Array[String] = [],
) -> (RecordHeader, Bytes) raise WfdbError {
  if physical_channels.is_empty() {
    raise InvalidSignalData("cannot encode empty record")
  }
  let n_samples = physical_channels[0].length()
  let n_ch = physical_channels.length()
  let dat_name = "\{record_name}.dat"
  let adc_res = match format {
    80 => 8
    212 => 12
    24 => 24
    32 => 32
    _ => 16
  }

  let digital : Array[Array[Int32]] = []
  let specs : Array[SignalSpec] = []
  for c = 0; c < n_ch; c = c + 1 {
    if physical_channels[c].length() != n_samples {
      raise InvalidSignalData("all channels must have equal length")
    }
    let desc = if c < descriptions.length() {
      descriptions[c]
    } else {
      "CH\{c}"
    }
    let tmp_spec = SignalSpec::new(
      dat_name,
      format,
      gain~,
      baseline~,
      adc_res~,
      adc_zero=baseline,
      description=desc,
    )
    let dig = Array::makei(n_samples, fn(i) {
      tmp_spec.physical_to_adc(physical_channels[c][i])
    })
    let init_val = if n_samples > 0 { dig[0] } else { baseline }
    let csum = compute_checksum(dig)
    digital.push(dig)
    specs.push(
      SignalSpec::new(
        dat_name,
        format,
        gain~,
        baseline~,
        adc_res~,
        adc_zero=baseline,
        init_value=init_val,
        checksum=csum,
        description=desc,
      ),
    )
  }

  let dat_bytes = match format {
    16 => encode_format16(digital)
    24 => encode_format24(digital)
    32 => encode_format32(digital)
    61 => encode_format61(digital)
    80 => encode_format80(digital)
    212 => encode_format212(digital)
    _ => raise UnsupportedFormat(format)
  }

  let header : RecordHeader = {
    record_name,
    num_segments: None,
    num_signals: n_ch,
    sampling_freq,
    counter_freq: None,
    base_counter: None,
    num_samples: n_samples,
    base_time: None,
    base_date: None,
    signals: specs,
    comments,
  }
  (header, dat_bytes)
}
