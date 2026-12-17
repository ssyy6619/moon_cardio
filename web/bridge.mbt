///|
/// Browser JS/ESM bridge for `ssyy6619/moon_cardio`.
/// Exports JSON-returning entrypoints compiled directly to JavaScript via `moon build --target js --release`,
/// enabling zero-backend, privacy-preserving ECG/WFDB/HRV analysis in the browser.

///|
fn b64_val(ch : Int32) -> Int32 {
  if ch >= 65 && ch <= 90 {
    ch - 65
  } else if ch >= 97 && ch <= 122 {
    ch - 71
  } else if ch >= 48 && ch <= 57 {
    ch + 4
  } else if ch == 43 {
    62
  } else if ch == 47 {
    63
  } else {
    -1
  }
}

///|
fn decode_base64(src : String) -> Bytes {
  let vals : Array[Int32] = []
  for ch in src {
    let c = ch.to_int()
    if c == 61 {
      vals.push(-2)
    } else {
      let v = b64_val(c)
      if v >= 0 {
        vals.push(v)
      }
    }
  }
  let out : Array[Byte] = Array(capacity=vals.length() * 3 / 4)
  let mut i = 0
  while i + 3 < vals.length() {
    let a = vals[i]
    let b = vals[i + 1]
    let c = vals[i + 2]
    let d = vals[i + 3]
    out.push(((a << 2) | (b >> 4)).to_byte())
    if c >= 0 {
      out.push((((b & 0x0F) << 4) | (c >> 2)).to_byte())
      if d >= 0 {
        out.push((((c & 0x03) << 6) | d).to_byte())
      }
    }
    i += 4
  }
  Bytes::from_array(out)
}

///|
fn escape_json(s : String) -> String {
  let sb = StringBuilder()
  sb.write_char('"')
  for ch in s {
    match ch {
      '"' => sb.write_string("\\\"")
      '\\' => sb.write_string("\\\\")
      '\n' => sb.write_string("\\n")
      '\r' => sb.write_string("\\r")
      '\t' => sb.write_string("\\t")
      _ => sb.write_char(ch)
    }
  }
  sb.write_char('"')
  sb.to_string()
}

///|
fn error_json(msg : String) -> String {
  "{\"ok\":false,\"error\":\{escape_json(msg)}}"
}

///|
fn format_f2(v : Double) -> String {
  let scaled = (v * 100.0 + (if v >= 0.0 { 0.5 } else { -0.5 })).to_int()
  let neg = scaled < 0
  let a = if neg { -scaled } else { scaled }
  let whole = a / 100
  let frac = a % 100
  let sign = if neg { "-" } else { "" }
  let f = if frac < 10 { "0\{frac}" } else { "\{frac}" }
  "\{sign}\{whole}.\{f}"
}

///|
fn build_response_json(
  report : @cardio.CardioReport,
  ecg_svg : String,
  pc_svg : String,
  psd_svg : String,
  tacho_svg : String,
  beat_svg : String,
  extra_meta_json : String,
) -> String {
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true,\"record_name\":")
  sb.write_string(escape_json(report.record_name))
  sb.write_string(",\"report\":")
  sb.write_string(report.to_json_string())
  sb.write_string(",\"markdown\":")
  sb.write_string(escape_json(report.to_markdown()))
  sb.write_string(",\"svgs\":{\"ecg\":")
  sb.write_string(escape_json(ecg_svg))
  sb.write_string(",\"beat\":")
  sb.write_string(escape_json(beat_svg))
  sb.write_string(",\"tachogram\":")
  sb.write_string(escape_json(tacho_svg))
  sb.write_string(",\"poincare\":")
  sb.write_string(escape_json(pc_svg))
  sb.write_string(",\"psd\":")
  sb.write_string(escape_json(psd_svg))
  sb.write_string("}")
  if !extra_meta_json.is_empty() {
    sb.write_string(",\"meta\":")
    sb.write_string(extra_meta_json)
  }
  sb.write_string("}")
  sb.to_string()
}

///|
/// Synthesize a configurable P-QRS-T ECG, round-trip it through WFDB Format 212 with
/// 16-bit checksum validation, and return JSON containing metrics, Markdown report, and 5 SVGs.
#export_name("run_synthetic_web")
pub fn run_synthetic_web(
  duration_sec : Double,
  mean_hr_bpm : Double,
  lf_amp_ms : Double,
  hf_amp_ms : Double,
  baseline_wander_mv : Double,
  powerline_mv : Double,
  noise_std_mv : Double,
) -> String {
  let dur = if duration_sec < 15.0 {
    15.0
  } else if duration_sec > 300.0 {
    300.0
  } else {
    duration_sec
  }
  let hr = if mean_hr_bpm < 40.0 {
    40.0
  } else if mean_hr_bpm > 160.0 {
    160.0
  } else {
    mean_hr_bpm
  }
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=dur,
    sampling_freq=360.0,
    mean_hr_bpm=hr,
    lf_amp_ms~,
    hf_amp_ms~,
    baseline_wander_mv~,
    powerline_mv~,
    noise_std_mv~,
    seed=20261217UL,
  )
  let ecg = @synth.generate_ecg(cfg)
  try {
    let (hdr, dat) = @wfdb.encode_record(
      "synthetic_lead_ii",
      ecg.sampling_freq,
      [ecg.samples],
      format=212,
      gain=200.0,
      baseline=1024,
      descriptions=["MLII"],
    ) catch {
      e => return error_json("WFDB encode error: \{debug(e)}")
    }
    let pl : Double? = if powerline_mv > 0.0 { Some(50.0) } else { None }
    let report = @cardio.analyze_wfdb(
      hdr.to_hea_string(),
      dat,
      channel=0,
      verify_checksum=true,
      powerline_hz=pl,
    )
    let cleaned = @dsp.clean_ecg(
      ecg.samples,
      ecg.sampling_freq,
      powerline_hz=pl,
    ) catch {
      e => return error_json("ECG filter error: \{debug(e)}")
    }
    let det_eval = @dsp.evaluate_r_peaks(
      report.r_peaks,
      ecg.true_r_peaks,
      ecg.sampling_freq,
      tolerance_ms=40.0,
    )
    let (ecg_svg, pc_svg, psd_svg) = @cardio.render_report_svgs(
      cleaned,
      report,
      strip_duration_sec=6.0,
    )
    let (tacho_svg, beat_svg) = @cardio.render_extended_svgs(report)
    let meta = "{\"source\":\"Synthetic Lead II (WFDB Format 212 round-trip)\",\"checksum_verified\":true,\"gt_beats\":\{ecg.true_r_peaks.length()},\"tp\":\{det_eval.true_positives},\"fp\":\{det_eval.false_positives},\"fn\":\{det_eval.false_negatives},\"f1_percent\":\{format_f2(det_eval.f1 * 100.0)},\"mae_ms\":\{format_f2(det_eval.mean_abs_error_ms)}}"
    build_response_json(
      report, ecg_svg, pc_svg, psd_svg, tacho_svg, beat_svg, meta,
    )
  } catch {
    e => error_json("Analysis error: \{debug(e)}")
  }
}

///|
/// Analyze an embedded real clinical PhysioNet MIT-BIH excerpt (`"100"`, `"101"`, or `"119"`),
/// validating Format 212 checksums and benchmarking Pan-Tompkins against cardiologist `.atr` beats.
#export_name("run_mitbih_preset_web")
pub fn run_mitbih_preset_web(record_id : String) -> String {
  let preset = match mitbih_preset(record_id) {
    Some(p) => p
    None =>
      return error_json(
        "Unknown MIT-BIH preset '\{record_id}'. Available: 100, 101, 119.",
      )
  }
  let dat_bytes = decode_base64(preset.dat_b64)
  let atr_bytes = decode_base64(preset.atr_b64)
  try {
    let header = @wfdb.parse_header(preset.hea) catch {
      e => return error_json("Header parse error: \{debug(e)}")
    }
    let sig = @wfdb.decode_signals(header, dat_bytes, verify_checksum=true) catch {
      e => return error_json("Signal decode error: \{debug(e)}")
    }
    let anns = @wfdb.decode_annotations(atr_bytes) catch {
      e => return error_json("Annotation decode error: \{debug(e)}")
    }
    let gt_beats = @wfdb.extract_beat_samples(anns, normal_only=false)
    let normal_beats = @wfdb.extract_beat_samples(anns, normal_only=true)
    let ectopic_count = gt_beats.length() - normal_beats.length()

    let report = @cardio.analyze_wfdb_lead(
      preset.hea,
      dat_bytes,
      "MLII",
      verify_checksum=true,
      powerline_hz=Some(preset.powerline_hz),
    )
    let cleaned = @dsp.clean_ecg(
      sig.physical[0],
      header.sampling_freq,
      powerline_hz=Some(preset.powerline_hz),
    ) catch {
      e => return error_json("Filter error: \{debug(e)}")
    }
    let det_eval = @dsp.evaluate_r_peaks(
      report.r_peaks,
      gt_beats,
      header.sampling_freq,
      tolerance_ms=100.0,
    )
    let (ecg_svg, pc_svg, psd_svg) = @cardio.render_report_svgs(
      cleaned,
      report,
      strip_duration_sec=10.0,
    )
    let (tacho_svg, beat_svg) = @cardio.render_extended_svgs(report)
    let meta = "{\"source\":\{escape_json(preset.label)},\"checksum_verified\":true,\"gt_beats\":\{gt_beats.length()},\"ectopic_beats\":\{ectopic_count},\"tp\":\{det_eval.true_positives},\"fp\":\{det_eval.false_positives},\"fn\":\{det_eval.false_negatives},\"f1_percent\":\{format_f2(det_eval.f1 * 100.0)},\"mae_ms\":\{format_f2(det_eval.mean_abs_error_ms)}}"
    build_response_json(
      report, ecg_svg, pc_svg, psd_svg, tacho_svg, beat_svg, meta,
    )
  } catch {
    e => error_json("MIT-BIH analysis error: \{debug(e)}")
  }
}

///|
/// Analyze a user-uploaded PhysioNet WFDB `.hea` text + base64-encoded `.dat` binary file
/// completely offline in the browser. Pass `powerline_hz <= 0.0` to disable notch filtering.
#export_name("analyze_wfdb_web")
pub fn analyze_wfdb_web(
  hea_text : String,
  dat_b64 : String,
  lead_name : String,
  powerline_hz : Double,
) -> String {
  let dat_bytes = decode_base64(dat_b64)
  let pl : Double? = if powerline_hz > 0.0 { Some(powerline_hz) } else { None }
  try {
    let header = @wfdb.parse_header(hea_text) catch {
      e => return error_json("Invalid WFDB .hea header: \{debug(e)}")
    }
    let ch_idx = if lead_name[:].trim().is_empty() {
      0
    } else {
      match header.find_channel(lead_name) {
        Some(idx) => idx
        None => 0
      }
    }
    // Try checksum verification first; gracefully handle partial/truncated user clips if checksum differs
    let (sig, csum_ok) = (
      @wfdb.decode_signals(header, dat_bytes, verify_checksum=true),
      true,
    ) catch {
      @wfdb.ChecksumMismatch(_) =>
        (
          @wfdb.decode_signals(header, dat_bytes, verify_checksum=false) catch {
            e2 => return error_json("WFDB decode failed: \{debug(e2)}")
          },
          false,
        )
      e => return error_json("WFDB decode failed: \{debug(e)}")
    }
    if ch_idx < 0 || ch_idx >= sig.physical.length() {
      return error_json("Channel index out of range")
    }
    let raw_sig = sig.physical[ch_idx]
    let report = @cardio.analyze_ecg(
      raw_sig,
      header.sampling_freq,
      record_name=header.record_name,
      powerline_hz=pl,
    )
    let cleaned = @dsp.clean_ecg(raw_sig, header.sampling_freq, powerline_hz=pl) catch {
      e => return error_json("Filter failed: \{debug(e)}")
    }
    let strip_dur = if report.duration_sec < 10.0 {
      report.duration_sec
    } else {
      10.0
    }
    let (ecg_svg, pc_svg, psd_svg) = @cardio.render_report_svgs(
      cleaned,
      report,
      strip_duration_sec=strip_dur,
    )
    let (tacho_svg, beat_svg) = @cardio.render_extended_svgs(report)
    let lead_desc = if ch_idx < header.signals.length() {
      header.signals[ch_idx].description
    } else {
      "CH\{ch_idx}"
    }
    let meta = "{\"source\":\"Uploaded WFDB (\{header.record_name}, lead \{lead_desc})\",\"checksum_verified\":\{csum_ok}}"
    build_response_json(
      report, ecg_svg, pc_svg, psd_svg, tacho_svg, beat_svg, meta,
    )
  } catch {
    e => error_json("WFDB analysis error: \{debug(e)}")
  }
}

///|
fn parse_rr_tokens(text : String) -> Array[Double] {
  let raw_vals : Array[Double] = []
  let tok = StringBuilder()
  let flush = fn() {
    if !tok.is_empty() {
      let s = tok.to_string()
      tok.reset()
      let parsed : Double? = Some(@string.parse_double(s[:])) catch {
        _ => None
      }
      match parsed {
        Some(v) => if v > 0.0 && !v.is_nan() { raw_vals.push(v) }
        None => ()
      }
    }
  }
  for raw_line in text[:].split("\n") {
    let line = raw_line.trim()
    if line.is_empty() || line.has_prefix("#") {
      continue
    }
    for ch in line {
      if ch == ',' || ch == ';' || ch == ' ' || ch == '\t' || ch == '\r' {
        flush()
      } else {
        tok.write_char(ch)
      }
    }
    flush()
  }
  if raw_vals.is_empty() {
    return []
  }
  // Auto-detect seconds vs milliseconds (median < 10.0 -> convert s to ms)
  let sorted = raw_vals.copy()
  sorted.sort()
  let med = sorted[sorted.length() / 2]
  if med > 0.1 && med < 10.0 {
    Array::makei(raw_vals.length(), fn(i) { raw_vals[i] * 1000.0 })
  } else {
    raw_vals
  }
}

///|
/// Analyze pasted/uploaded RR intervals (ms or seconds, separated by commas/newlines/spaces)
/// and return JSON metrics, Markdown report, and Tachogram / Poincaré / PSD SVG charts.
#export_name("analyze_rr_text_web")
pub fn analyze_rr_text_web(rr_text : String, record_name : String) -> String {
  let rrs = parse_rr_tokens(rr_text)
  if rrs.length() < 8 {
    return error_json(
      "At least 8 positive RR intervals are required (found \{rrs.length()}).",
    )
  }
  let name = if record_name[:].trim().is_empty() {
    "pasted_rr"
  } else {
    record_name[:].trim().to_owned()
  }
  try {
    let report = @cardio.analyze_rr(rrs, record_name=name)
    let (_, pc_svg, psd_svg) = @cardio.render_report_svgs([], report)
    let (tacho_svg, _) = @cardio.render_extended_svgs(report)
    let meta = "{\"source\":\"RR Interval Text / CSV (\{rrs.length()} beats)\"}"
    build_response_json(report, "", pc_svg, psd_svg, tacho_svg, "", meta)
  } catch {
    e => error_json("RR analysis error: \{debug(e)}")
  }
}
