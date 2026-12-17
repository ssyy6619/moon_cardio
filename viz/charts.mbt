///|
fn fmt2(v : Double) -> String {
  let scaled = @math.round(v * 100.0).to_int()
  let neg = scaled < 0
  let abs_v = if neg { -scaled } else { scaled }
  let whole = abs_v / 100
  let frac = abs_v % 100
  let sign = if neg { "-" } else { "" }
  let frac_str = if frac < 10 { "0\{frac}" } else { "\{frac}" }
  "\{sign}\{whole}.\{frac_str}"
}

///|
fn escape_xml(s : String) -> String {
  let sb = StringBuilder()
  for ch in s {
    match ch {
      '&' => sb.write_string("&amp;")
      '<' => sb.write_string("&lt;")
      '>' => sb.write_string("&gt;")
      '"' => sb.write_string("&quot;")
      _ => sb.write_char(ch)
    }
  }
  sb.to_string()
}

///|
/// Render a clinical ECG rhythm strip with standard millimeter paper grid
/// (minor 40 ms / 0.1 mV, major 200 ms / 0.5 mV) and overlaid R-peak markers.
pub fn render_ecg_strip_svg(
  samples : Array[Double],
  fs : Double,
  r_peaks : Array[Int32],
  start_sec~ : Double = 0.0,
  duration_sec~ : Double = 6.0,
  title~ : String = "ECG Rhythm Strip (25 mm/s, 10 mm/mV)",
  width~ : Int32 = 960,
  height~ : Int32 = 300,
) -> String {
  let sb = StringBuilder()
  let pad_l = 52.0
  let pad_r = 24.0
  let pad_t = 40.0
  let pad_b = 36.0
  let plot_w = width.to_double() - pad_l - pad_r
  let plot_h = height.to_double() - pad_t - pad_b

  let start_idx = if start_sec > 0.0 {
    @math.floor(start_sec * fs).to_int()
  } else {
    0
  }
  let end_idx_raw = @math.ceil((start_sec + duration_sec) * fs).to_int()
  let end_idx = if end_idx_raw < samples.length() {
    end_idx_raw
  } else {
    samples.length()
  }

  // Determine vertical mV range (minimum [-1.0, 1.5] mV for standard Lead II visibility)
  let mut y_min = -1.0
  let mut y_max = 1.5
  for i = start_idx; i < end_idx; i = i + 1 {
    let v = samples[i]
    if v - 0.15 < y_min {
      y_min = @math.floor((v - 0.15) * 2.0) / 2.0
    }
    if v + 0.15 > y_max {
      y_max = @math.ceil((v + 0.15) * 2.0) / 2.0
    }
  }
  let y_span = if y_max > y_min { y_max - y_min } else { 1.0 }
  let dur = if duration_sec > 0.0 { duration_sec } else { 1.0 }

  fn map_x(t_rel : Double) -> Double {
    pad_l + t_rel / dur * plot_w
  }

  fn map_y(mv : Double) -> Double {
    pad_t + (1.0 - (mv - y_min) / y_span) * plot_h
  }

  sb.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"\{width}\" height=\"\{height}\">\n",
  )
  sb.write_string(
    "  <rect width=\"100%\" height=\"100%\" fill=\"#fff9f9\" rx=\"8\"/>\n",
  )
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l)}\" y=\"24\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\">\{escape_xml(title)}</text>\n",
  )

  // Clinical pink ECG grid: minor 0.04s / 0.1mV, major 0.20s / 0.5mV
  sb.write_string("  <g stroke=\"#fbd5d5\" stroke-width=\"0.6\">\n")
  let mut t_grid = 0.0
  while t_grid <= dur + 1.0e-6 {
    let gx = fmt2(map_x(t_grid))
    sb.write_string(
      "    <line x1=\"\{gx}\" y1=\"\{fmt2(pad_t)}\" x2=\"\{gx}\" y2=\"\{fmt2(pad_t + plot_h)}\"/>\n",
    )
    t_grid += 0.04
  }
  let mut y_grid = y_min
  while y_grid <= y_max + 1.0e-6 {
    let gy = fmt2(map_y(y_grid))
    sb.write_string(
      "    <line x1=\"\{fmt2(pad_l)}\" y1=\"\{gy}\" x2=\"\{fmt2(pad_l + plot_w)}\" y2=\"\{gy}\"/>\n",
    )
    y_grid += 0.1
  }
  sb.write_string("  </g>\n")

  sb.write_string("  <g stroke=\"#f3a6a6\" stroke-width=\"1.1\">\n")
  t_grid = 0.0
  while t_grid <= dur + 1.0e-6 {
    let gx = fmt2(map_x(t_grid))
    sb.write_string(
      "    <line x1=\"\{gx}\" y1=\"\{fmt2(pad_t)}\" x2=\"\{gx}\" y2=\"\{fmt2(pad_t + plot_h)}\"/>\n",
    )
    t_grid += 0.20
  }
  y_grid = y_min
  while y_grid <= y_max + 1.0e-6 {
    let gy = fmt2(map_y(y_grid))
    sb.write_string(
      "    <line x1=\"\{fmt2(pad_l)}\" y1=\"\{gy}\" x2=\"\{fmt2(pad_l + plot_w)}\" y2=\"\{gy}\"/>\n",
    )
    y_grid += 0.5
  }
  sb.write_string("  </g>\n")

  // Axis labels
  sb.write_string(
    "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#4b5563\">\n",
  )
  let mut sec_tick = 0.0
  while sec_tick <= dur + 1.0e-6 {
    let gx = fmt2(map_x(sec_tick))
    sb.write_string(
      "    <text x=\"\{gx}\" y=\"\{fmt2(pad_t + plot_h + 16.0)}\" text-anchor=\"middle\">\{fmt2(start_sec + sec_tick)}s</text>\n",
    )
    sec_tick += 1.0
  }
  let mut mv_tick = y_min
  while mv_tick <= y_max + 1.0e-6 {
    let gy = fmt2(map_y(mv_tick) + 3.0)
    sb.write_string(
      "    <text x=\"\{fmt2(pad_l - 6.0)}\" y=\"\{gy}\" text-anchor=\"end\">\{fmt2(mv_tick)}</text>\n",
    )
    mv_tick += 0.5
  }
  sb.write_string("  </g>\n")

  // ECG waveform polyline
  if end_idx > start_idx {
    sb.write_string(
      "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" points=\"",
    )
    for i = start_idx; i < end_idx; i = i + 1 {
      let t_rel = i.to_double() / fs - start_sec
      if i > start_idx {
        sb.write_char(' ')
      }
      sb.write_string(fmt2(map_x(t_rel)))
      sb.write_char(',')
      sb.write_string(fmt2(map_y(samples[i])))
    }
    sb.write_string("\"/>\n")
  }

  // Detected R-peak markers
  sb.write_string(
    "  <g fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.2\">\n",
  )
  for r in r_peaks {
    if r >= start_idx && r < end_idx {
      let t_rel = r.to_double() / fs - start_sec
      let cx = fmt2(map_x(t_rel))
      let cy = fmt2(map_y(samples[r]))
      sb.write_string("    <circle cx=\"\{cx}\" cy=\"\{cy}\" r=\"4\"/>\n")
    }
  }
  sb.write_string("  </g>\n")
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
/// Render a Poincaré plot (`RR_n` vs `RR_{n+1}`) with identity line and rotated
/// 45° SD1/SD2 confidence ellipse.
pub fn render_poincare_svg(
  nn_ms : Array[Double],
  nonlinear : @hrv.NonlinearMetrics,
  title~ : String = "Poincare Plot (NN_n vs NN_{n+1})",
  size~ : Int32 = 460,
) -> String {
  let sb = StringBuilder()
  let pad = 56.0
  let plot = size.to_double() - 2.0 * pad

  let mut mean = 0.0
  let mut lo = 1.0e300
  let mut hi = -1.0e300
  for x in nn_ms {
    mean += x
    if x < lo {
      lo = x
    }
    if x > hi {
      hi = x
    }
  }
  if !nn_ms.is_empty() {
    mean /= nn_ms.length().to_double()
  } else {
    lo = 600.0
    hi = 1000.0
    mean = 800.0
  }
  let margin = if (hi - lo) * 0.15 > 40.0 { (hi - lo) * 0.15 } else { 40.0 }
  let axis_min = @math.floor((lo - margin) / 50.0) * 50.0
  let axis_max = @math.ceil((hi + margin) / 50.0) * 50.0
  let span = if axis_max > axis_min { axis_max - axis_min } else { 100.0 }

  fn mx(v : Double) -> Double {
    pad + (v - axis_min) / span * plot
  }

  fn my(v : Double) -> Double {
    pad + (1.0 - (v - axis_min) / span) * plot
  }

  sb.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{size} \{size}\" width=\"\{size}\" height=\"\{size}\">\n",
  )
  sb.write_string(
    "  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/>\n",
  )
  sb.write_string(
    "  <text x=\"\{fmt2(pad)}\" y=\"28\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#111827\">\{escape_xml(title)}</text>\n",
  )
  sb.write_string(
    "  <rect x=\"\{fmt2(pad)}\" y=\"\{fmt2(pad)}\" width=\"\{fmt2(plot)}\" height=\"\{fmt2(plot)}\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n",
  )

  // Identity line y = x
  sb.write_string(
    "  <line x1=\"\{fmt2(mx(axis_min))}\" y1=\"\{fmt2(my(axis_min))}\" x2=\"\{fmt2(mx(axis_max))}\" y2=\"\{fmt2(my(axis_max))}\" stroke=\"#94a3b8\" stroke-dasharray=\"5,4\"/>\n",
  )

  // Scatter points
  sb.write_string("  <g fill=\"#2563eb\" fill-opacity=\"0.55\">\n")
  for i = 0; i < nn_ms.length() - 1; i = i + 1 {
    let cx = fmt2(mx(nn_ms[i]))
    let cy = fmt2(my(nn_ms[i + 1]))
    sb.write_string("    <circle cx=\"\{cx}\" cy=\"\{cy}\" r=\"2.6\"/>\n")
  }
  sb.write_string("  </g>\n")

  // Rotated SD1 / SD2 ellipse centered at (mean, mean)
  let cx = mx(mean)
  let cy = my(mean)
  let rx = nonlinear.sd2_ms / span * plot
  let ry = nonlinear.sd1_ms / span * plot
  sb.write_string(
    "  <ellipse cx=\"\{fmt2(cx)}\" cy=\"\{fmt2(cy)}\" rx=\"\{fmt2(rx)}\" ry=\"\{fmt2(ry)}\" transform=\"rotate(-45 \{fmt2(cx)} \{fmt2(cy)})\" fill=\"#0ea5e9\" fill-opacity=\"0.14\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n",
  )

  // Summary badge
  let badge = "SD1=\{fmt2(nonlinear.sd1_ms)}ms  SD2=\{fmt2(nonlinear.sd2_ms)}ms  Ratio=\{fmt2(nonlinear.sd1_sd2_ratio)}"
  sb.write_string(
    "  <text x=\"\{fmt2(pad + 8.0)}\" y=\"\{fmt2(pad + 18.0)}\" font-family=\"monospace\" font-size=\"11\" fill=\"#0f172a\">\{badge}</text>\n",
  )
  sb.write_string(
    "  <text x=\"\{fmt2(pad + plot * 0.5)}\" y=\"\{fmt2(size.to_double() - 14.0)}\" text-anchor=\"middle\" font-family=\"system-ui,sans-serif\" font-size=\"11\" fill=\"#475569\">NN_n (ms)</text>\n",
  )
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
/// Render a color-coded HRV Power Spectral Density plot with shaded VLF (amber),
/// LF (indigo), and HF (teal) physiological bands.
pub fn render_psd_svg(
  freq : @hrv.FrequencyDomainMetrics,
  title~ : String = "HRV Power Spectral Density",
  width~ : Int32 = 760,
  height~ : Int32 = 340,
) -> String {
  let sb = StringBuilder()
  let pad_l = 60.0
  let pad_r = 24.0
  let pad_t = 44.0
  let pad_b = 44.0
  let plot_w = width.to_double() - pad_l - pad_r
  let plot_h = height.to_double() - pad_t - pad_b
  let f_max = 0.45

  let freqs = freq.psd.freqs_hz
  let psd = freq.psd.psd
  let mut p_max = 1.0
  for i = 0; i < freqs.length(); i = i + 1 {
    if freqs[i] <= f_max && psd[i] > p_max {
      p_max = psd[i]
    }
  }
  p_max *= 1.12

  fn mx(f : Double) -> Double {
    pad_l + f / f_max * plot_w
  }

  fn my(p : Double) -> Double {
    pad_t + (1.0 - p / p_max) * plot_h
  }

  fn write_band_polygon(
    sb : StringBuilder,
    f_lo : Double,
    f_hi : Double,
    fill : String,
  ) -> Unit {
    let pts = StringBuilder()
    let mut started = false
    let mut first_x = 0.0
    let mut last_x = 0.0
    for i = 0; i < freqs.length(); i = i + 1 {
      let f = freqs[i]
      if f >= f_lo && f <= f_hi {
        let x = mx(f)
        let y = my(psd[i])
        if !started {
          first_x = x
          started = true
        }
        last_x = x
        pts.write_string("\{fmt2(x)},\{fmt2(y)} ")
      }
    }
    if started {
      let base_y = fmt2(pad_t + plot_h)
      sb.write_string(
        "  <polygon fill=\"\{fill}\" fill-opacity=\"0.35\" points=\"\{fmt2(first_x)},\{base_y} \{pts.to_string()}\{fmt2(last_x)},\{base_y}\"/>\n",
      )
    }
  }

  sb.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"\{width}\" height=\"\{height}\">\n",
  )
  sb.write_string(
    "  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/>\n",
  )
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l)}\" y=\"26\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#111827\">\{escape_xml(title)} (\{escape_xml(freq.method_name)})</text>\n",
  )
  sb.write_string(
    "  <rect x=\"\{fmt2(pad_l)}\" y=\"\{fmt2(pad_t)}\" width=\"\{fmt2(plot_w)}\" height=\"\{fmt2(plot_h)}\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n",
  )

  write_band_polygon(sb, 0.0033, 0.04, "#f59e0b")
  write_band_polygon(sb, 0.04, 0.15, "#6366f1")
  write_band_polygon(sb, 0.15, 0.40, "#14b8a6")

  // Outline PSD curve
  sb.write_string(
    "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\" points=\"",
  )
  let mut first = true
  for i = 0; i < freqs.length(); i = i + 1 {
    if freqs[i] <= f_max {
      if !first {
        sb.write_char(' ')
      }
      first = false
      sb.write_string("\{fmt2(mx(freqs[i]))},\{fmt2(my(psd[i]))}")
    }
  }
  sb.write_string("\"/>\n")

  // Frequency axis ticks
  let ticks = [0.0, 0.04, 0.15, 0.25, 0.40]
  sb.write_string(
    "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#475569\">\n",
  )
  for f in ticks {
    let gx = fmt2(mx(f))
    sb.write_string(
      "    <text x=\"\{gx}\" y=\"\{fmt2(pad_t + plot_h + 16.0)}\" text-anchor=\"middle\">\{fmt2(f)}Hz</text>\n",
    )
  }
  sb.write_string("  </g>\n")

  let legend = "VLF=\{fmt2(freq.vlf_ms2)}  LF=\{fmt2(freq.lf_ms2)}  HF=\{fmt2(freq.hf_ms2)} ms2  LF/HF=\{fmt2(freq.lf_hf_ratio)}"
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l + plot_w - 8.0)}\" y=\"\{fmt2(pad_t + 18.0)}\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"11\" fill=\"#0f172a\">\{legend}</text>\n",
  )
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
/// Render an RR/NN interval tachogram over cumulative time (seconds) with a shaded
/// Mean ± 1 SD physiological band and optional highlighted rejected ectopic beat indices.
pub fn render_tachogram_svg(
  nn_ms : Array[Double],
  rejected_indices~ : Array[Int32] = [],
  title~ : String = "RR / NN Interval Tachogram",
  width~ : Int32 = 760,
  height~ : Int32 = 280,
) -> String {
  let sb = StringBuilder()
  let pad_l = 58.0
  let pad_r = 24.0
  let pad_t = 40.0
  let pad_b = 40.0
  let plot_w = width.to_double() - pad_l - pad_r
  let plot_h = height.to_double() - pad_t - pad_b

  let n = nn_ms.length()
  let times = @dsp.rr_timestamps_sec(nn_ms)
  let t_max = if n > 0 && times[n - 1] > 0.0 { times[n - 1] } else { 1.0 }

  let mut mean = 0.0
  let mut lo = 1.0e300
  let mut hi = -1.0e300
  for x in nn_ms {
    mean += x
    if x < lo {
      lo = x
    }
    if x > hi {
      hi = x
    }
  }
  if n > 0 {
    mean /= n.to_double()
  } else {
    mean = 800.0
    lo = 600.0
    hi = 1000.0
  }
  let mut ss = 0.0
  for x in nn_ms {
    let d = x - mean
    ss += d * d
  }
  let sd = if n > 1 { (ss / (n - 1).to_double()).sqrt() } else { 0.0 }
  let margin = if (hi - lo) * 0.15 > 35.0 { (hi - lo) * 0.15 } else { 35.0 }
  let y_min = @math.floor((lo - margin) / 50.0) * 50.0
  let y_max = @math.ceil((hi + margin) / 50.0) * 50.0
  let y_span = if y_max > y_min { y_max - y_min } else { 100.0 }

  fn mx(t : Double) -> Double {
    pad_l + t / t_max * plot_w
  }

  fn my(v : Double) -> Double {
    pad_t + (1.0 - (v - y_min) / y_span) * plot_h
  }

  sb.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"\{width}\" height=\"\{height}\">\n",
  )
  sb.write_string(
    "  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/>\n",
  )
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l)}\" y=\"25\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#111827\">\{escape_xml(title)}</text>\n",
  )
  sb.write_string(
    "  <rect x=\"\{fmt2(pad_l)}\" y=\"\{fmt2(pad_t)}\" width=\"\{fmt2(plot_w)}\" height=\"\{fmt2(plot_h)}\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n",
  )

  // Shaded Mean +/- 1 SD band
  if sd > 0.0 {
    let y_hi_band = my(mean + sd)
    let y_lo_band = my(mean - sd)
    sb.write_string(
      "  <rect x=\"\{fmt2(pad_l)}\" y=\"\{fmt2(y_hi_band)}\" width=\"\{fmt2(plot_w)}\" height=\"\{fmt2((y_lo_band - y_hi_band).abs())}\" fill=\"#0ea5e9\" fill-opacity=\"0.12\"/>\n",
    )
  }
  let y_mean = fmt2(my(mean))
  sb.write_string(
    "  <line x1=\"\{fmt2(pad_l)}\" y1=\"\{y_mean}\" x2=\"\{fmt2(pad_l + plot_w)}\" y2=\"\{y_mean}\" stroke=\"#0284c7\" stroke-dasharray=\"5,4\" stroke-width=\"1.2\"/>\n",
  )

  // NN tachogram polyline
  if n > 0 {
    sb.write_string(
      "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" points=\"",
    )
    for i = 0; i < n; i = i + 1 {
      if i > 0 {
        sb.write_char(' ')
      }
      sb.write_string("\{fmt2(mx(times[i]))},\{fmt2(my(nn_ms[i]))}")
    }
    sb.write_string("\"/>\n")
  }

  // Highlight rejected ectopic beat positions if any
  if !rejected_indices.is_empty() {
    sb.write_string(
      "  <g fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1\">\n",
    )
    for idx in rejected_indices {
      if idx >= 0 && idx < n {
        sb.write_string(
          "    <circle cx=\"\{fmt2(mx(times[idx]))}\" cy=\"\{fmt2(my(nn_ms[idx]))}\" r=\"3.5\"/>\n",
        )
      }
    }
    sb.write_string("  </g>\n")
  }

  // Y-axis ticks & summary
  sb.write_string(
    "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#475569\">\n",
  )
  sb.write_string(
    "    <text x=\"\{fmt2(pad_l - 6.0)}\" y=\"\{fmt2(pad_t + 4.0)}\" text-anchor=\"end\">\{fmt2(y_max)}</text>\n",
  )
  sb.write_string(
    "    <text x=\"\{fmt2(pad_l - 6.0)}\" y=\"\{fmt2(my(mean) + 3.0)}\" text-anchor=\"end\">\{fmt2(mean)}</text>\n",
  )
  sb.write_string(
    "    <text x=\"\{fmt2(pad_l - 6.0)}\" y=\"\{fmt2(pad_t + plot_h)}\" text-anchor=\"end\">\{fmt2(y_min)}</text>\n",
  )
  sb.write_string(
    "    <text x=\"\{fmt2(pad_l + plot_w * 0.5)}\" y=\"\{fmt2(height.to_double() - 12.0)}\" text-anchor=\"middle\">Time (0 – \{fmt2(t_max)} s)</text>\n",
  )
  sb.write_string("  </g>\n")
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l + plot_w - 8.0)}\" y=\"\{fmt2(pad_t + 16.0)}\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"11\" fill=\"#0f172a\">Mean=\{fmt2(mean)}ms  SDNN=\{fmt2(sd)}ms  Beats=\{n}</text>\n",
  )
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
/// Render a beat-averaged clinical P-QRS-T morphology template SVG (`-250 ms` to `+450 ms`)
/// with millimeter paper grid and annotated PR / QRS / QT / QTc intervals.
pub fn render_beat_template_svg(
  morph : @dsp.MorphologySummary,
  title~ : String = "Beat-Averaged ECG Morphology Template",
  width~ : Int32 = 560,
  height~ : Int32 = 300,
) -> String {
  let sb = StringBuilder()
  let pad_l = 52.0
  let pad_r = 24.0
  let pad_t = 42.0
  let pad_b = 44.0
  let plot_w = width.to_double() - pad_l - pad_r
  let plot_h = height.to_double() - pad_t - pad_b

  let tmpl = morph.average_beat
  let m = tmpl.length()
  let pre = morph.template_pre_ms
  let post = morph.template_post_ms
  let total_ms = if pre + post > 0.0 { pre + post } else { 700.0 }

  let mut y_min = -0.6
  let mut y_max = 1.4
  for v in tmpl {
    if v - 0.12 < y_min {
      y_min = @math.floor((v - 0.12) * 5.0) / 5.0
    }
    if v + 0.15 > y_max {
      y_max = @math.ceil((v + 0.15) * 5.0) / 5.0
    }
  }
  let y_span = if y_max > y_min { y_max - y_min } else { 1.0 }

  fn mx(t_ms : Double) -> Double {
    pad_l + (t_ms + pre) / total_ms * plot_w
  }

  fn my(mv : Double) -> Double {
    pad_t + (1.0 - (mv - y_min) / y_span) * plot_h
  }

  sb.write_string(
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \{width} \{height}\" width=\"\{width}\" height=\"\{height}\">\n",
  )
  sb.write_string(
    "  <rect width=\"100%\" height=\"100%\" fill=\"#fff9f9\" rx=\"8\"/>\n",
  )
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l)}\" y=\"25\" font-family=\"system-ui,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\">\{escape_xml(title)} (n=\{morph.beat_count})</text>\n",
  )

  // Grid lines every 40 ms / 0.2 mV
  sb.write_string("  <g stroke=\"#fbd5d5\" stroke-width=\"0.7\">\n")
  let mut tg = -@math.floor(pre / 40.0) * 40.0
  while tg <= post + 1.0e-6 {
    let gx = fmt2(mx(tg))
    sb.write_string(
      "    <line x1=\"\{gx}\" y1=\"\{fmt2(pad_t)}\" x2=\"\{gx}\" y2=\"\{fmt2(pad_t + plot_h)}\"/>\n",
    )
    tg += 40.0
  }
  let mut yg = y_min
  while yg <= y_max + 1.0e-6 {
    let gy = fmt2(my(yg))
    sb.write_string(
      "    <line x1=\"\{fmt2(pad_l)}\" y1=\"\{gy}\" x2=\"\{fmt2(pad_l + plot_w)}\" y2=\"\{gy}\"/>\n",
    )
    yg += 0.2
  }
  sb.write_string("  </g>\n")

  // Vertical R-peak reference line at t = 0 ms
  let x0 = fmt2(mx(0.0))
  sb.write_string(
    "  <line x1=\"\{x0}\" y1=\"\{fmt2(pad_t)}\" x2=\"\{x0}\" y2=\"\{fmt2(pad_t + plot_h)}\" stroke=\"#ef4444\" stroke-dasharray=\"4,3\" stroke-width=\"1.1\"/>\n",
  )

  // Averaged P-QRS-T waveform
  if m > 1 {
    sb.write_string(
      "  <polyline fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\" points=\"",
    )
    for i = 0; i < m; i = i + 1 {
      let t_ms = -pre + i.to_double() / (m - 1).to_double() * total_ms
      if i > 0 {
        sb.write_char(' ')
      }
      sb.write_string("\{fmt2(mx(t_ms))},\{fmt2(my(tmpl[i]))}")
    }
    sb.write_string("\"/>\n")
  }

  // Axis labels and clinical interval badge
  sb.write_string(
    "  <g font-family=\"monospace\" font-size=\"10\" fill=\"#4b5563\">\n",
  )
  for tick in [-200.0, -100.0, 0.0, 100.0, 200.0, 300.0, 400.0] {
    if tick >= -pre && tick <= post {
      sb.write_string(
        "    <text x=\"\{fmt2(mx(tick))}\" y=\"\{fmt2(pad_t + plot_h + 15.0)}\" text-anchor=\"middle\">\{tick.to_int()}ms</text>\n",
      )
    }
  }
  sb.write_string("  </g>\n")
  let badge = "PR=\{fmt2(morph.median_pr_ms)}ms  QRS=\{fmt2(morph.median_qrs_ms)}ms  QT=\{fmt2(morph.median_qt_ms)}ms  QTcB=\{fmt2(morph.qtc_bazett_ms)}ms"
  sb.write_string(
    "  <text x=\"\{fmt2(pad_l + plot_w - 6.0)}\" y=\"\{fmt2(height.to_double() - 10.0)}\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"10.5\" fill=\"#0f172a\">\{badge}</text>\n",
  )
  sb.write_string("</svg>\n")
  sb.to_string()
}
