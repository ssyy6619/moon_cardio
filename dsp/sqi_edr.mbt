///|
/// Categorical clinical ECG recording quality grade derived from multi-feature SQI.
#derive(Eq, Debug)
pub(all) enum SignalQualityGrade {
  Good
  Acceptable
  Poor
}

///|
/// Multi-feature ECG Signal Quality Index following Clifford et al. (Physiol. Meas., 2012):
/// - `kurtosis` (`kSQI`): clean QRS complexes exhibit high kurtosis (> 5.0); Gaussian noise ≈ 3.0.
/// - `qrs_power_ratio` (`pSQI`): ratio of QRS energy (5–15 Hz) to total ECG band (5–40 Hz).
/// - `baseline_power_ratio` (`basSQI`): ratio of useful ECG band (1–40 Hz) to (0–40 Hz).
/// - `flatline_ratio`: fraction of flat/saturated consecutive sample transitions.
#derive(Eq, Debug)
pub(all) struct EcgSqi {
  kurtosis : Double
  qrs_power_ratio : Double
  baseline_power_ratio : Double
  flatline_ratio : Double
  grade : SignalQualityGrade
}

///|
/// ECG-Derived Respiration (EDR) estimate computed from a single ECG lead
/// via beat-synchronized Lomb-Scargle spectral analysis over 0.10–0.50 Hz (6–30 breaths/min).
#derive(Eq, Debug)
pub(all) struct EdrEstimate {
  resp_rate_bpm : Double
  resp_freq_hz : Double
  spectral_purity : Double
  method_name : String
}

///|
/// Assess clinical signal quality (kSQI, pSQI, basSQI, flatline ratio) of an ECG recording.
pub fn assess_ecg_sqi(
  signal : Array[Double],
  fs : Double,
) -> EcgSqi raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  let n = signal.length()
  if n < 16 {
    raise InvalidParameter("assess_ecg_sqi requires at least 16 samples")
  }

  let mut mean = 0.0
  for x in signal {
    mean += x
  }
  mean /= n.to_double()

  let mut m2 = 0.0
  let mut m4 = 0.0
  let min_flat_run = {
    let r = @math.round(0.5 * fs).to_int()
    if r < 4 {
      4
    } else {
      r
    }
  }
  let mut flat_samples = 0
  let mut cur_run = 1
  for i = 0; i < n; i = i + 1 {
    let d = signal[i] - mean
    let d2 = d * d
    m2 += d2
    m4 += d2 * d2
    if i > 0 {
      if (signal[i] - signal[i - 1]).abs() < 1.0e-6 {
        cur_run += 1
      } else {
        if cur_run >= min_flat_run {
          flat_samples += cur_run
        }
        cur_run = 1
      }
    }
  }
  if cur_run >= min_flat_run {
    flat_samples += cur_run
  }
  let variance = m2 / n.to_double()
  let flatline_ratio = flat_samples.to_double() / n.to_double()

  if variance < 1.0e-12 || flatline_ratio > 0.50 {
    return {
      kurtosis: 0.0,
      qrs_power_ratio: 0.0,
      baseline_power_ratio: 0.0,
      flatline_ratio,
      grade: Poor,
    }
  }

  let kurtosis = m4 / n.to_double() / (variance * variance)

  // Compute Welch PSD for spectral SQIs
  let target_seg = @math.round(4.0 * fs).to_int()
  let nperseg = if target_seg < n { target_seg } else { n }
  let psd = welch_psd(signal, fs, nperseg~, nfft=next_power_of_two(nperseg))
  let nyq = 0.5 * fs
  let f40 = if 40.0 < nyq { 40.0 } else { nyq }
  let f15 = if 15.0 < f40 { 15.0 } else { f40 }

  let p_0_40 = band_power(psd, 0.0, f40)
  let p_1_40 = band_power(psd, 1.0, f40)
  let p_5_40 = band_power(psd, 5.0, f40)
  let p_5_15 = band_power(psd, 5.0, f15)

  let bas_sqi = if p_0_40 > 1.0e-15 { p_1_40 / p_0_40 } else { 0.0 }
  let p_sqi = if p_5_40 > 1.0e-15 { p_5_15 / p_5_40 } else { 0.0 }

  let grade : SignalQualityGrade = if flatline_ratio > 0.20 ||
    kurtosis < 3.5 ||
    bas_sqi < 0.45 ||
    p_sqi < 0.25 {
    Poor
  } else if kurtosis >= 5.0 && bas_sqi >= 0.75 && p_sqi >= 0.40 {
    Good
  } else {
    Acceptable
  }

  {
    kurtosis,
    qrs_power_ratio: p_sqi,
    baseline_power_ratio: bas_sqi,
    flatline_ratio,
    grade,
  }
}

///|
/// Estimate respiratory rate (in breaths per minute) from R-peak Respiratory Sinus Arrhythmia (RSA)
/// or QRS R-peak amplitude modulation (`use_amplitude=true`), using uneven-sampling Lomb-Scargle PSD
/// over `[min_resp_hz, max_resp_hz]` (default `0.10–0.50 Hz`, i.e., `6–30 breaths/min`).
pub fn estimate_respiration_rate(
  ecg : Array[Double],
  r_peaks : Array[Int32],
  fs : Double,
  use_amplitude~ : Bool = false,
  min_resp_hz~ : Double = 0.10,
  max_resp_hz~ : Double = 0.50,
) -> EdrEstimate raise DspError {
  if fs <= 0.0 {
    raise InvalidParameter("sampling frequency must be positive: \{fs}")
  }
  if r_peaks.length() < 8 {
    raise InvalidParameter(
      "estimate_respiration_rate requires at least 8 R-peaks, got \{r_peaks.length()}",
    )
  }

  let times : Array[Double] = []
  let series : Array[Double] = []
  let method_name = if use_amplitude {
    // R-peak peak-to-trough amplitude envelope (Moody et al. 1985)
    let half_w = @math.round(0.045 * fs).to_int()
    let n = ecg.length()
    for r in r_peaks {
      if r >= 0 && r < n {
        let lo = if r - half_w > 0 { r - half_w } else { 0 }
        let hi = if r + half_w < n - 1 { r + half_w } else { n - 1 }
        let mut min_v = ecg[r]
        for i = lo; i <= hi; i = i + 1 {
          if ecg[i] < min_v {
            min_v = ecg[i]
          }
        }
        times.push(r.to_double() / fs)
        series.push(ecg[r] - min_v)
      }
    }
    "EDR-Amplitude"
  } else {
    // Respiratory Sinus Arrhythmia (RSA) from cleaned beat-to-beat NN intervals
    let raw_rr = r_peaks_to_rr_ms(r_peaks, fs)
    let cleaned = clean_rr_intervals(raw_rr)
    let ts = rr_timestamps_sec(cleaned.nn_ms)
    for i = 0; i < cleaned.nn_ms.length(); i = i + 1 {
      times.push(ts[i])
      series.push(cleaned.nn_ms[i])
    }
    "EDR-RSA"
  }

  let psd = lomb_scargle_psd(
    times,
    series,
    f_min_hz=min_resp_hz,
    f_max_hz=max_resp_hz,
    num_freqs=256,
  )
  let resp_freq_hz = peak_frequency(psd, min_resp_hz, max_resp_hz)
  let total_band = band_power(psd, min_resp_hz, max_resp_hz)
  let narrow_lo = if resp_freq_hz - 0.03 > min_resp_hz {
    resp_freq_hz - 0.03
  } else {
    min_resp_hz
  }
  let narrow_hi = if resp_freq_hz + 0.03 < max_resp_hz {
    resp_freq_hz + 0.03
  } else {
    max_resp_hz
  }
  let peak_band = band_power(psd, narrow_lo, narrow_hi)
  let purity = if total_band > 1.0e-12 { peak_band / total_band } else { 0.0 }

  {
    resp_rate_bpm: resp_freq_hz * 60.0,
    resp_freq_hz,
    spectral_purity: purity,
    method_name,
  }
}
