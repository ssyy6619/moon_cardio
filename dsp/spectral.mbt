///|
/// Complex number in Cartesian form `(re, im)`.
#derive(Eq, Debug)
pub(all) struct Complex {
  re : Double
  im : Double
}

///|
/// One-sided Power Spectral Density estimate `(freqs_hz, power_density)`.
#derive(Eq, Debug)
pub(all) struct PsdResult {
  freqs_hz : Array[Double]
  psd : Array[Double]
}

///|
/// Construct a complex number.
pub fn Complex::new(re : Double, im : Double) -> Complex {
  { re, im, }
}

///|
/// Squared magnitude `re^2 + im^2`.
pub fn Complex::norm_sq(self : Complex) -> Double {
  self.re * self.re + self.im * self.im
}

///|
/// Magnitude `sqrt(re^2 + im^2)`.
pub fn Complex::abs(self : Complex) -> Double {
  @math.hypot(self.re, self.im)
}

///|
/// Return the smallest power of two >= `n` (minimum 1).
pub fn next_power_of_two(n : Int32) -> Int32 {
  if n <= 1 {
    return 1
  }
  let mut p = 1
  while p < n {
    p = p << 1
  }
  p
}

///|
/// Return `true` if `n` is a positive power of two.
pub fn is_power_of_two(n : Int32) -> Bool {
  n > 0 && (n & (n - 1)) == 0
}

///|
/// Periodic Hann window of length `n`.
pub fn hann_window(n : Int32) -> Array[Double] {
  if n <= 0 {
    return []
  }
  if n == 1 {
    return [1.0]
  }
  let denom = (n - 1).to_double()
  Array::makei(n, fn(i) {
    0.5 * (1.0 - @math.cos(2.0 * @math.PI * i.to_double() / denom))
  })
}

///|
/// Symmetric Hamming window of length `n`.
pub fn hamming_window(n : Int32) -> Array[Double] {
  if n <= 0 {
    return []
  }
  if n == 1 {
    return [1.0]
  }
  let denom = (n - 1).to_double()
  Array::makei(n, fn(i) {
    0.54 - 0.46 * @math.cos(2.0 * @math.PI * i.to_double() / denom)
  })
}

///|
/// In-place iterative Cooley-Tukey Radix-2 FFT (`inverse=false`) or IFFT (`inverse=true`).
fn fft_core(
  input : Array[Complex],
  inverse : Bool,
) -> Array[Complex] raise DspError {
  let n = input.length()
  if !is_power_of_two(n) {
    raise InvalidParameter("FFT length must be a power of two, got \{n}")
  }
  let a = input.copy()

  // Bit-reversal permutation
  let mut j = 0
  for i = 1; i < n; i = i + 1 {
    let mut bit = n >> 1
    while (j & bit) != 0 {
      j = j ^ bit
      bit = bit >> 1
    }
    j = j ^ bit
    if i < j {
      let tmp = a[i]
      a[i] = a[j]
      a[j] = tmp
    }
  }

  let sign = if inverse { 1.0 } else { -1.0 }
  let mut len = 2
  while len <= n {
    let half = len >> 1
    let ang = sign * 2.0 * @math.PI / len.to_double()
    let wlen_re = @math.cos(ang)
    let wlen_im = @math.sin(ang)
    let mut i = 0
    while i < n {
      let mut w_re = 1.0
      let mut w_im = 0.0
      for k = 0; k < half; k = k + 1 {
        let u = a[i + k]
        let v = a[i + k + half]
        let t_re = v.re * w_re - v.im * w_im
        let t_im = v.re * w_im + v.im * w_re
        a[i + k] = { re: u.re + t_re, im: u.im + t_im, }
        a[i + k + half] = { re: u.re - t_re, im: u.im - t_im, }
        let next_re = w_re * wlen_re - w_im * wlen_im
        let next_im = w_re * wlen_im + w_im * wlen_re
        w_re = next_re
        w_im = next_im
      }
      i += len
    }
    len = len << 1
  }

  if inverse {
    let inv_n = 1.0 / n.to_double()
    for i = 0; i < n; i = i + 1 {
      a[i] = { re: a[i].re * inv_n, im: a[i].im * inv_n, }
    }
  }
  a
}

///|
/// Compute the forward Radix-2 FFT of a complex array whose length is a power of two.
pub fn fft_radix2(input : Array[Complex]) -> Array[Complex] raise DspError {
  fft_core(input, false)
}

///|
/// Compute the inverse Radix-2 FFT of a complex array whose length is a power of two.
pub fn ifft_radix2(input : Array[Complex]) -> Array[Complex] raise DspError {
  fft_core(input, true)
}

///|
/// Compute the one-sided Welch Power Spectral Density estimate (matching `scipy.signal.welch`
/// with Hann window, 50% segment overlap, per-segment mean detrending, and `density` scaling).
pub fn welch_psd(
  signal : Array[Double],
  fs : Double,
  nperseg~ : Int32 = 256,
  nfft~ : Int32 = 0,
) -> PsdResult raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  let n = signal.length()
  if n < 4 {
    raise InvalidParameter("signal too short for Welch PSD: length \{n}")
  }

  let seg_len = if nperseg > n { n } else if nperseg < 4 { 4 } else { nperseg }
  let overlap = seg_len / 2
  let step = if seg_len - overlap > 0 { seg_len - overlap } else { 1 }
  let fft_len = next_power_of_two(if nfft > seg_len { nfft } else { seg_len })
  let n_bins = fft_len / 2 + 1

  let win = hann_window(seg_len)
  let mut win_norm_sq = 0.0
  for w in win {
    win_norm_sq += w * w
  }
  let scale = 1.0 / (fs * win_norm_sq)

  let accum : Array[Double] = Array::make(n_bins, 0.0)
  let mut seg_count = 0
  let mut start = 0
  while start + seg_len <= n {
    // Per-segment constant detrending
    let mut seg_mean = 0.0
    for i = 0; i < seg_len; i = i + 1 {
      seg_mean += signal[start + i]
    }
    seg_mean /= seg_len.to_double()

    let buf : Array[Complex] = Array::make(fft_len, Complex::new(0.0, 0.0))
    for i = 0; i < seg_len; i = i + 1 {
      buf[i] = Complex::new((signal[start + i] - seg_mean) * win[i], 0.0)
    }
    let spec = fft_radix2(buf)
    for k = 0; k < n_bins; k = k + 1 {
      let mut p = spec[k].norm_sq() * scale
      if k > 0 && k < n_bins - 1 {
        p *= 2.0
      }
      accum[k] = accum[k] + p
    }
    seg_count += 1
    start += step
  }

  let inv_count = 1.0 / seg_count.to_double()
  let freqs : Array[Double] = Array(capacity=n_bins)
  let psd : Array[Double] = Array(capacity=n_bins)
  let df = fs / fft_len.to_double()
  for k = 0; k < n_bins; k = k + 1 {
    freqs.push(k.to_double() * df)
    psd.push(accum[k] * inv_count)
  }
  { freqs_hz: freqs, psd, }
}

///|
/// Compute the Lomb-Scargle Power Spectral Density directly on unevenly sampled
/// time-series `(times_sec, values)` without interpolation (Clifford & Tarassenko, 2005).
/// Output PSD is scaled to physical density units (`value_unit^2 / Hz`) so integrating
/// over frequency recovers signal variance.
pub fn lomb_scargle_psd(
  times_sec : Array[Double],
  values : Array[Double],
  f_min_hz~ : Double = 0.0033,
  f_max_hz~ : Double = 0.50,
  num_freqs~ : Int32 = 512,
) -> PsdResult raise DspError {
  let n = times_sec.length()
  if n != values.length() || n < 4 {
    raise InvalidParameter(
      "lomb_scargle_psd requires equal-length arrays with at least 4 samples",
    )
  }
  if f_min_hz <= 0.0 || f_max_hz <= f_min_hz || num_freqs < 2 {
    raise InvalidParameter(
      "invalid frequency grid: [\{f_min_hz}, \{f_max_hz}] with \{num_freqs} points",
    )
  }

  let mut mean = 0.0
  for v in values {
    mean += v
  }
  mean /= n.to_double()
  let y = Array::makei(n, fn(i) { values[i] - mean })
  let duration = times_sec[n - 1] - times_sec[0]
  if duration <= 0.0 {
    raise InvalidParameter("times_sec must span a positive duration")
  }
  // Exact density conversion factor: (2 * T) / N maps classical unnormalized LS to unit^2/Hz
  let density_scale = 2.0 * duration / n.to_double()

  let freqs : Array[Double] = Array(capacity=num_freqs)
  let psd : Array[Double] = Array(capacity=num_freqs)
  let df = (f_max_hz - f_min_hz) / (num_freqs - 1).to_double()
  let two_pi = 2.0 * @math.PI

  for k = 0; k < num_freqs; k = k + 1 {
    let f = f_min_hz + k.to_double() * df
    let w = two_pi * f
    let two_w = 2.0 * w

    // Compute phase offset tau
    let mut sum_sin2 = 0.0
    let mut sum_cos2 = 0.0
    for i = 0; i < n; i = i + 1 {
      let ang2 = two_w * times_sec[i]
      sum_sin2 += @math.sin(ang2)
      sum_cos2 += @math.cos(ang2)
    }
    let tau = @math.atan2(sum_sin2, sum_cos2) / two_w

    let mut yc = 0.0
    let mut ys = 0.0
    let mut cc = 0.0
    let mut ss = 0.0
    for i = 0; i < n; i = i + 1 {
      let phase = w * (times_sec[i] - tau)
      let c = @math.cos(phase)
      let s = @math.sin(phase)
      yc += y[i] * c
      ys += y[i] * s
      cc += c * c
      ss += s * s
    }
    let term_c = if cc > 1.0e-15 { yc * yc / cc } else { 0.0 }
    let term_s = if ss > 1.0e-15 { ys * ys / ss } else { 0.0 }
    let p_ls = 0.5 * (term_c + term_s)
    freqs.push(f)
    psd.push(p_ls * density_scale)
  }

  { freqs_hz: freqs, psd, }
}

///|
fn interp_at(
  f0 : Double,
  p0 : Double,
  f1 : Double,
  p1 : Double,
  f : Double,
) -> Double {
  if (f1 - f0).abs() < 1.0e-15 {
    p0
  } else {
    p0 + (p1 - p0) * (f - f0) / (f1 - f0)
  }
}

///|
/// Integrate one-sided PSD over `[f_low, f_high]` using exact boundary-interpolated
/// trapezoidal integration, returning band power in `unit^2` (e.g., `ms^2`).
pub fn band_power(
  result : PsdResult,
  f_low : Double,
  f_high : Double,
) -> Double {
  let freqs = result.freqs_hz
  let psd = result.psd
  let n = freqs.length()
  if n < 2 || f_high <= f_low {
    return 0.0
  }
  let mut area = 0.0
  for i = 0; i < n - 1; i = i + 1 {
    let a = freqs[i]
    let b = freqs[i + 1]
    if b <= f_low || a >= f_high {
      continue
    }
    let left = if a < f_low { f_low } else { a }
    let right = if b > f_high { f_high } else { b }
    if right > left {
      let pl = interp_at(a, psd[i], b, psd[i + 1], left)
      let pr = interp_at(a, psd[i], b, psd[i + 1], right)
      area += 0.5 * (pl + pr) * (right - left)
    }
  }
  area
}

///|
/// Fitted Autoregressive AR(p) model estimated via Burg's maximum-entropy method.
/// `coeffs[0] == 1.0`, and `coeffs[1..p]` are the AR polynomial coefficients `a_1 .. a_p`.
#derive(Eq, Debug)
pub(all) struct BurgArModel {
  order : Int32
  coeffs : Array[Double]
  reflection_coeffs : Array[Double]
  noise_variance : Double
}

///|
/// Fit an AR(`order`) model to a uniformly sampled signal using Burg's method
/// (guaranteed minimum-phase / stable poles with `|k_m| < 1`).
pub fn fit_burg_ar(
  signal : Array[Double],
  order~ : Int32 = 16,
) -> BurgArModel raise DspError {
  let n = signal.length()
  if n < 4 {
    raise InvalidParameter("fit_burg_ar requires at least 4 samples, got \{n}")
  }
  if order < 1 || order >= n {
    raise InvalidParameter(
      "AR order \{order} must satisfy 1 <= order < signal length (\{n})",
    )
  }

  let mut mean = 0.0
  for x in signal {
    mean += x
  }
  mean /= n.to_double()

  let ef : Array[Double] = Array(capacity=n)
  let eb : Array[Double] = Array(capacity=n)
  let mut var_err = 0.0
  for x in signal {
    let y = x - mean
    ef.push(y)
    eb.push(y)
    var_err += y * y
  }
  var_err /= n.to_double()

  let mut a : Array[Double] = Array::make(order + 1, 0.0)
  a[0] = 1.0
  let refl : Array[Double] = Array(capacity=order)

  for m = 1; m <= order; m = m + 1 {
    let mut num = 0.0
    let mut den = 0.0
    for i = m; i < n; i = i + 1 {
      let f = ef[i]
      let b = eb[i - 1]
      num += f * b
      den += f * f + b * b
    }
    let mut k = if den > 1.0e-15 { -2.0 * num / den } else { 0.0 }
    if k > 0.999999 {
      k = 0.999999
    } else if k < -0.999999 {
      k = -0.999999
    }
    refl.push(k)

    let next_a = a.copy()
    next_a[m] = k
    for j = 1; j < m; j = j + 1 {
      next_a[j] = a[j] + k * a[m - j]
    }
    a = next_a

    var_err *= 1.0 - k * k
    if var_err < 0.0 {
      var_err = 0.0
    }

    // Update forward & backward prediction errors in reverse order
    for i = n - 1; i >= m; i = i - 1 {
      let f_prev = ef[i]
      let b_prev = eb[i - 1]
      ef[i] = f_prev + k * b_prev
      eb[i] = b_prev + k * f_prev
    }
  }

  { order, coeffs: a, reflection_coeffs: refl, noise_variance: var_err, }
}

///|
/// Compute one-sided parametric Power Spectral Density via Burg's AR(p) model
/// (Kubios / ESC-NASPE Task Force standard, typically `order = 16` at 4 Hz).
/// Evaluates `H(f)` via zero-padded Radix-2 FFT for fast sub-millihertz resolution,
/// scaled to physical density units (`unit^2 / Hz`) so integrating over `[0, fs/2]`
/// recovers signal variance.
pub fn burg_ar_psd(
  signal : Array[Double],
  fs : Double,
  order~ : Int32 = 16,
  nfft~ : Int32 = 4096,
) -> PsdResult raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  let eff_order = if order < signal.length() - 1 {
    order
  } else {
    signal.length() - 2
  }
  let model = fit_burg_ar(signal, order=eff_order)
  let fft_len = next_power_of_two(
    if nfft > eff_order + 2 {
      nfft
    } else {
      eff_order + 2
    },
  )
  let buf : Array[Complex] = Array::make(fft_len, Complex::new(0.0, 0.0))
  for k = 0; k <= model.order; k = k + 1 {
    buf[k] = Complex::new(model.coeffs[k], 0.0)
  }
  let h_spec = fft_radix2(buf)

  let n_bins = fft_len / 2 + 1
  let df = fs / fft_len.to_double()
  let freqs : Array[Double] = Array(capacity=n_bins)
  let psd : Array[Double] = Array(capacity=n_bins)
  for idx = 0; idx < n_bins; idx = idx + 1 {
    let denom = h_spec[idx].norm_sq()
    let scale = if idx == 0 || idx == n_bins - 1 {
      model.noise_variance / fs
    } else {
      2.0 * model.noise_variance / fs
    }
    let p = if denom > 1.0e-18 { scale / denom } else { 0.0 }
    freqs.push(idx.to_double() * df)
    psd.push(p)
  }
  { freqs_hz: freqs, psd, }
}

///|
/// Find the frequency (Hz) of the maximum PSD peak within `[f_low, f_high]`.
pub fn peak_frequency(
  result : PsdResult,
  f_low : Double,
  f_high : Double,
) -> Double {
  let freqs = result.freqs_hz
  let psd = result.psd
  let mut best_f = 0.0
  let mut best_p = -1.0
  for i = 0; i < freqs.length(); i = i + 1 {
    let f = freqs[i]
    if f >= f_low && f <= f_high && psd[i] > best_p {
      best_p = psd[i]
      best_f = f
    }
  }
  best_f
}
