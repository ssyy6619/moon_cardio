///|
/// Morphological P-Q-R-S-T fiducial indices and clinical intervals (ms) for a single heartbeat.
#derive(Eq, Debug)
pub(all) struct BeatFiducials {
  p_onset : Int32
  p_peak : Int32
  q_onset : Int32
  q_peak : Int32
  r_peak : Int32
  s_peak : Int32
  s_offset : Int32
  t_peak : Int32
  t_offset : Int32
  pr_ms : Double
  qrs_ms : Double
  qt_ms : Double
  r_amplitude_mv : Double
}

///|
/// Recording-level ECG interval measurements (robust medians across delineated beats),
/// rate-corrected QTc (Bazett & Fridericia), and beat-averaged ECG morphology template.
#derive(Eq, Debug)
pub(all) struct MorphologySummary {
  beat_count : Int32
  median_pr_ms : Double
  median_qrs_ms : Double
  median_qt_ms : Double
  qtc_bazett_ms : Double
  qtc_fridericia_ms : Double
  median_r_amplitude_mv : Double
  template_pre_ms : Double
  template_post_ms : Double
  average_beat : Array[Double]
  beats : Array[BeatFiducials]
}

///|
fn clamp_idx(idx : Int32, n : Int32) -> Int32 {
  if idx < 0 {
    0
  } else if idx >= n {
    n - 1
  } else {
    idx
  }
}

///|
fn median_doubles(xs : Array[Double]) -> Double {
  let n = xs.length()
  if n == 0 {
    return 0.0
  }
  let s = xs.copy()
  s.sort()
  if (n & 1) == 1 {
    s[n / 2]
  } else {
    0.5 * (s[n / 2 - 1] + s[n / 2])
  }
}

///|
/// Delineate a single beat around `r_peak` on a baseline-cleaned ECG signal.
fn delineate_single_beat(
  ecg : Array[Double],
  r : Int32,
  fs : Double,
  rr_next_samples : Int32,
) -> BeatFiducials {
  let n = ecg.length()
  let ms = fn(t_ms : Double) -> Int32 {
    @math.round(t_ms * fs / 1000.0).to_int()
  }

  // 1. Local isoelectric baseline from the PQ segment [r - 95 ms, r - 55 ms]
  let iso_lo = clamp_idx(r - ms(95.0), n)
  let iso_hi = clamp_idx(r - ms(55.0), n)
  let iso_win : Array[Double] = []
  for i = iso_lo; i <= iso_hi; i = i + 1 {
    iso_win.push(ecg[i])
  }
  let iso = if !iso_win.is_empty() { median_doubles(iso_win) } else { 0.0 }
  let r_amp = ecg[r] - iso
  let r_sign = if r_amp >= 0.0 { 1.0 } else { -1.0 }

  // Helper returning polarity-aligned amplitude relative to isoelectric line
  let val = fn(idx : Int32) -> Double { (ecg[idx] - iso) * r_sign }

  // Compute peak QRS slope magnitude in [r - 45 ms, r + 45 ms] for slope-based onset/J-point detection
  let qrs_sl_lo = clamp_idx(r - ms(45.0), n)
  let qrs_sl_hi = clamp_idx(r + ms(45.0), n)
  let mut max_qrs_slope = 1.0e-6
  for idx = qrs_sl_lo + 1; idx <= qrs_sl_hi; idx = idx + 1 {
    let sl = (val(idx) - val(idx - 1)).abs()
    if sl > max_qrs_slope {
      max_qrs_slope = sl
    }
  }
  let flat_slope = 0.04 * max_qrs_slope

  // 2. Q-peak: minimum in [r - 55 ms, r - 8 ms]
  let q_lo = clamp_idx(r - ms(55.0), n)
  let q_hi = clamp_idx(r - ms(8.0), n)
  let mut q_peak = q_hi
  let mut q_min = val(q_hi)
  for i = q_lo; i <= q_hi; i = i + 1 {
    let v = val(i)
    if v < q_min {
      q_min = v
      q_peak = i
    }
  }

  // Q-onset: walk backwards from q_peak up to 35 ms until baseline return or slope flattening
  let q_on_lim = clamp_idx(q_peak - ms(35.0), n)
  let q_thresh = 0.10 * q_min.abs() + 0.01
  let mut q_onset = q_on_lim
  let mut i = q_peak - 1
  while i >= q_on_lim {
    let sl = if i > 0 { (val(i) - val(i - 1)).abs() } else { 0.0 }
    if val(i).abs() <= q_thresh ||
      (q_min < 0.0 && val(i) >= 0.0) ||
      sl <= flat_slope {
      q_onset = i
      break
    }
    i -= 1
  }

  // 3. S-peak: first local minimum after R in [r + 8 ms, r + 65 ms], falling back to global min
  let s_lo = clamp_idx(r + ms(8.0), n)
  let s_hi = clamp_idx(r + ms(65.0), n)
  let mut s_peak = s_lo
  let mut s_min = val(s_lo)
  for idx = s_lo; idx <= s_hi; idx = idx + 1 {
    let v = val(idx)
    if v < s_min {
      s_min = v
      s_peak = idx
    }
  }

  // S-offset (J-point): walk forwards from r + 15 ms (or s_peak if earlier prominent S)
  // until baseline crossing OR steep QRS slope flattens into the ST segment (robust to ST depression/elevation)
  let s_off_lim = clamp_idx(r + ms(85.0), n)
  let s_thresh = 0.10 * s_min.abs() + 0.01
  let mut s_offset = if s_peak + ms(25.0) < s_off_lim {
    clamp_idx(s_peak + ms(25.0), n)
  } else {
    s_off_lim
  }
  let j_start = if s_peak < r + ms(45.0) {
    s_peak + 1
  } else {
    clamp_idx(r + ms(20.0), n)
  }
  let mut flat_run = 0
  for idx = j_start; idx <= s_off_lim; idx = idx + 1 {
    let v = val(idx)
    if v.abs() <= s_thresh || (s_min < 0.0 && idx > s_peak && v >= 0.0) {
      s_offset = idx
      break
    }
    let sl = if idx + 1 < n { (val(idx + 1) - v).abs() } else { 0.0 }
    if sl <= flat_slope {
      flat_run += 1
      if flat_run >= 3 {
        s_offset = idx - 2
        break
      }
    } else {
      flat_run = 0
    }
  }

  // 4. P-wave peak in [r - 240 ms, q_onset - 12 ms] and P-onset
  let p_lo = clamp_idx(r - ms(240.0), n)
  let p_hi = clamp_idx(q_onset - ms(12.0), n)
  let mut p_peak = p_lo
  let mut p_best = -1.0e300
  if p_lo <= p_hi {
    for idx = p_lo; idx <= p_hi; idx = idx + 1 {
      let v = val(idx)
      if v > p_best {
        p_best = v
        p_peak = idx
      }
    }
  }
  let p_on_lim = clamp_idx(p_peak - ms(90.0), n)
  let p_thresh = 0.12 * p_best.abs()
  let mut p_onset = p_on_lim
  let mut j = p_peak - 1
  while j >= p_on_lim {
    if val(j).abs() <= p_thresh {
      p_onset = j
      break
    }
    j -= 1
  }

  // 5. T-wave peak in [s_offset + 50 ms, min(r + 440 ms, r + 0.65 * rr_next)]
  let t_lo = clamp_idx(s_offset + ms(50.0), n)
  let rr_cap = if rr_next_samples > 0 {
    r + (rr_next_samples.to_double() * 0.65).to_int()
  } else {
    r + ms(440.0)
  }
  let t_hi_raw = if r + ms(440.0) < rr_cap { r + ms(440.0) } else { rr_cap }
  let t_hi = clamp_idx(t_hi_raw, n)
  let mut t_peak = t_lo
  let mut t_best_abs = -1.0
  if t_lo <= t_hi {
    for idx = t_lo; idx <= t_hi; idx = idx + 1 {
      let a = val(idx).abs()
      if a > t_best_abs {
        t_best_abs = a
        t_peak = idx
      }
    }
  }

  // T-offset via clinical steepest-descent tangent intersection with isoelectric baseline
  let t_val = val(t_peak)
  let t_sign = if t_val >= 0.0 { 1.0 } else { -1.0 }
  let tail_lo = clamp_idx(t_peak + ms(10.0), n)
  let tail_hi_raw = if t_peak + ms(180.0) < r + ms(540.0) {
    t_peak + ms(180.0)
  } else {
    r + ms(540.0)
  }
  let tail_hi = clamp_idx(tail_hi_raw, n)
  let mut max_desc_slope = 0.0
  let mut infl_idx = tail_lo
  if tail_lo + 1 < tail_hi {
    for idx = tail_lo + 1; idx < tail_hi; idx = idx + 1 {
      // Return-to-baseline slope (positive when returning from peak toward 0)
      let slope = (val(idx - 1) - val(idx + 1)) * t_sign * 0.5
      if slope > max_desc_slope {
        max_desc_slope = slope
        infl_idx = idx
      }
    }
  }
  let t_offset = if max_desc_slope > 1.0e-6 {
    let y_infl = val(infl_idx) * t_sign
    let est = infl_idx + @math.round(y_infl / max_desc_slope).to_int()
    let min_off = clamp_idx(t_peak + ms(20.0), n)
    let max_off = clamp_idx(tail_hi, n)
    if est < min_off {
      min_off
    } else if est > max_off {
      max_off
    } else {
      est
    }
  } else {
    clamp_idx(t_peak + ms(80.0), n)
  }

  let to_ms = fn(samples : Int32) -> Double {
    samples.to_double() * 1000.0 / fs
  }
  {
    p_onset,
    p_peak,
    q_onset,
    q_peak,
    r_peak: r,
    s_peak,
    s_offset,
    t_peak,
    t_offset,
    pr_ms: to_ms(q_onset - p_onset),
    qrs_ms: to_ms(s_offset - q_onset),
    qt_ms: to_ms(t_offset - q_onset),
    r_amplitude_mv: r_amp.abs(),
  }
}

///|
/// Delineate P-Q-R-S-T fiducial points across detected beats, compute robust clinical
/// ECG interval medians (`PR`, `QRS`, `QT`, Bazett `QTcB`, Fridericia `QTcF`),
/// and construct a beat-averaged ECG morphology template (`-250 ms` to `+450 ms` around R-peak).
pub fn delineate_ecg(
  ecg : Array[Double],
  r_peaks : Array[Int32],
  fs : Double,
) -> MorphologySummary raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  let n = ecg.length()
  let pre_ms = 250.0
  let post_ms = 450.0
  let pre_s = @math.round(pre_ms * fs / 1000.0).to_int()
  let post_s = @math.round(post_ms * fs / 1000.0).to_int()
  let tmpl_len = pre_s + post_s + 1

  let beats : Array[BeatFiducials] = []
  let prs : Array[Double] = []
  let qrss : Array[Double] = []
  let qts : Array[Double] = []
  let ramps : Array[Double] = []
  let rrs_sec : Array[Double] = []
  let tmpl_sum : Array[Double] = Array::make(tmpl_len, 0.0)
  let mut tmpl_cnt = 0

  for i = 0; i < r_peaks.length(); i = i + 1 {
    let r = r_peaks[i]
    if i > 0 {
      let dt_s = (r - r_peaks[i - 1]).to_double() / fs
      if dt_s >= 0.30 && dt_s <= 2.0 {
        rrs_sec.push(dt_s)
      }
    }
    // Skip beats too close to recording boundaries to contain full P-QRS-T complex
    if r - pre_s < 0 || r + post_s >= n {
      continue
    }
    let rr_next = if i + 1 < r_peaks.length() { r_peaks[i + 1] - r } else { 0 }
    let bf = delineate_single_beat(ecg, r, fs, rr_next)
    beats.push(bf)
    if bf.pr_ms >= 60.0 && bf.pr_ms <= 350.0 {
      prs.push(bf.pr_ms)
    }
    if bf.qrs_ms >= 35.0 && bf.qrs_ms <= 220.0 {
      qrss.push(bf.qrs_ms)
    }
    if bf.qt_ms >= 200.0 && bf.qt_ms <= 650.0 {
      qts.push(bf.qt_ms)
    }
    ramps.push(bf.r_amplitude_mv)

    for k = 0; k < tmpl_len; k = k + 1 {
      tmpl_sum[k] = tmpl_sum[k] + ecg[r - pre_s + k]
    }
    tmpl_cnt += 1
  }

  let average_beat = if tmpl_cnt > 0 {
    let inv = 1.0 / tmpl_cnt.to_double()
    Array::makei(tmpl_len, fn(k) { tmpl_sum[k] * inv })
  } else {
    []
  }

  let med_pr = median_doubles(prs)
  let med_qrs = median_doubles(qrss)
  let med_qt = median_doubles(qts)
  let med_r = median_doubles(ramps)
  let med_rr_sec = if !rrs_sec.is_empty() {
    median_doubles(rrs_sec)
  } else {
    1.0
  }

  let qtc_bazett = if med_rr_sec > 0.0 {
    med_qt / med_rr_sec.sqrt()
  } else {
    med_qt
  }
  let qtc_fridericia = if med_rr_sec > 0.0 {
    med_qt / @math.cbrt(med_rr_sec)
  } else {
    med_qt
  }

  {
    beat_count: beats.length(),
    median_pr_ms: med_pr,
    median_qrs_ms: med_qrs,
    median_qt_ms: med_qt,
    qtc_bazett_ms: qtc_bazett,
    qtc_fridericia_ms: qtc_fridericia,
    median_r_amplitude_mv: med_r,
    template_pre_ms: pre_ms,
    template_post_ms: post_ms,
    average_beat,
    beats,
  }
}
