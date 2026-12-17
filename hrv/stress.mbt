///|
/// Baevsky's Stress Index (SI) and autonomic balance indicators (Baevsky & Berseneva, 2008; Kubios standard).
/// - `mo_sec`: Mode of the NN histogram (50 ms bin width), in seconds.
/// - `amo_percent`: Amplitude of Mode — percentage of NN intervals inside the modal 50 ms bin (0–100%).
/// - `mxdmn_sec`: Variation range `max(NN) - min(NN)`, in seconds.
/// - `stress_index`: `AMo / (2 * Mo * MxDMn)` in `s^-2` (resting norm ≈ 50–150).
/// - `stress_index_sqrt`: Square root of `stress_index` (Kubios SNS stress index scale, norm ≈ 7–12).
#derive(Eq, Debug)
pub(all) struct StressMetrics {
  mo_sec : Double
  amo_percent : Double
  mxdmn_sec : Double
  stress_index : Double
  stress_index_sqrt : Double
}

///|
/// Compute Baevsky's Stress Index (`SI`) from NN intervals in milliseconds using the
/// standard 50 ms histogram bin width.
pub fn compute_stress_index(
  nn_ms : Array[Double],
  bin_width_ms~ : Double = 50.0,
) -> StressMetrics raise HrvError {
  let n = nn_ms.length()
  if n < 2 {
    raise InsufficientData(
      "compute_stress_index requires at least 2 NN intervals, got \{n}",
    )
  }
  let bw = if bin_width_ms > 0.0 { bin_width_ms } else { 50.0 }
  let mut min_v = nn_ms[0]
  let mut max_v = nn_ms[0]
  for x in nn_ms {
    if x <= 0.0 || x.is_nan() {
      raise InsufficientData("NN intervals must be strictly positive: \{x}")
    }
    if x < min_v {
      min_v = x
    }
    if x > max_v {
      max_v = x
    }
  }

  let mxdmn_ms = max_v - min_v
  let mxdmn_sec = mxdmn_ms / 1000.0
  let n_bins = @math.floor(mxdmn_ms / bw).to_int() + 1
  let counts : Array[Int32] = Array::make(n_bins, 0)
  for x in nn_ms {
    let mut b = @math.floor((x - min_v) / bw).to_int()
    if b < 0 {
      b = 0
    } else if b >= n_bins {
      b = n_bins - 1
    }
    counts[b] = counts[b] + 1
  }

  let mut best_bin = 0
  let mut best_cnt = counts[0]
  for b = 1; b < n_bins; b = b + 1 {
    if counts[b] > best_cnt {
      best_cnt = counts[b]
      best_bin = b
    }
  }

  // Modal midpoint in seconds (clamped within [min_v, max_v] if single bin)
  let raw_mo_ms = if n_bins == 1 {
    min_v
  } else {
    min_v + (best_bin.to_double() + 0.5) * bw
  }
  let mo_sec = raw_mo_ms / 1000.0
  let amo_percent = 100.0 * best_cnt.to_double() / n.to_double()
  let denom = 2.0 * mo_sec * mxdmn_sec
  let si = if denom > 1.0e-9 { amo_percent / denom } else { 0.0 }
  let si_sqrt = if si > 0.0 { si.sqrt() } else { 0.0 }

  {
    mo_sec,
    amo_percent,
    mxdmn_sec,
    stress_index: si,
    stress_index_sqrt: si_sqrt,
  }
}
