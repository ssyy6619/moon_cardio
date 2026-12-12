///|
/// Nonlinear Heart Rate Variability indices:
/// Poincaré plot geometry (`SD1`, `SD2`, `CSI`, `CVI`), Sample Entropy (`SampEn`),
/// Approximate Entropy (`ApEn`), and Detrended Fluctuation Analysis (`DFA α1`, `DFA α2`).
#derive(Eq, Debug)
pub(all) struct NonlinearMetrics {
  sd1_ms : Double
  sd2_ms : Double
  sd1_sd2_ratio : Double
  ellipse_area_ms2 : Double
  csi : Double
  cvi : Double
  sample_entropy : Double
  approx_entropy : Double
  dfa_alpha1 : Double
  dfa_alpha2 : Double
}

///|
/// Compute Sample Entropy `SampEn(m, r)` using Chebyshev distance, excluding self-matches
/// (Richman & Moorman, Am. J. Physiol. Heart Circ. Physiol., 2000).
pub fn sample_entropy(
  xs : Array[Double],
  m~ : Int32 = 2,
  r_factor~ : Double = 0.2,
) -> Double {
  let n = xs.length()
  if n <= m + 2 || m < 1 {
    return 0.0
  }
  let mut sum = 0.0
  for x in xs {
    sum += x
  }
  let mean = sum / n.to_double()
  let sd = sample_std(xs, mean)
  let tol = r_factor * sd
  if tol <= 1.0e-12 {
    return 0.0
  }

  let limit = n - m
  let mut count_m = 0
  let mut count_m1 = 0
  for i = 0; i < limit; i = i + 1 {
    for j = i + 1; j < limit; j = j + 1 {
      let mut match_m = true
      for k = 0; k < m; k = k + 1 {
        if (xs[i + k] - xs[j + k]).abs() > tol {
          match_m = false
          break
        }
      }
      if match_m {
        count_m += 1
        if (xs[i + m] - xs[j + m]).abs() <= tol {
          count_m1 += 1
        }
      }
    }
  }
  if count_m == 0 || count_m1 == 0 {
    0.0
  } else {
    -@math.ln(count_m1.to_double() / count_m.to_double())
  }
}

///|
/// Compute Approximate Entropy `ApEn(m, r)` using Chebyshev distance including self-matches
/// (Pincus, PNAS 1991).
pub fn approx_entropy(
  xs : Array[Double],
  m~ : Int32 = 2,
  r_factor~ : Double = 0.2,
) -> Double {
  let n = xs.length()
  if n <= m + 2 || m < 1 {
    return 0.0
  }
  let mut sum = 0.0
  for x in xs {
    sum += x
  }
  let mean = sum / n.to_double()
  let sd = sample_std(xs, mean)
  let tol = r_factor * sd
  if tol <= 1.0e-12 {
    return 0.0
  }

  fn phi(dim : Int32) -> Double {
    let cnt = n - dim + 1
    let mut sum_ln = 0.0
    for i = 0; i < cnt; i = i + 1 {
      let mut matches = 0
      for j = 0; j < cnt; j = j + 1 {
        let mut ok = true
        for k = 0; k < dim; k = k + 1 {
          if (xs[i + k] - xs[j + k]).abs() > tol {
            ok = false
            break
          }
        }
        if ok {
          matches += 1
        }
      }
      sum_ln += @math.ln(matches.to_double() / cnt.to_double())
    }
    sum_ln / cnt.to_double()
  }

  phi(m) - phi(m + 1)
}

///|
/// Compute DFA fluctuation `F(box_size)` via piecewise linear OLS detrending of the integrated profile.
fn dfa_fluctuation(profile : Array[Double], box_size : Int32) -> Double {
  let n = profile.length()
  let n_boxes = n / box_size
  if n_boxes < 1 || box_size < 2 {
    return 0.0
  }
  let k_f = box_size.to_double()
  let mean_x = 0.5 * (k_f - 1.0)
  let mut sxx = 0.0
  for j = 0; j < box_size; j = j + 1 {
    let dx = j.to_double() - mean_x
    sxx += dx * dx
  }

  let mut sse_total = 0.0
  let total_pts = n_boxes * box_size
  for b = 0; b < n_boxes; b = b + 1 {
    let base = b * box_size
    let mut mean_y = 0.0
    for j = 0; j < box_size; j = j + 1 {
      mean_y += profile[base + j]
    }
    mean_y /= k_f
    let mut sxy = 0.0
    for j = 0; j < box_size; j = j + 1 {
      sxy += (j.to_double() - mean_x) * (profile[base + j] - mean_y)
    }
    let slope = if sxx > 1.0e-15 { sxy / sxx } else { 0.0 }
    let intercept = mean_y - slope * mean_x
    for j = 0; j < box_size; j = j + 1 {
      let fit = intercept + slope * j.to_double()
      let err = profile[base + j] - fit
      sse_total += err * err
    }
  }
  (sse_total / total_pts.to_double()).sqrt()
}

///|
fn ols_slope(xs : Array[Double], ys : Array[Double]) -> Double {
  let n = xs.length()
  if n < 2 {
    return 0.0
  }
  let mut mx = 0.0
  let mut my = 0.0
  for i = 0; i < n; i = i + 1 {
    mx += xs[i]
    my += ys[i]
  }
  mx /= n.to_double()
  my /= n.to_double()
  let mut num = 0.0
  let mut den = 0.0
  for i = 0; i < n; i = i + 1 {
    let dx = xs[i] - mx
    num += dx * (ys[i] - my)
    den += dx * dx
  }
  if den > 1.0e-15 {
    num / den
  } else {
    0.0
  }
}

///|
/// Compute Detrended Fluctuation Analysis scaling exponent `alpha` across integer box sizes
/// in `[min_box, max_box]` (Peng et al., Chaos 1995).
pub fn dfa_exponent(
  xs : Array[Double],
  min_box : Int32,
  max_box : Int32,
) -> Double {
  let n = xs.length()
  let eff_max = if max_box <= n / 4 { max_box } else { n / 4 }
  if eff_max <= min_box || min_box < 4 {
    return 0.0
  }
  let mut mean = 0.0
  for x in xs {
    mean += x
  }
  mean /= n.to_double()
  let profile : Array[Double] = Array(capacity=n)
  let mut acc = 0.0
  for x in xs {
    acc += x - mean
    profile.push(acc)
  }

  let log_n : Array[Double] = []
  let log_f : Array[Double] = []
  for box_sz = min_box; box_sz <= eff_max; box_sz = box_sz + 1 {
    let f = dfa_fluctuation(profile, box_sz)
    if f > 1.0e-12 {
      log_n.push(@math.log10(box_sz.to_double()))
      log_f.push(@math.log10(f))
    }
  }
  ols_slope(log_n, log_f)
}

///|
/// Compute full clinical Nonlinear HRV metrics (Poincaré SD1/SD2/CSI/CVI, SampEn, ApEn, DFA α1/α2).
pub fn compute_nonlinear(
  nn_ms : Array[Double],
) -> NonlinearMetrics raise HrvError {
  let n = nn_ms.length()
  if n < 3 {
    raise InsufficientData(
      "compute_nonlinear requires at least 3 NN intervals, got \{n}",
    )
  }
  let mut sum_nn = 0.0
  for x in nn_ms {
    sum_nn += x
  }
  let mean_nn = sum_nn / n.to_double()
  let sdnn = sample_std(nn_ms, mean_nn)

  let n_diff = n - 1
  let diffs = Array::makei(n_diff, fn(i) { nn_ms[i + 1] - nn_ms[i] })
  let mut sum_diff = 0.0
  for d in diffs {
    sum_diff += d
  }
  let sdsd = sample_std(diffs, sum_diff / n_diff.to_double())

  // Brennan et al. (2001) exact Poincaré identities:
  // SD1^2 = 0.5 * SDSD^2
  // SD2^2 = 2 * SDNN^2 - 0.5 * SDSD^2
  let sd1_sq = 0.5 * sdsd * sdsd
  let sd2_sq_raw = 2.0 * sdnn * sdnn - sd1_sq
  let sd1 = sd1_sq.sqrt()
  let sd2 = if sd2_sq_raw > 0.0 { sd2_sq_raw.sqrt() } else { 0.0 }
  let ratio = if sd2 > 1.0e-12 { sd1 / sd2 } else { 0.0 }
  let area = @math.PI * sd1 * sd2
  let csi = if sd1 > 1.0e-12 { sd2 / sd1 } else { 0.0 }
  let prod = 16.0 * sd1 * sd2
  let cvi = if prod > 1.0e-12 { @math.log10(prod) } else { 0.0 }

  let sampen = sample_entropy(nn_ms, m=2, r_factor=0.2)
  let apen = approx_entropy(nn_ms, m=2, r_factor=0.2)
  let alpha1 = dfa_exponent(nn_ms, 4, 16)
  let alpha2 = dfa_exponent(nn_ms, 16, 64)

  {
    sd1_ms: sd1,
    sd2_ms: sd2,
    sd1_sd2_ratio: ratio,
    ellipse_area_ms2: area,
    csi,
    cvi,
    sample_entropy: sampen,
    approx_entropy: apen,
    dfa_alpha1: alpha1,
    dfa_alpha2: alpha2,
  }
}
