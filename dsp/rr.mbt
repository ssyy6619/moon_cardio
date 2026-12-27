///|
/// Result of physiological RR-interval cleaning (ectopic & artifact rejection).
#derive(Eq, Debug)
pub(all) struct CleanedRr {
  nn_ms : Array[Double]
  rejected_indices : Array[Int32]
  artifact_ratio : Double
}

///|
/// Uniformly resampled time-series signal produced by linear or cubic spline interpolation.
#derive(Eq, Debug)
pub(all) struct UniformSeries {
  sampling_freq : Double
  times_sec : Array[Double]
  values : Array[Double]
}

///|
/// Convert sorted R-peak sample indices to consecutive RR intervals in milliseconds.
pub fn r_peaks_to_rr_ms(
  r_peaks : Array[Int32],
  fs : Double,
) -> Array[Double] raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  if r_peaks.length() < 2 {
    return []
  }
  let out : Array[Double] = Array(capacity=r_peaks.length() - 1)
  for i = 1; i < r_peaks.length(); i = i + 1 {
    let dt = (r_peaks[i] - r_peaks[i - 1]).to_double() * 1000.0 / fs
    if dt > 0.0 {
      out.push(dt)
    }
  }
  out
}

///|
/// Compute cumulative beat timestamps in seconds for an RR-interval sequence (in ms).
/// The k-th interval is placed at the cumulative time `sum_{j=0..k} rr_ms[j] / 1000`.
pub fn rr_timestamps_sec(rr_ms : Array[Double]) -> Array[Double] {
  let n = rr_ms.length()
  let ts : Array[Double] = Array(capacity=n)
  let mut acc = 0.0
  for i = 0; i < n; i = i + 1 {
    acc += rr_ms[i] / 1000.0
    ts.push(acc)
  }
  ts
}

///|
fn split_csv_tokens(line : StringView) -> Array[String] {
  let out : Array[String] = []
  let tok = StringBuilder()
  let flush = fn() {
    if !tok.is_empty() {
      out.push(tok.to_string())
      tok.reset()
    }
  }
  for ch in line {
    if ch == ',' || ch == ';' || ch == ' ' || ch == '\t' || ch == '\r' {
      flush()
    } else {
      tok.write_char(ch)
    }
  }
  flush()
  out
}

///|
fn parse_opt_double(s : String) -> Double? {
  Some(@string.parse_double(s[:])) catch {
    _ => None
  }
}

///|
fn is_rr_header_name(name : String) -> Bool {
  let lower = name.to_lower()
  lower.contains("rr") || lower.contains("nn") || lower.contains("ibi")
}

///|
/// Parse wearable / Kubios RR-interval CSV or plain-text exports into milliseconds.
/// Supports comma, semicolon, tab, space, and newline delimiters, ignores `#` comment lines
/// and non-numeric header tokens, detects multi-column tabular CSVs (e.g. `timestamp_s,rr_ms`
/// or headerless monotonically increasing `(timestamp, rr)` pairs), and automatically converts
/// seconds to milliseconds when the median value lies in `(0.1, 10.0)` (disable via
/// `auto_convert_sec=false`).
pub fn parse_rr_csv(
  text : String,
  auto_convert_sec~ : Bool = true,
) -> Array[Double] {
  let rows : Array[Array[String]] = []
  for raw_line in text[:].split("\n") {
    let line = raw_line.trim()
    if line.is_empty() || line.has_prefix("#") {
      continue
    }
    let toks = split_csv_tokens(line)
    if !toks.is_empty() {
      rows.push(toks)
    }
  }
  if rows.is_empty() {
    return []
  }

  // Detect optional multi-column header naming an RR / NN / IBI column
  let mut header_col : Int32? = None
  let mut header_ncols = 0
  let mut start_row = 0
  let first = rows[0]
  let mut first_has_number = false
  for s in first {
    if parse_opt_double(s) is Some(_) {
      first_has_number = true
      break
    }
  }
  if !first_has_number {
    start_row = 1
    if first.length() >= 2 {
      for c = 0; c < first.length(); c = c + 1 {
        if is_rr_header_name(first[c]) {
          header_col = Some(c)
          header_ncols = first.length()
          break
        }
      }
    }
  }

  let data_rows : Array[Array[Double]] = []
  let mut all_match_header_ncols = header_col is Some(_)
  for r = start_row; r < rows.length(); r = r + 1 {
    let toks = rows[r]
    if header_col is Some(_) && toks.length() < header_ncols {
      all_match_header_ncols = false
    }
    let nums : Array[Double] = []
    for s in toks {
      match parse_opt_double(s) {
        Some(v) => if !v.is_nan() { nums.push(v) }
        None => ()
      }
    }
    if !nums.is_empty() {
      data_rows.push(nums)
    }
  }

  let raw_vals : Array[Double] = []
  match (header_col, all_match_header_ncols) {
    (Some(col), true) if !data_rows.is_empty() =>
      for r = start_row; r < rows.length(); r = r + 1 {
        let toks = rows[r]
        if col < toks.length() {
          match parse_opt_double(toks[col]) {
            Some(v) => if v > 0.0 && !v.is_nan() { raw_vals.push(v) }
            None => ()
          }
        }
      }
    _ => {
      // Detect headerless 2-column `(monotonic_timestamp_or_index, rr)` tables
      let mut is_two_col_table = data_rows.length() >= 3
      if is_two_col_table {
        for r = 0; r < data_rows.length(); r = r + 1 {
          if data_rows[r].length() != 2 {
            is_two_col_table = false
            break
          }
          if r > 0 && data_rows[r][0] <= data_rows[r - 1][0] {
            is_two_col_table = false
            break
          }
        }
      }
      if is_two_col_table {
        for row in data_rows {
          let v = row[1]
          if v > 0.0 {
            raw_vals.push(v)
          }
        }
      } else {
        for row in data_rows {
          for v in row {
            if v > 0.0 {
              raw_vals.push(v)
            }
          }
        }
      }
    }
  }

  if raw_vals.is_empty() || !auto_convert_sec {
    return raw_vals
  }
  let med = median_of_window(raw_vals)
  if med > 0.1 && med < 10.0 {
    Array::makei(raw_vals.length(), fn(i) { raw_vals[i] * 1000.0 })
  } else {
    raw_vals
  }
}

///|
fn median_of_window(xs : Array[Double]) -> Double {
  let copy = xs.copy()
  copy.sort()
  let n = copy.length()
  if n == 0 {
    0.0
  } else if (n & 1) == 1 {
    copy[n / 2]
  } else {
    0.5 * (copy[n / 2 - 1] + copy[n / 2])
  }
}

///|
/// Clean raw RR intervals (in ms) using physiological bounds (`[min_rr_ms, max_rr_ms]`)
/// and the Malik / local-median ectopic beat rejection rule (`|rr - local_med| / local_med > max_rel_change`).
/// When `interpolate` is true, rejected beats are linearly interpolated from neighboring valid NN intervals;
/// otherwise they are removed.
pub fn clean_rr_intervals(
  rr_ms : Array[Double],
  min_rr_ms~ : Double = 300.0,
  max_rr_ms~ : Double = 2000.0,
  max_rel_change~ : Double = 0.20,
  interpolate~ : Bool = true,
) -> CleanedRr {
  let n = rr_ms.length()
  if n == 0 {
    return { nn_ms: [], rejected_indices: [], artifact_ratio: 0.0, }
  }

  // Stage 1: physiological range check
  let valid : Array[Bool] = Array::make(n, true)
  for i = 0; i < n; i = i + 1 {
    let v = rr_ms[i]
    if v < min_rr_ms || v > max_rr_ms || v.is_nan() {
      valid[i] = false
    }
  }

  // Stage 2: local median Malik rule (window of up to 7 surrounding physiologically valid beats)
  for i = 0; i < n; i = i + 1 {
    if !valid[i] {
      continue
    }
    let win : Array[Double] = []
    let lo = if i - 3 > 0 { i - 3 } else { 0 }
    let hi = if i + 3 < n - 1 { i + 3 } else { n - 1 }
    for j = lo; j <= hi; j = j + 1 {
      if j != i && valid[j] {
        win.push(rr_ms[j])
      }
    }
    if win.length() >= 2 {
      let med = median_of_window(win)
      if med > 0.0 && (rr_ms[i] - med).abs() / med > max_rel_change {
        valid[i] = false
      }
    }
  }

  let rejected : Array[Int32] = []
  for i = 0; i < n; i = i + 1 {
    if !valid[i] {
      rejected.push(i)
    }
  }

  let nn_ms : Array[Double] = if !interpolate {
    let kept : Array[Double] = []
    for i = 0; i < n; i = i + 1 {
      if valid[i] {
        kept.push(rr_ms[i])
      }
    }
    kept
  } else {
    let repaired = rr_ms.copy()
    for i = 0; i < n; i = i + 1 {
      if valid[i] {
        continue
      }
      // Find nearest valid neighbor on left and right
      let mut left = i - 1
      while left >= 0 && !valid[left] {
        left -= 1
      }
      let mut right = i + 1
      while right < n && !valid[right] {
        right += 1
      }
      if left >= 0 && right < n {
        let frac = (i - left).to_double() / (right - left).to_double()
        repaired[i] = rr_ms[left] + frac * (rr_ms[right] - rr_ms[left])
      } else if left >= 0 {
        repaired[i] = rr_ms[left]
      } else if right < n {
        repaired[i] = rr_ms[right]
      }
    }
    repaired
  }

  let artifact_ratio = rejected.length().to_double() / n.to_double()
  { nn_ms, rejected_indices: rejected, artifact_ratio, }
}

///|
/// Resample an unevenly spaced series `(times_sec, values)` onto a uniform grid at `target_fs` Hz
/// using natural cubic spline interpolation (solved in O(n) via the Thomas tridiagonal algorithm).
pub fn resample_cubic_spline(
  times_sec : Array[Double],
  values : Array[Double],
  target_fs~ : Double = 4.0,
) -> UniformSeries raise DspError {
  let n = times_sec.length()
  if n != values.length() {
    raise InvalidParameter("times_sec and values must have equal length")
  }
  if target_fs <= 0.0 {
    raise InvalidParameter("target_fs must be positive: \{target_fs}")
  }
  if n < 2 {
    raise InvalidParameter("at least 2 points required for interpolation")
  }
  for i = 1; i < n; i = i + 1 {
    if times_sec[i] <= times_sec[i - 1] {
      raise InvalidParameter("times_sec must be strictly increasing")
    }
  }

  let t0 = times_sec[0]
  let t_end = times_sec[n - 1]
  let dt = 1.0 / target_fs
  let m = @math.floor((t_end - t0) * target_fs).to_int() + 1

  // Fall back cleanly to linear interpolation if fewer than 3 knots
  if n == 2 {
    let out_t : Array[Double] = Array(capacity=m)
    let out_v : Array[Double] = Array(capacity=m)
    let slope = (values[1] - values[0]) / (times_sec[1] - times_sec[0])
    for k = 0; k < m; k = k + 1 {
      let tk = t0 + k.to_double() * dt
      out_t.push(tk)
      out_v.push(values[0] + slope * (tk - t0))
    }
    return { sampling_freq: target_fs, times_sec: out_t, values: out_v, }
  }

  // Natural cubic spline: solve tridiagonal system for second derivatives c[0..n-1]
  let h : Array[Double] = Array::makei(n - 1, fn(i) {
    times_sec[i + 1] - times_sec[i]
  })
  let alpha : Array[Double] = Array::make(n, 0.0)
  for i = 1; i < n - 1; i = i + 1 {
    alpha[i] = 3.0 / h[i] * (values[i + 1] - values[i]) -
      3.0 / h[i - 1] * (values[i] - values[i - 1])
  }

  let l : Array[Double] = Array::make(n, 1.0)
  let mu : Array[Double] = Array::make(n, 0.0)
  let z : Array[Double] = Array::make(n, 0.0)
  for i = 1; i < n - 1; i = i + 1 {
    l[i] = 2.0 * (times_sec[i + 1] - times_sec[i - 1]) - h[i - 1] * mu[i - 1]
    mu[i] = h[i] / l[i]
    z[i] = (alpha[i] - h[i - 1] * z[i - 1]) / l[i]
  }

  let c : Array[Double] = Array::make(n, 0.0)
  let b : Array[Double] = Array::make(n - 1, 0.0)
  let d : Array[Double] = Array::make(n - 1, 0.0)
  for j = n - 2; j >= 0; j = j - 1 {
    c[j] = z[j] - mu[j] * c[j + 1]
    b[j] = (values[j + 1] - values[j]) / h[j] -
      h[j] * (c[j + 1] + 2.0 * c[j]) / 3.0
    d[j] = (c[j + 1] - c[j]) / (3.0 * h[j])
  }

  let out_t : Array[Double] = Array(capacity=m)
  let out_v : Array[Double] = Array(capacity=m)
  let mut seg = 0
  for k = 0; k < m; k = k + 1 {
    let tk = t0 + k.to_double() * dt
    while seg < n - 2 && tk > times_sec[seg + 1] {
      seg += 1
    }
    let dx = tk - times_sec[seg]
    let y = values[seg] + dx * (b[seg] + dx * (c[seg] + dx * d[seg]))
    out_t.push(tk)
    out_v.push(y)
  }

  { sampling_freq: target_fs, times_sec: out_t, values: out_v, }
}
