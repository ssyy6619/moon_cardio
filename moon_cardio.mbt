///|
/// Unified error type for top-level `moon_cardio` analysis pipelines.
#derive(Eq, Debug)
pub suberror CardioError {
  Wfdb(@wfdb.WfdbError)
  Dsp(@dsp.DspError)
  Hrv(@hrv.HrvError)
  InvalidChannel(Int32)
}

///|
/// End-to-end clinical ECG & Heart Rate Variability analysis report.
#derive(Eq, Debug)
pub(all) struct CardioReport {
  record_name : String
  sampling_freq : Double
  duration_sec : Double
  r_peaks : Array[Int32]
  raw_rr_ms : Array[Double]
  cleaned_rr : @dsp.CleanedRr
  time_domain : @hrv.TimeDomainMetrics
  freq_welch : @hrv.FrequencyDomainMetrics
  freq_lomb : @hrv.FrequencyDomainMetrics
  nonlinear : @hrv.NonlinearMetrics
}

///|
/// Run a complete HRV analysis directly on an array of RR intervals (in milliseconds).
pub fn analyze_rr(
  rr_ms : Array[Double],
  record_name~ : String = "rr_record",
  clean_artifacts~ : Bool = true,
) -> CardioReport raise CardioError {
  let cleaned = if clean_artifacts {
    @dsp.clean_rr_intervals(rr_ms)
  } else {
    { nn_ms: rr_ms.copy(), rejected_indices: [], artifact_ratio: 0.0, }
  }
  let td = @hrv.compute_time_domain(cleaned.nn_ms) catch { e => raise Hrv(e) }
  let fw = @hrv.compute_frequency_domain_welch(cleaned.nn_ms) catch {
    e => raise Hrv(e)
  }
  let fl = @hrv.compute_frequency_domain_lomb(cleaned.nn_ms) catch {
    e => raise Hrv(e)
  }
  let nl = @hrv.compute_nonlinear(cleaned.nn_ms) catch { e => raise Hrv(e) }
  let mut total_ms = 0.0
  for x in rr_ms {
    total_ms += x
  }
  {
    record_name,
    sampling_freq: 0.0,
    duration_sec: total_ms / 1000.0,
    r_peaks: [],
    raw_rr_ms: rr_ms.copy(),
    cleaned_rr: cleaned,
    time_domain: td,
    freq_welch: fw,
    freq_lomb: fl,
    nonlinear: nl,
  }
}

///|
/// Run an end-to-end clinical ECG analysis pipeline:
/// zero-phase Butterworth/Notch cleaning -> Pan-Tompkins R-peak detection ->
/// RR extraction & artifact rejection -> Time/Frequency (Welch & Lomb-Scargle)/Nonlinear HRV.
pub fn analyze_ecg(
  samples : Array[Double],
  sampling_freq : Double,
  record_name~ : String = "ecg_record",
  powerline_hz~ : Double? = None,
) -> CardioReport raise CardioError {
  let cleaned_sig = @dsp.clean_ecg(samples, sampling_freq, powerline_hz~) catch {
    e => raise Dsp(e)
  }
  let peaks = @dsp.detect_r_peaks_pan_tompkins(cleaned_sig, sampling_freq) catch {
    e => raise Dsp(e)
  }
  let raw_rr = @dsp.r_peaks_to_rr_ms(peaks, sampling_freq) catch {
    e => raise Dsp(e)
  }
  let base = analyze_rr(raw_rr, record_name~)
  {
    ..base,
    sampling_freq,
    duration_sec: samples.length().to_double() / sampling_freq,
    r_peaks: peaks,
  }
}

///|
/// Parse a PhysioNet WFDB `.hea` header and `.dat` signal byte stream, extract the requested
/// channel, and run the full end-to-end ECG + HRV clinical analysis pipeline.
pub fn analyze_wfdb(
  hea_text : String,
  dat_bytes : Bytes,
  channel~ : Int32 = 0,
  verify_checksum~ : Bool = true,
  powerline_hz~ : Double? = None,
) -> CardioReport raise CardioError {
  let header = @wfdb.parse_header(hea_text) catch { e => raise Wfdb(e) }
  let sig_data = @wfdb.decode_signals(header, dat_bytes, verify_checksum~) catch {
    e => raise Wfdb(e)
  }
  if channel < 0 || channel >= sig_data.physical.length() {
    raise InvalidChannel(channel)
  }
  analyze_ecg(
    sig_data.physical[channel],
    header.sampling_freq,
    record_name=header.record_name,
    powerline_hz~,
  )
}

///|
/// Parse a PhysioNet WFDB record and analyze a channel selected by lead name
/// (case-insensitive, e.g., `"MLII"` or `"V5"`).
pub fn analyze_wfdb_lead(
  hea_text : String,
  dat_bytes : Bytes,
  lead_name : String,
  verify_checksum~ : Bool = true,
  powerline_hz~ : Double? = None,
) -> CardioReport raise CardioError {
  let header = @wfdb.parse_header(hea_text) catch { e => raise Wfdb(e) }
  match header.find_channel(lead_name) {
    Some(ch) =>
      analyze_wfdb(
        hea_text,
        dat_bytes,
        channel=ch,
        verify_checksum~,
        powerline_hz~,
      )
    None => raise InvalidChannel(-1)
  }
}

///|
fn round2(v : Double) -> String {
  let scaled = @math.round(v * 100.0).to_int()
  let neg = scaled < 0
  let a = if neg { -scaled } else { scaled }
  let whole = a / 100
  let frac = a % 100
  let sign = if neg { "-" } else { "" }
  let f = if frac < 10 { "0\{frac}" } else { "\{frac}" }
  "\{sign}\{whole}.\{f}"
}

///|
fn round3(v : Double) -> String {
  let scaled = @math.round(v * 1000.0).to_int()
  let neg = scaled < 0
  let a = if neg { -scaled } else { scaled }
  let whole = a / 1000
  let frac = a % 1000
  let sign = if neg { "-" } else { "" }
  let f = if frac < 10 {
    "00\{frac}"
  } else if frac < 100 {
    "0\{frac}"
  } else {
    "\{frac}"
  }
  "\{sign}\{whole}.\{f}"
}

///|
/// Format a `CardioReport` as a clean clinical Markdown summary table.
pub fn CardioReport::to_markdown(self : CardioReport) -> String {
  let sb = StringBuilder()
  let td = self.time_domain
  let fw = self.freq_welch
  let fl = self.freq_lomb
  let nl = self.nonlinear
  sb.write_string("# Clinical HRV Report: `\{self.record_name}`\n\n")
  sb.write_string(
    "- **Duration**: \{round2(self.duration_sec)} s | **Fs**: \{round2(self.sampling_freq)} Hz | **Beats (NN)**: \{td.count} | **Artifacts Rejected**: \{self.cleaned_rr.rejected_indices.length()} (\{round2(self.cleaned_rr.artifact_ratio * 100.0)}%)\n\n",
  )
  sb.write_string("## Time-Domain & Geometric Metrics\n\n")
  sb.write_string("| Metric | Value | Unit |\n| :--- | ---: | :--- |\n")
  sb.write_string("| Mean HR | \{round2(td.mean_hr_bpm)} | bpm |\n")
  sb.write_string(
    "| Min / Max HR | \{round2(td.min_hr_bpm)} / \{round2(td.max_hr_bpm)} | bpm |\n",
  )
  sb.write_string("| Mean NN | \{round2(td.mean_nn_ms)} | ms |\n")
  sb.write_string("| SDNN | \{round2(td.sdnn_ms)} | ms |\n")
  sb.write_string("| RMSSD | \{round2(td.rmssd_ms)} | ms |\n")
  sb.write_string("| SDSD | \{round2(td.sdsd_ms)} | ms |\n")
  sb.write_string("| pNN50 (NN50) | \{round2(td.pnn50)} (\{td.nn50}) | % |\n")
  sb.write_string("| pNN20 (NN20) | \{round2(td.pnn20)} (\{td.nn20}) | % |\n")
  sb.write_string("| HRV Triangular Index (HTI) | \{round2(td.hti)} | - |\n")
  sb.write_string("| TINN | \{round2(td.tinn_ms)} | ms |\n\n")

  sb.write_string("## Frequency-Domain Metrics\n\n")
  sb.write_string(
    "| Band / Index | Welch PSD | Lomb-Scargle PSD | Unit |\n| :--- | ---: | ---: | :--- |\n",
  )
  sb.write_string(
    "| VLF (0.0033–0.04 Hz) | \{round2(fw.vlf_ms2)} | \{round2(fl.vlf_ms2)} | ms² |\n",
  )
  sb.write_string(
    "| LF (0.04–0.15 Hz) | \{round2(fw.lf_ms2)} | \{round2(fl.lf_ms2)} | ms² |\n",
  )
  sb.write_string(
    "| HF (0.15–0.40 Hz) | \{round2(fw.hf_ms2)} | \{round2(fl.hf_ms2)} | ms² |\n",
  )
  sb.write_string(
    "| Total Power | \{round2(fw.total_power_ms2)} | \{round2(fl.total_power_ms2)} | ms² |\n",
  )
  sb.write_string(
    "| LF / HF Ratio | \{round3(fw.lf_hf_ratio)} | \{round3(fl.lf_hf_ratio)} | - |\n",
  )
  sb.write_string(
    "| LFn / HFn | \{round2(fw.lf_norm)} / \{round2(fw.hf_norm)} | \{round2(fl.lf_norm)} / \{round2(fl.hf_norm)} | n.u. |\n",
  )
  sb.write_string(
    "| LF / HF Peak Freq | \{round3(fw.lf_peak_hz)} / \{round3(fw.hf_peak_hz)} | \{round3(fl.lf_peak_hz)} / \{round3(fl.hf_peak_hz)} | Hz |\n\n",
  )

  sb.write_string("## Nonlinear Metrics\n\n")
  sb.write_string("| Metric | Value | Unit |\n| :--- | ---: | :--- |\n")
  sb.write_string("| Poincaré SD1 | \{round2(nl.sd1_ms)} | ms |\n")
  sb.write_string("| Poincaré SD2 | \{round2(nl.sd2_ms)} | ms |\n")
  sb.write_string("| SD1 / SD2 Ratio | \{round3(nl.sd1_sd2_ratio)} | - |\n")
  sb.write_string(
    "| Ellipse Area S | \{round2(nl.ellipse_area_ms2)} | ms² |\n",
  )
  sb.write_string("| CSI / CVI | \{round3(nl.csi)} / \{round3(nl.cvi)} | - |\n")
  sb.write_string(
    "| Sample Entropy (SampEn) | \{round3(nl.sample_entropy)} | - |\n",
  )
  sb.write_string(
    "| Approximate Entropy (ApEn) | \{round3(nl.approx_entropy)} | - |\n",
  )
  sb.write_string("| DFA α1 (4–16 beats) | \{round3(nl.dfa_alpha1)} | - |\n")
  sb.write_string(
    "| DFA α2 (16–64 beats) | \{round3(nl.dfa_alpha2)} | - |\n",
  )
  sb.to_string()
}

///|
/// Serialize the core HRV metrics of a `CardioReport` into a JSON string.
pub fn CardioReport::to_json_string(self : CardioReport) -> String {
  let td = self.time_domain
  let fw = self.freq_welch
  let fl = self.freq_lomb
  let nl = self.nonlinear
  let sb = StringBuilder()
  sb.write_string("{\n")
  sb.write_string("  \"record_name\": \"\{self.record_name}\",\n")
  sb.write_string("  \"sampling_freq\": \{round2(self.sampling_freq)},\n")
  sb.write_string("  \"duration_sec\": \{round2(self.duration_sec)},\n")
  sb.write_string("  \"nn_count\": \{td.count},\n")
  sb.write_string(
    "  \"artifact_ratio\": \{round3(self.cleaned_rr.artifact_ratio)},\n",
  )
  sb.write_string("  \"time_domain\": {\n")
  sb.write_string("    \"mean_hr_bpm\": \{round2(td.mean_hr_bpm)},\n")
  sb.write_string("    \"mean_nn_ms\": \{round2(td.mean_nn_ms)},\n")
  sb.write_string("    \"sdnn_ms\": \{round2(td.sdnn_ms)},\n")
  sb.write_string("    \"rmssd_ms\": \{round2(td.rmssd_ms)},\n")
  sb.write_string("    \"sdsd_ms\": \{round2(td.sdsd_ms)},\n")
  sb.write_string("    \"pnn50\": \{round2(td.pnn50)},\n")
  sb.write_string("    \"hti\": \{round2(td.hti)},\n")
  sb.write_string("    \"tinn_ms\": \{round2(td.tinn_ms)}\n")
  sb.write_string("  },\n")
  sb.write_string("  \"frequency_domain\": {\n")
  sb.write_string(
    "    \"welch\": { \"vlf_ms2\": \{round2(fw.vlf_ms2)}, \"lf_ms2\": \{round2(fw.lf_ms2)}, \"hf_ms2\": \{round2(fw.hf_ms2)}, \"lf_hf_ratio\": \{round3(fw.lf_hf_ratio)} },\n",
  )
  sb.write_string(
    "    \"lomb_scargle\": { \"vlf_ms2\": \{round2(fl.vlf_ms2)}, \"lf_ms2\": \{round2(fl.lf_ms2)}, \"hf_ms2\": \{round2(fl.hf_ms2)}, \"lf_hf_ratio\": \{round3(fl.lf_hf_ratio)} }\n",
  )
  sb.write_string("  },\n")
  sb.write_string("  \"nonlinear\": {\n")
  sb.write_string("    \"sd1_ms\": \{round2(nl.sd1_ms)},\n")
  sb.write_string("    \"sd2_ms\": \{round2(nl.sd2_ms)},\n")
  sb.write_string("    \"sample_entropy\": \{round3(nl.sample_entropy)},\n")
  sb.write_string("    \"approx_entropy\": \{round3(nl.approx_entropy)},\n")
  sb.write_string("    \"dfa_alpha1\": \{round3(nl.dfa_alpha1)},\n")
  sb.write_string("    \"dfa_alpha2\": \{round3(nl.dfa_alpha2)}\n")
  sb.write_string("  }\n")
  sb.write_string("}")
  sb.to_string()
}

///|
/// Render all three clinical SVG visualizations (ECG strip, Poincaré plot, and PSD band chart)
/// for a given signal and its `CardioReport`.
pub fn render_report_svgs(
  samples : Array[Double],
  report : CardioReport,
  strip_duration_sec~ : Double = 6.0,
) -> (String, String, String) {
  let ecg_svg = @viz.render_ecg_strip_svg(
    samples,
    report.sampling_freq,
    report.r_peaks,
    start_sec=0.0,
    duration_sec=strip_duration_sec,
    title="ECG Lead II — \{report.record_name}",
  )
  let poincare_svg = @viz.render_poincare_svg(
    report.cleaned_rr.nn_ms,
    report.nonlinear,
    title="Poincare Plot — \{report.record_name}",
  )
  let psd_svg = @viz.render_psd_svg(
    report.freq_lomb,
    title="HRV Power Spectral Density — \{report.record_name}",
  )
  (ecg_svg, poincare_svg, psd_svg)
}

///|
/// Run a self-contained synthetic benchmark demo (3-minute noisy ECG -> WFDB Format 212
/// round-trip -> Pan-Tompkins -> full HRV report + SVG charts).
pub fn run_synthetic_demo() -> (CardioReport, String, String, String) raise CardioError {
  let cfg = @synth.EcgSimConfig::default(
    duration_sec=120.0,
    sampling_freq=360.0,
    mean_hr_bpm=70.0,
    lf_amp_ms=24.0,
    hf_amp_ms=36.0,
    baseline_wander_mv=0.20,
    powerline_mv=0.06,
    noise_std_mv=0.02,
    seed=20261212UL,
  )
  let ecg = @synth.generate_ecg(cfg)
  let (hdr, dat) = @wfdb.encode_record(
    "demo_mitbih_212",
    ecg.sampling_freq,
    [ecg.samples],
    format=212,
    gain=200.0,
    baseline=1024,
    descriptions=["MLII"],
    comments=["Synthetic resting Lead II ECG with 0.10 Hz LF + 0.25 Hz RSA"],
  ) catch {
    e => raise Wfdb(e)
  }
  let report = analyze_wfdb(
    hdr.to_hea_string(),
    dat,
    channel=0,
    verify_checksum=true,
    powerline_hz=Some(50.0),
  )
  let cleaned_sig = @dsp.clean_ecg(
    ecg.samples,
    ecg.sampling_freq,
    powerline_hz=Some(50.0),
  ) catch {
    e => raise Dsp(e)
  }
  let (ecg_svg, pc_svg, psd_svg) = render_report_svgs(cleaned_sig, report)
  (report, ecg_svg, pc_svg, psd_svg)
}
