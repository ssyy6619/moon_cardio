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
