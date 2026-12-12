///|
/// Quantitative evaluation metrics comparing detected R-peaks against ground-truth beats.
#derive(Eq, Debug)
pub(all) struct DetectorMetrics {
  true_positives : Int32
  false_positives : Int32
  false_negatives : Int32
  sensitivity : Double
  ppv : Double
  f1 : Double
  mean_abs_error_ms : Double
}

///|
/// Five-point centered derivative filter (Pan & Tompkins, IEEE TBME 1985).
fn five_point_derivative(x : Array[Double]) -> Array[Double] {
  let n = x.length()
  let out : Array[Double] = Array::make(n, 0.0)
  if n < 5 {
    return out
  }
  for i = 2; i < n - 2; i = i + 1 {
    out[i] = (-x[i - 2] - 2.0 * x[i - 1] + 2.0 * x[i + 1] + x[i + 2]) / 8.0
  }
  out
}

///|
/// Centered moving-window integrator using O(n) prefix sums for zero group delay.
fn moving_window_integration(
  x : Array[Double],
  window_samples : Int32,
) -> Array[Double] {
  let n = x.length()
  if n == 0 {
    return []
  }
  let win = if window_samples < 1 { 1 } else { window_samples }
  let half = win / 2
  let prefix : Array[Double] = Array(capacity=n + 1)
  prefix.push(0.0)
  let mut acc = 0.0
  for i = 0; i < n; i = i + 1 {
    acc += x[i]
    prefix.push(acc)
  }
  let out : Array[Double] = Array(capacity=n)
  for i = 0; i < n; i = i + 1 {
    let lo = if i - half > 0 { i - half } else { 0 }
    let hi = if i + half + 1 < n { i + half + 1 } else { n }
    out.push((prefix[hi] - prefix[lo]) / (hi - lo).to_double())
  }
  out
}

///|
/// Extract local maxima separated by at least `min_distance` samples (keeping the highest peak
/// within each conflicting neighborhood).
fn find_local_peaks(
  signal : Array[Double],
  min_distance : Int32,
) -> Array[Int32] {
  let n = signal.length()
  if n < 3 {
    return []
  }
  let raw : Array[Int32] = []
  for i = 1; i < n - 1; i = i + 1 {
    if signal[i] >= signal[i - 1] && signal[i] > signal[i + 1] {
      raw.push(i)
    }
  }
  let filtered : Array[Int32] = []
  for idx in raw {
    if filtered.is_empty() {
      filtered.push(idx)
    } else {
      let prev = filtered[filtered.length() - 1]
      if idx - prev < min_distance {
        if signal[idx] > signal[prev] {
          filtered[filtered.length() - 1] = idx
        }
      } else {
        filtered.push(idx)
      }
    }
  }
  filtered
}

///|
fn max_abs_slope(bp : Array[Double], center : Int32, radius : Int32) -> Double {
  let n = bp.length()
  let lo = if center - radius > 1 { center - radius } else { 1 }
  let hi = if center + radius < n - 1 { center + radius } else { n - 1 }
  let mut best = 0.0
  for i = lo; i <= hi; i = i + 1 {
    let slope = (bp[i] - bp[i - 1]).abs()
    if slope > best {
      best = slope
    }
  }
  best
}

///|
/// Refine an approximate QRS location to the exact R-peak index in the ECG waveform.
fn refine_r_peak(
  ecg : Array[Double],
  approx : Int32,
  search_radius : Int32,
) -> Int32 {
  let n = ecg.length()
  let lo = if approx - search_radius > 0 { approx - search_radius } else { 0 }
  let hi = if approx + search_radius < n - 1 {
    approx + search_radius
  } else {
    n - 1
  }
  let mut max_pos_idx = lo
  let mut max_pos_val = ecg[lo]
  let mut max_abs_idx = lo
  let mut max_abs_val = ecg[lo].abs()
  for i = lo + 1; i <= hi; i = i + 1 {
    let v = ecg[i]
    if v > max_pos_val {
      max_pos_val = v
      max_pos_idx = i
    }
    if v.abs() > max_abs_val {
      max_abs_val = v.abs()
      max_abs_idx = i
    }
  }
  // Prefer positive R-peak when prominent; fall back to max |v| for inverted leads (e.g., aVR)
  if max_pos_val >= 0.5 * max_abs_val {
    max_pos_idx
  } else {
    max_abs_idx
  }
}

///|
/// Detect ECG R-peak sample indices using the Pan-Tompkins algorithm
/// (5–15 Hz zero-phase bandpass, 5-point derivative, squaring, 150 ms moving-window
/// integration, adaptive dual thresholds with searchback, T-wave discrimination,
/// 200 ms refractory period, and exact waveform R-peak refinement).
pub fn detect_r_peaks_pan_tompkins(
  ecg : Array[Double],
  fs : Double,
) -> Array[Int32] raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  let n = ecg.length()
  if n < 10 {
    return []
  }

  // Step 1: 5–15 Hz bandpass for QRS energy isolation (clamped safely below Nyquist)
  let high_cut = if 15.0 < 0.45 * fs { 15.0 } else { 0.45 * fs }
  let low_cut = if 5.0 < high_cut * 0.5 { 5.0 } else { high_cut * 0.4 }
  let bp_sos = butterworth_bandpass(low_cut, high_cut, fs)
  let bp = filtfilt_sos(bp_sos, ecg)

  // Step 2: Zero-phase clean ECG (0.5–40 Hz) for exact R-peak localization
  let ref_high = if 40.0 < 0.45 * fs { 40.0 } else { 0.45 * fs }
  let ref_low = if 0.5 < ref_high * 0.2 { 0.5 } else { ref_high * 0.1 }
  let ref_ecg = filtfilt_sos(butterworth_bandpass(ref_low, ref_high, fs), ecg)

  // Step 3: Derivative -> Squaring -> 150 ms Moving Window Integration
  let deriv = five_point_derivative(bp)
  let sq = Array::makei(n, fn(i) { deriv[i] * deriv[i] })
  let mwi_win = @math.round(0.150 * fs).to_int()
  let mwi = moving_window_integration(sq, mwi_win)

  // Step 4: Candidate peaks with 200 ms refractory spacing
  let refractory = @math.round(0.200 * fs).to_int()
  let t_wave_window = @math.round(0.360 * fs).to_int()
  let slope_radius = @math.round(0.075 * fs).to_int()
  let candidates = find_local_peaks(mwi, refractory)
  if candidates.is_empty() {
    return []
  }

  // Initialize adaptive signal/noise thresholds from first 2 seconds (or entire recording)
  let init_samples = @math.round(2.0 * fs).to_int()
  let init_end = if init_samples < n { init_samples } else { n }
  let mut init_max = 0.0
  let mut init_mean = 0.0
  for i = 0; i < init_end; i = i + 1 {
    if mwi[i] > init_max {
      init_max = mwi[i]
    }
    init_mean += mwi[i]
  }
  init_mean = init_mean / init_end.to_double()

  let mut spki = 0.75 * init_max
  let mut npki = 0.5 * init_mean
  let mut thresh1 = npki + 0.25 * (spki - npki)
  let mut thresh2 = 0.5 * thresh1

  let detected_mwi : Array[Int32] = []
  let rr_history : Array[Int32] = []
  let mut last_qrs_slope = 0.0

  for c_idx = 0; c_idx < candidates.length(); c_idx = c_idx + 1 {
    let p_idx = candidates[c_idx]
    let p_val = mwi[p_idx]

    // Searchback if gap since last confirmed QRS exceeds 1.66 * running average RR
    if !detected_mwi.is_empty() && !rr_history.is_empty() {
      let mut rr_sum = 0
      for r in rr_history {
        rr_sum += r
      }
      let rr_avg = rr_sum.to_double() / rr_history.length().to_double()
      let last_qrs = detected_mwi[detected_mwi.length() - 1]
      if (p_idx - last_qrs).to_double() > 1.66 * rr_avg {
        // Find highest skipped candidate between last_qrs + refractory and p_idx - refractory
        let mut best_sb_idx = -1
        let mut best_sb_val = thresh2
        for k = c_idx - 1; k >= 0; k = k - 1 {
          let cand = candidates[k]
          if cand <= last_qrs + refractory {
            break
          }
          if p_idx - cand >= refractory && mwi[cand] > best_sb_val {
            best_sb_val = mwi[cand]
            best_sb_idx = cand
          }
        }
        if best_sb_idx >= 0 {
          let sb_rr = best_sb_idx - last_qrs
          detected_mwi.push(best_sb_idx)
          rr_history.push(sb_rr)
          if rr_history.length() > 8 {
            let _ = rr_history.remove(0)
          }
          spki = 0.25 * best_sb_val + 0.75 * spki
          thresh1 = npki + 0.25 * (spki - npki)
          thresh2 = 0.5 * thresh1
          last_qrs_slope = max_abs_slope(bp, best_sb_idx, slope_radius)
        }
      }
    }

    if p_val > thresh1 {
      let mut is_qrs = true
      let cur_slope = max_abs_slope(bp, p_idx, slope_radius)
      if !detected_mwi.is_empty() {
        let last_qrs = detected_mwi[detected_mwi.length() - 1]
        let gap = p_idx - last_qrs
        if gap < refractory {
          is_qrs = false
        } else if gap < t_wave_window && cur_slope < 0.5 * last_qrs_slope {
          // Reject prominent T-wave with much shallower slope than previous QRS
          is_qrs = false
        }
      }

      if is_qrs {
        if !detected_mwi.is_empty() {
          let rr = p_idx - detected_mwi[detected_mwi.length() - 1]
          rr_history.push(rr)
          if rr_history.length() > 8 {
            let _ = rr_history.remove(0)
          }
        }
        detected_mwi.push(p_idx)
        spki = 0.125 * p_val + 0.875 * spki
        last_qrs_slope = cur_slope
      } else {
        npki = 0.125 * p_val + 0.875 * npki
      }
    } else {
      npki = 0.125 * p_val + 0.875 * npki
    }
    thresh1 = npki + 0.25 * (spki - npki)
    thresh2 = 0.5 * thresh1
  }

  // Step 5: Refine each MWI peak onto the exact R-peak in the zero-phase filtered ECG
  let refine_radius = @math.round(0.080 * fs).to_int()
  let refined : Array[Int32] = Array(capacity=detected_mwi.length())
  for approx in detected_mwi {
    let r = refine_r_peak(ref_ecg, approx, refine_radius)
    if refined.is_empty() || r - refined[refined.length() - 1] >= refractory {
      refined.push(r)
    } else if ref_ecg[r].abs() > ref_ecg[refined[refined.length() - 1]].abs() {
      refined[refined.length() - 1] = r
    }
  }
  refined
}

///|
/// Evaluate detected R-peaks against ground-truth annotations within a timing tolerance
/// (standard AAMI EC57 tolerance is typically ±75 ms or ±150 ms).
pub fn evaluate_r_peaks(
  detected : Array[Int32],
  ground_truth : Array[Int32],
  fs : Double,
  tolerance_ms~ : Double = 50.0,
) -> DetectorMetrics {
  let tol_samples = @math.round(tolerance_ms * fs / 1000.0).to_int()
  let used_det : Array[Bool] = Array::make(detected.length(), false)
  let mut tp = 0
  let mut abs_err_sum_samples = 0.0

  for gt in ground_truth {
    let mut best_j = -1
    let mut best_dist = tol_samples + 1
    for j = 0; j < detected.length(); j = j + 1 {
      if used_det[j] {
        continue
      }
      let d = (detected[j] - gt).abs()
      if d <= tol_samples && d < best_dist {
        best_dist = d
        best_j = j
      }
    }
    if best_j >= 0 {
      used_det[best_j] = true
      tp += 1
      abs_err_sum_samples += best_dist.to_double()
    }
  }

  let fn_cnt = ground_truth.length() - tp
  let fp_cnt = detected.length() - tp
  let sens = if tp + fn_cnt > 0 {
    tp.to_double() / (tp + fn_cnt).to_double()
  } else {
    1.0
  }
  let ppv = if tp + fp_cnt > 0 {
    tp.to_double() / (tp + fp_cnt).to_double()
  } else {
    1.0
  }
  let f1 = if sens + ppv > 0.0 { 2.0 * sens * ppv / (sens + ppv) } else { 0.0 }
  let mean_err_ms = if tp > 0 && fs > 0.0 {
    abs_err_sum_samples / tp.to_double() * 1000.0 / fs
  } else {
    0.0
  }
  {
    true_positives: tp,
    false_positives: fp_cnt,
    false_negatives: fn_cnt,
    sensitivity: sens,
    ppv,
    f1,
    mean_abs_error_ms: mean_err_ms,
  }
}
