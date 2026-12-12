///|
/// Errors raised by HRV analysis functions when input NN intervals are insufficient or invalid.
#derive(Eq, Debug)
pub suberror HrvError {
  InsufficientData(String)
}

///|
/// Complete clinical Time-Domain and Geometric Heart Rate Variability metrics
/// following ESC/NASPE Task Force (1996) and Shaffer & Ginsberg (2017).
#derive(Eq, Debug)
pub(all) struct TimeDomainMetrics {
  count : Int32
  mean_nn_ms : Double
  sdnn_ms : Double
  rmssd_ms : Double
  sdsd_ms : Double
  nn50 : Int32
  pnn50 : Double
  nn20 : Int32
  pnn20 : Double
  cvnn : Double
  cvsd : Double
  median_nn_ms : Double
  mad_nn_ms : Double
  iqr_nn_ms : Double
  mean_hr_bpm : Double
  std_hr_bpm : Double
  min_hr_bpm : Double
  max_hr_bpm : Double
  hti : Double
  tinn_ms : Double
}

///|
fn percentile_sorted(sorted : Array[Double], q : Double) -> Double {
  let n = sorted.length()
  if n == 0 {
    return 0.0
  }
  if n == 1 {
    return sorted[0]
  }
  let pos = q * (n - 1).to_double()
  let lo = @math.floor(pos).to_int()
  let hi = if lo + 1 < n { lo + 1 } else { n - 1 }
  let frac = pos - lo.to_double()
  sorted[lo] + frac * (sorted[hi] - sorted[lo])
}

///|
fn sample_std(xs : Array[Double], mean : Double) -> Double {
  let n = xs.length()
  if n < 2 {
    return 0.0
  }
  let mut ss = 0.0
  for x in xs {
    let d = x - mean
    ss += d * d
  }
  (ss / (n - 1).to_double()).sqrt()
}

///|
/// Compute HRV Triangular Index (HTI) and TINN (ms) using the Task Force 1996
/// standard 1/128 s (7.8125 ms) histogram bin width.
fn compute_geometric(sorted : Array[Double]) -> (Double, Double) {
  let n = sorted.length()
  if n < 2 {
    return (0.0, 0.0)
  }
  let bin_w = 1000.0 / 128.0 // 7.8125 ms
  let min_v = sorted[0]
  let max_v = sorted[n - 1]
  let n_bins = @math.floor((max_v - min_v) / bin_w).to_int() + 1
  if n_bins <= 1 {
    return (1.0, 0.0)
  }

  let hist : Array[Double] = Array::make(n_bins, 0.0)
  for x in sorted {
    let mut b = @math.floor((x - min_v) / bin_w).to_int()
    if b >= n_bins {
      b = n_bins - 1
    }
    if b < 0 {
      b = 0
    }
    hist[b] = hist[b] + 1.0
  }

  // Locate modal bin X with peak height Y
  let mut mode_idx = 0
  let mut mode_h = hist[0]
  for i = 1; i < n_bins; i = i + 1 {
    if hist[i] > mode_h {
      mode_h = hist[i]
      mode_idx = i
    }
  }
  let hti = if mode_h > 0.0 { n.to_double() / mode_h } else { 0.0 }

  // TINN: find baseline endpoints (left <= mode_idx, right >= mode_idx) minimizing SSE
  let mut best_sse = 1.0e300
  let mut best_left = 0
  let mut best_right = n_bins - 1
  let left_limit = if mode_idx > 0 { mode_idx - 1 } else { 0 }
  let right_start = if mode_idx + 1 < n_bins {
    mode_idx + 1
  } else {
    n_bins - 1
  }

  for l = 0; l <= left_limit; l = l + 1 {
    for r = right_start; r < n_bins; r = r + 1 {
      let mut sse = 0.0
      for k = 0; k < n_bins; k = k + 1 {
        let tri = if k < l || k > r {
          0.0
        } else if k == mode_idx {
          mode_h
        } else if k < mode_idx {
          if mode_idx == l {
            0.0
          } else {
            mode_h * (k - l).to_double() / (mode_idx - l).to_double()
          }
        } else if r == mode_idx {
          0.0
        } else {
          mode_h * (r - k).to_double() / (r - mode_idx).to_double()
        }
        let diff = hist[k] - tri
        sse += diff * diff
      }
      if sse < best_sse {
        best_sse = sse
        best_left = l
        best_right = r
      }
    }
  }

  let tinn_ms = (best_right - best_left).to_double() * bin_w
  (hti, tinn_ms)
}

///|
/// Compute full clinical Time-Domain and Geometric HRV metrics from NN intervals (in milliseconds).
pub fn compute_time_domain(
  nn_ms : Array[Double],
) -> TimeDomainMetrics raise HrvError {
  let n = nn_ms.length()
  if n < 2 {
    raise InsufficientData(
      "compute_time_domain requires at least 2 NN intervals, got \{n}",
    )
  }

  let mut sum_nn = 0.0
  let hrs : Array[Double] = Array(capacity=n)
  let mut sum_hr = 0.0
  let mut min_hr = 1.0e300
  let mut max_hr = -1.0e300

  for x in nn_ms {
    if x <= 0.0 || x.is_nan() {
      raise InsufficientData("NN intervals must be strictly positive: \{x}")
    }
    sum_nn += x
    let hr = 60000.0 / x
    hrs.push(hr)
    sum_hr += hr
    if hr < min_hr {
      min_hr = hr
    }
    if hr > max_hr {
      max_hr = hr
    }
  }

  let mean_nn = sum_nn / n.to_double()
  let sdnn = sample_std(nn_ms, mean_nn)
  let mean_hr = sum_hr / n.to_double()
  let std_hr = sample_std(hrs, mean_hr)

  let n_diff = n - 1
  let diffs : Array[Double] = Array(capacity=n_diff)
  let mut sum_diff = 0.0
  let mut sum_sq_diff = 0.0
  let mut nn50 = 0
  let mut nn20 = 0
  for i = 0; i < n_diff; i = i + 1 {
    let d = nn_ms[i + 1] - nn_ms[i]
    diffs.push(d)
    sum_diff += d
    sum_sq_diff += d * d
    if d.abs() > 50.0 {
      nn50 += 1
    }
    if d.abs() > 20.0 {
      nn20 += 1
    }
  }

  let rmssd = (sum_sq_diff / n_diff.to_double()).sqrt()
  let mean_diff = sum_diff / n_diff.to_double()
  let sdsd = sample_std(diffs, mean_diff)
  let pnn50 = 100.0 * nn50.to_double() / n_diff.to_double()
  let pnn20 = 100.0 * nn20.to_double() / n_diff.to_double()

  let sorted = nn_ms.copy()
  sorted.sort()
  let median_nn = percentile_sorted(sorted, 0.5)
  let q25 = percentile_sorted(sorted, 0.25)
  let q75 = percentile_sorted(sorted, 0.75)
  let iqr_nn = q75 - q25

  let abs_devs = Array::makei(n, fn(i) { (nn_ms[i] - median_nn).abs() })
  abs_devs.sort()
  let mad_nn = percentile_sorted(abs_devs, 0.5)

  let (hti, tinn_ms) = compute_geometric(sorted)

  {
    count: n,
    mean_nn_ms: mean_nn,
    sdnn_ms: sdnn,
    rmssd_ms: rmssd,
    sdsd_ms: sdsd,
    nn50,
    pnn50,
    nn20,
    pnn20,
    cvnn: sdnn / mean_nn,
    cvsd: rmssd / mean_nn,
    median_nn_ms: median_nn,
    mad_nn_ms: mad_nn,
    iqr_nn_ms: iqr_nn,
    mean_hr_bpm: mean_hr,
    std_hr_bpm: std_hr,
    min_hr_bpm: min_hr,
    max_hr_bpm: max_hr,
    hti,
    tinn_ms,
  }
}
