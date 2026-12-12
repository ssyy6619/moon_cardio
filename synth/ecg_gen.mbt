///|
/// Parameters controlling synthetic clinical ECG generation.
#derive(Eq, Debug)
pub(all) struct EcgSimConfig {
  sampling_freq : Double
  duration_sec : Double
  mean_hr_bpm : Double
  lf_amp_ms : Double
  lf_freq_hz : Double
  hf_amp_ms : Double
  hf_freq_hz : Double
  baseline_wander_mv : Double
  baseline_freq_hz : Double
  powerline_mv : Double
  powerline_freq_hz : Double
  noise_std_mv : Double
  seed : UInt64
}

///|
/// Generated synthetic ECG waveform paired with exact ground-truth R-peak indices and RR intervals.
#derive(Eq, Debug)
pub(all) struct SyntheticEcg {
  sampling_freq : Double
  samples : Array[Double]
  true_r_peaks : Array[Int32]
  true_rr_ms : Array[Double]
}

///|
/// Create a realistic default resting-ECG simulation configuration
/// (360 Hz, 60 s, 70 bpm, 0.10 Hz Mayer wave + 0.25 Hz RSA, clean or noisy).
pub fn EcgSimConfig::default(
  duration_sec~ : Double = 60.0,
  sampling_freq~ : Double = 360.0,
  mean_hr_bpm~ : Double = 70.0,
  lf_amp_ms~ : Double = 25.0,
  hf_amp_ms~ : Double = 35.0,
  baseline_wander_mv~ : Double = 0.0,
  powerline_mv~ : Double = 0.0,
  noise_std_mv~ : Double = 0.0,
  seed~ : UInt64 = 0x5EED1234CAFEBABEUL,
) -> EcgSimConfig {
  {
    sampling_freq,
    duration_sec,
    mean_hr_bpm,
    lf_amp_ms,
    lf_freq_hz: 0.10,
    hf_amp_ms,
    hf_freq_hz: 0.25,
    baseline_wander_mv,
    baseline_freq_hz: 0.20,
    powerline_mv,
    powerline_freq_hz: 50.0,
    noise_std_mv,
    seed,
  }
}

///|
/// Deterministic SplitMix64 PRNG for reproducible white Gaussian noise (Box-Muller).
priv struct Rng {
  mut state : UInt64
}

///|
fn Rng::new(seed : UInt64) -> Rng {
  { state: if seed == 0UL { 0x9E3779B97F4A7C15UL } else { seed }, }
}

///|
fn Rng::next_u64(self : Rng) -> UInt64 {
  self.state = self.state + 0x9E3779B97F4A7C15UL
  let mut z = self.state
  z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9UL
  z = (z ^ (z >> 27)) * 0x94D049BB133111EBUL
  z ^ (z >> 31)
}

///|
fn Rng::next_uniform(self : Rng) -> Double {
  let u = (self.next_u64() >> 11).to_double() / 9007199254740992.0
  if u <= 1.0e-15 {
    1.0e-15
  } else {
    u
  }
}

///|
fn Rng::next_gaussian(self : Rng) -> Double {
  let u1 = self.next_uniform()
  let u2 = self.next_uniform()
  let r = (-2.0 * @math.ln(u1)).sqrt()
  r * @math.cos(2.0 * @math.PI * u2)
}

///|
/// Generate a realistic HRV RR-interval tachogram (in ms) modulated by Mayer wave (LF)
/// and Respiratory Sinus Arrhythmia (HF) plus optional Gaussian jitter.
pub fn generate_rr_tachogram(
  duration_sec : Double,
  mean_hr_bpm~ : Double = 70.0,
  lf_amp_ms~ : Double = 25.0,
  lf_freq_hz~ : Double = 0.10,
  hf_amp_ms~ : Double = 35.0,
  hf_freq_hz~ : Double = 0.25,
  jitter_ms~ : Double = 0.0,
  seed~ : UInt64 = 42UL,
) -> Array[Double] {
  let mean_rr_ms = 60000.0 / mean_hr_bpm
  let rng = Rng::new(seed)
  let rrs : Array[Double] = []
  let mut t_sec = 0.0
  let two_pi = 2.0 * @math.PI
  while t_sec < duration_sec {
    let lf = lf_amp_ms * @math.sin(two_pi * lf_freq_hz * t_sec)
    let hf = hf_amp_ms * @math.sin(two_pi * hf_freq_hz * t_sec)
    let noise = if jitter_ms > 0.0 {
      jitter_ms * rng.next_gaussian()
    } else {
      0.0
    }
    let mut rr = mean_rr_ms + lf + hf + noise
    if rr < 300.0 {
      rr = 300.0
    } else if rr > 2000.0 {
      rr = 2000.0
    }
    rrs.push(rr)
    t_sec += rr / 1000.0
  }
  rrs
}

///|
fn gaussian(
  dt : Double,
  center : Double,
  width : Double,
  amp : Double,
) -> Double {
  let z = (dt - center) / width
  amp * @math.exp(-0.5 * z * z)
}

///|
/// Evaluate a single P-QRS-T cardiac complex (in mV) at offset `dt` seconds from the R-peak.
/// Morphology modeled after standard Lead II ECG (McSharry et al., IEEE TBME 2003).
pub fn pqrst_wave(dt_sec : Double) -> Double {
  // P wave (~160 ms before R), Q wave (~25 ms before R), sharp R peak (0 ms),
  // S wave (~28 ms after R), T wave (~260 ms after R).
  gaussian(dt_sec, -0.160, 0.025, 0.14) +
  gaussian(dt_sec, -0.024, 0.008, -0.15) +
  gaussian(dt_sec, 0.000, 0.009, 1.25) +
  gaussian(dt_sec, 0.026, 0.009, -0.28) +
  gaussian(dt_sec, 0.255, 0.048, 0.30)
}

///|
/// Synthesize a multi-beat clinical ECG recording with known exact R-peak indices,
/// controllable HRV spectral bands, baseline wander, 50/60 Hz interference, and noise.
pub fn generate_ecg(config : EcgSimConfig) -> SyntheticEcg {
  let fs = if config.sampling_freq > 0.0 { config.sampling_freq } else { 360.0 }
  let n_samples = @math.round(config.duration_sec * fs).to_int()
  let samples : Array[Double] = Array::make(n_samples, 0.0)
  let two_pi = 2.0 * @math.PI
  let rng = Rng::new(config.seed)

  // Schedule beat times starting at 0.5 s so the first P-QRS-T is never clipped
  let mean_rr = 60.0 / config.mean_hr_bpm
  let beat_times : Array[Double] = []
  let true_r_peaks : Array[Int32] = []
  let mut t_beat = 0.5
  while t_beat < config.duration_sec - 0.35 {
    let idx = @math.round(t_beat * fs).to_int()
    if idx >= 0 && idx < n_samples {
      beat_times.push(idx.to_double() / fs)
      true_r_peaks.push(idx)
    }
    let lf = config.lf_amp_ms /
      1000.0 *
      @math.sin(two_pi * config.lf_freq_hz * t_beat)
    let hf = config.hf_amp_ms /
      1000.0 *
      @math.sin(two_pi * config.hf_freq_hz * t_beat)
    let mut next_rr = mean_rr + lf + hf
    if next_rr < 0.35 {
      next_rr = 0.35
    }
    t_beat += next_rr
  }

  let true_rr_ms : Array[Double] = Array(
    capacity=if beat_times.length() > 1 { beat_times.length() - 1 } else { 0 },
  )
  for i = 1; i < beat_times.length(); i = i + 1 {
    true_rr_ms.push((beat_times[i] - beat_times[i - 1]) * 1000.0)
  }

  // Stamp each P-QRS-T beat within +/- 0.45 s window around its R-peak
  let half_win = @math.ceil(0.45 * fs).to_int()
  for b_idx = 0; b_idx < true_r_peaks.length(); b_idx = b_idx + 1 {
    let r_idx = true_r_peaks[b_idx]
    let r_t = beat_times[b_idx]
    let start = if r_idx - half_win > 0 { r_idx - half_win } else { 0 }
    let end = if r_idx + half_win < n_samples - 1 {
      r_idx + half_win
    } else {
      n_samples - 1
    }
    for i = start; i <= end; i = i + 1 {
      let dt = i.to_double() / fs - r_t
      samples[i] = samples[i] + pqrst_wave(dt)
    }
  }

  // Add optional baseline wander, powerline interference, and white Gaussian noise
  let has_bw = config.baseline_wander_mv != 0.0
  let has_pl = config.powerline_mv != 0.0
  let has_noise = config.noise_std_mv > 0.0
  if has_bw || has_pl || has_noise {
    for i = 0; i < n_samples; i = i + 1 {
      let t = i.to_double() / fs
      let mut add = 0.0
      if has_bw {
        add += config.baseline_wander_mv *
          @math.sin(two_pi * config.baseline_freq_hz * t)
      }
      if has_pl {
        add += config.powerline_mv *
          @math.sin(two_pi * config.powerline_freq_hz * t)
      }
      if has_noise {
        add += config.noise_std_mv * rng.next_gaussian()
      }
      samples[i] = samples[i] + add
    }
  }

  { sampling_freq: fs, samples, true_r_peaks, true_rr_ms, }
}
