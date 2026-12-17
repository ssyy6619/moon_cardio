///|
/// Standard clinical Frequency-Domain HRV metrics (ESC/NASPE Task Force 1996):
/// - VLF: 0.0033 – 0.04 Hz
/// - LF:  0.04   – 0.15 Hz
/// - HF:  0.15   – 0.40 Hz
#derive(Eq, Debug)
pub(all) struct FrequencyDomainMetrics {
  method_name : String
  vlf_ms2 : Double
  lf_ms2 : Double
  hf_ms2 : Double
  total_power_ms2 : Double
  lf_hf_ratio : Double
  lf_norm : Double
  hf_norm : Double
  vlf_peak_hz : Double
  lf_peak_hz : Double
  hf_peak_hz : Double
  psd : @dsp.PsdResult
}

///|
fn summarize_psd(
  method_name : String,
  psd : @dsp.PsdResult,
) -> FrequencyDomainMetrics {
  let vlf = @dsp.band_power(psd, 0.0033, 0.04)
  let lf = @dsp.band_power(psd, 0.04, 0.15)
  let hf = @dsp.band_power(psd, 0.15, 0.40)
  let total = vlf + lf + hf
  let lf_plus_hf = lf + hf
  let lf_hf = if hf > 1.0e-12 { lf / hf } else { 0.0 }
  let lf_norm = if lf_plus_hf > 1.0e-12 { 100.0 * lf / lf_plus_hf } else { 0.0 }
  let hf_norm = if lf_plus_hf > 1.0e-12 { 100.0 * hf / lf_plus_hf } else { 0.0 }
  let vlf_peak = @dsp.peak_frequency(psd, 0.0033, 0.04)
  let lf_peak = @dsp.peak_frequency(psd, 0.04, 0.15)
  let hf_peak = @dsp.peak_frequency(psd, 0.15, 0.40)
  {
    method_name,
    vlf_ms2: vlf,
    lf_ms2: lf,
    hf_ms2: hf,
    total_power_ms2: total,
    lf_hf_ratio: lf_hf,
    lf_norm,
    hf_norm,
    vlf_peak_hz: vlf_peak,
    lf_peak_hz: lf_peak,
    hf_peak_hz: hf_peak,
    psd,
  }
}

///|
/// Compute Frequency-Domain HRV metrics via natural cubic spline resampling (default 4 Hz)
/// followed by Hann-windowed Welch Power Spectral Density estimation.
pub fn compute_frequency_domain_welch(
  nn_ms : Array[Double],
  resample_fs~ : Double = 4.0,
) -> FrequencyDomainMetrics raise HrvError {
  if nn_ms.length() < 8 {
    raise InsufficientData(
      "compute_frequency_domain_welch requires at least 8 NN intervals, got \{nn_ms.length()}",
    )
  }
  let times = @dsp.rr_timestamps_sec(nn_ms)
  let uniform = @dsp.resample_cubic_spline(times, nn_ms, target_fs=resample_fs) catch {
    @dsp.InvalidParameter(msg) =>
      raise InsufficientData("resampling failed: \{msg}")
  }
  let n = uniform.values.length()
  let nperseg = if n >= 256 { 256 } else { n }
  let nfft = @dsp.next_power_of_two(
    if nperseg * 4 > 1024 {
      nperseg * 4
    } else {
      1024
    },
  )
  let psd = @dsp.welch_psd(uniform.values, resample_fs, nperseg~, nfft~) catch {
    @dsp.InvalidParameter(msg) =>
      raise InsufficientData("Welch PSD failed: \{msg}")
  }
  summarize_psd("Welch", psd)
}

///|
/// Compute Frequency-Domain HRV metrics directly on unevenly sampled NN intervals
/// via the Lomb-Scargle periodogram (no interpolation required).
pub fn compute_frequency_domain_lomb(
  nn_ms : Array[Double],
  num_freqs~ : Int32 = 512,
) -> FrequencyDomainMetrics raise HrvError {
  if nn_ms.length() < 8 {
    raise InsufficientData(
      "compute_frequency_domain_lomb requires at least 8 NN intervals, got \{nn_ms.length()}",
    )
  }
  let times = @dsp.rr_timestamps_sec(nn_ms)
  let psd = @dsp.lomb_scargle_psd(
    times,
    nn_ms,
    f_min_hz=0.0033,
    f_max_hz=0.50,
    num_freqs~,
  ) catch {
    @dsp.InvalidParameter(msg) =>
      raise InsufficientData("Lomb-Scargle PSD failed: \{msg}")
  }
  summarize_psd("Lomb-Scargle", psd)
}

///|
/// Compute Frequency-Domain HRV metrics via cubic spline resampling (default 4 Hz)
/// followed by parametric Burg Autoregressive AR(`order`, default 16) spectral estimation
/// (smooth high-resolution LF/HF peaks even on short 30–120 s segments).
pub fn compute_frequency_domain_ar(
  nn_ms : Array[Double],
  resample_fs~ : Double = 4.0,
  order~ : Int32 = 16,
  nfft~ : Int32 = 4096,
) -> FrequencyDomainMetrics raise HrvError {
  if nn_ms.length() < 8 {
    raise InsufficientData(
      "compute_frequency_domain_ar requires at least 8 NN intervals, got \{nn_ms.length()}",
    )
  }
  let times = @dsp.rr_timestamps_sec(nn_ms)
  let uniform = @dsp.resample_cubic_spline(times, nn_ms, target_fs=resample_fs) catch {
    @dsp.InvalidParameter(msg) =>
      raise InsufficientData("resampling failed: \{msg}")
  }
  let max_order = uniform.values.length() / 3
  let eff_order = if order <= max_order {
    order
  } else if max_order >= 2 {
    max_order
  } else {
    2
  }
  let psd = @dsp.burg_ar_psd(
    uniform.values,
    resample_fs,
    order=eff_order,
    nfft~,
  ) catch {
    @dsp.InvalidParameter(msg) =>
      raise InsufficientData("Burg AR PSD failed: \{msg}")
  }
  summarize_psd("Burg-AR(\{eff_order})", psd)
}
