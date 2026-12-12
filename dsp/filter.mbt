///|
/// Errors raised by signal-processing routines when inputs or parameters are invalid.
#derive(Eq, Debug)
pub suberror DspError {
  InvalidParameter(String)
}

///|
/// Normalized second-order IIR biquad section (`a0 = 1.0`):
/// `H(z) = (b0 + b1*z^-1 + b2*z^-2) / (1 + a1*z^-1 + a2*z^-2)`.
#derive(Eq, Debug)
pub(all) struct Biquad {
  b0 : Double
  b1 : Double
  b2 : Double
  a1 : Double
  a2 : Double
}

///|
/// Design a 2nd-order Butterworth low-pass biquad via bilinear transform.
pub fn butterworth_lowpass(
  cutoff_hz : Double,
  fs : Double,
) -> Biquad raise DspError {
  if fs <= 0.0 || cutoff_hz <= 0.0 || cutoff_hz >= 0.5 * fs {
    raise InvalidParameter(
      "lowpass cutoff \{cutoff_hz} Hz must lie strictly inside (0, fs/2) for fs=\{fs}",
    )
  }
  let k = @math.tan(@math.PI * cutoff_hz / fs)
  let k2 = k * k
  let sqrt2 = 2.0.sqrt()
  let norm = 1.0 / (1.0 + sqrt2 * k + k2)
  {
    b0: k2 * norm,
    b1: 2.0 * k2 * norm,
    b2: k2 * norm,
    a1: 2.0 * (k2 - 1.0) * norm,
    a2: (1.0 - sqrt2 * k + k2) * norm,
  }
}

///|
/// Design a 2nd-order Butterworth high-pass biquad via bilinear transform.
pub fn butterworth_highpass(
  cutoff_hz : Double,
  fs : Double,
) -> Biquad raise DspError {
  if fs <= 0.0 || cutoff_hz <= 0.0 || cutoff_hz >= 0.5 * fs {
    raise InvalidParameter(
      "highpass cutoff \{cutoff_hz} Hz must lie strictly inside (0, fs/2) for fs=\{fs}",
    )
  }
  let k = @math.tan(@math.PI * cutoff_hz / fs)
  let k2 = k * k
  let sqrt2 = 2.0.sqrt()
  let norm = 1.0 / (1.0 + sqrt2 * k + k2)
  {
    b0: norm,
    b1: -2.0 * norm,
    b2: norm,
    a1: 2.0 * (k2 - 1.0) * norm,
    a2: (1.0 - sqrt2 * k + k2) * norm,
  }
}

///|
/// Design a 2nd-order IIR notch filter (e.g., 50 Hz or 60 Hz powerline rejection).
pub fn notch_filter(
  freq_hz : Double,
  fs : Double,
  q~ : Double = 30.0,
) -> Biquad raise DspError {
  if fs <= 0.0 || freq_hz <= 0.0 || freq_hz >= 0.5 * fs || q <= 0.0 {
    raise InvalidParameter(
      "invalid notch parameters: freq=\{freq_hz}, fs=\{fs}, q=\{q}",
    )
  }
  let w0 = 2.0 * @math.PI * freq_hz / fs
  let cos_w0 = @math.cos(w0)
  let alpha = @math.sin(w0) / (2.0 * q)
  let norm = 1.0 / (1.0 + alpha)
  {
    b0: norm,
    b1: -2.0 * cos_w0 * norm,
    b2: norm,
    a1: -2.0 * cos_w0 * norm,
    a2: (1.0 - alpha) * norm,
  }
}

///|
/// Design a cascaded Butterworth band-pass filter as two second-order sections `[HP, LP]`.
pub fn butterworth_bandpass(
  low_hz : Double,
  high_hz : Double,
  fs : Double,
) -> Array[Biquad] raise DspError {
  if low_hz >= high_hz {
    raise InvalidParameter(
      "bandpass low_hz (\{low_hz}) must be < high_hz (\{high_hz})",
    )
  }
  [butterworth_highpass(low_hz, fs), butterworth_lowpass(high_hz, fs)]
}

///|
/// Compute the exact steady-state initial filter conditions (`zi`) for a unit step
/// input on a Direct Form II Transposed biquad, minimizing startup transients.
fn biquad_step_zi(bq : Biquad) -> (Double, Double) {
  let denom = 1.0 + bq.a1 + bq.a2
  if denom.abs() < 1.0e-12 {
    return (0.0, 0.0)
  }
  // Steady-state output for unit DC input is dc_gain = (b0 + b1 + b2) / (1 + a1 + a2)
  let dc_gain = (bq.b0 + bq.b1 + bq.b2) / denom
  let z1 = dc_gain - bq.b0
  let z2 = bq.b2 - bq.a2 * dc_gain
  (z1, z2)
}

///|
/// Apply a single biquad section causally using Direct Form II Transposed.
pub fn apply_biquad(bq : Biquad, signal : Array[Double]) -> Array[Double] {
  let n = signal.length()
  if n == 0 {
    return []
  }
  let out : Array[Double] = Array(capacity=n)
  let (zi1, zi2) = biquad_step_zi(bq)
  let x0 = signal[0]
  let mut z1 = zi1 * x0
  let mut z2 = zi2 * x0
  for i = 0; i < n; i = i + 1 {
    let x = signal[i]
    let y = bq.b0 * x + z1
    z1 = bq.b1 * x - bq.a1 * y + z2
    z2 = bq.b2 * x - bq.a2 * y
    out.push(y)
  }
  out
}

///|
/// Apply a biquad with zero phase distortion via odd-symmetric reflection padding
/// and forward-backward filtering (equivalent to `scipy.signal.filtfilt`).
pub fn filtfilt_biquad(bq : Biquad, signal : Array[Double]) -> Array[Double] {
  let n = signal.length()
  if n <= 3 {
    return apply_biquad(bq, signal)
  }
  let pad = if n - 1 < 18 { n - 1 } else { 18 }
  let total = n + 2 * pad
  let padded : Array[Double] = Array(capacity=total)

  // Odd reflection at left edge: 2*x[0] - x[pad .. 1]
  let left_edge = signal[0]
  for i = pad; i >= 1; i = i - 1 {
    padded.push(2.0 * left_edge - signal[i])
  }
  for i = 0; i < n; i = i + 1 {
    padded.push(signal[i])
  }
  // Odd reflection at right edge: 2*x[n-1] - x[n-2 .. n-1-pad]
  let right_edge = signal[n - 1]
  for i = 1; i <= pad; i = i + 1 {
    padded.push(2.0 * right_edge - signal[n - 1 - i])
  }

  let fwd = apply_biquad(bq, padded)
  // Reverse
  let rev : Array[Double] = Array(capacity=total)
  for i = total - 1; i >= 0; i = i - 1 {
    rev.push(fwd[i])
  }
  let bwd = apply_biquad(bq, rev)

  // Reverse back and strip padding
  let out : Array[Double] = Array(capacity=n)
  for i = 0; i < n; i = i + 1 {
    out.push(bwd[total - 1 - (pad + i)])
  }
  out
}

///|
/// Apply a cascade of second-order sections with zero-phase `filtfilt`.
pub fn filtfilt_sos(
  sections : Array[Biquad],
  signal : Array[Double],
) -> Array[Double] {
  let mut cur = signal
  for bq in sections {
    cur = filtfilt_biquad(bq, cur)
  }
  cur
}

///|
/// Clinical ECG preprocessing pipeline: zero-phase Butterworth bandpass (default 0.5–40 Hz)
/// followed by optional powerline notch filtering (50 Hz or 60 Hz).
pub fn clean_ecg(
  signal : Array[Double],
  fs : Double,
  lowcut_hz~ : Double = 0.5,
  highcut_hz~ : Double = 40.0,
  powerline_hz~ : Double? = None,
) -> Array[Double] raise DspError {
  let sections = butterworth_bandpass(lowcut_hz, highcut_hz, fs)
  match powerline_hz {
    Some(pl) =>
      if pl > 0.0 && pl < 0.5 * fs {
        sections.push(notch_filter(pl, fs, q=30.0))
      }
    None => ()
  }
  filtfilt_sos(sections, signal)
}
