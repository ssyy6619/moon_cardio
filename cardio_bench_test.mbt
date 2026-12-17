///|
test "bench: WFDB Format 212 decode (10,800 samples / 30s @ 360Hz)" (
  b : @bench.T,
) {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(duration_sec=30.0, sampling_freq=360.0),
  )
  let (hdr, dat) = @wfdb.encode_record(
    "bench212",
    ecg.sampling_freq,
    [ecg.samples],
    format=212,
    gain=200.0,
    baseline=1024,
  )
  b.bench(name="wfdb_decode_format212_30s", fn() {
    let decoded = try! @wfdb.decode_signals(hdr, dat, verify_checksum=true)
    b.keep(decoded.digital[0].length())
  })
}

///|
test "bench: ECG clean + Pan-Tompkins QRS detection (30s @ 360Hz)" (
  b : @bench.T,
) {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(
      duration_sec=30.0,
      sampling_freq=360.0,
      baseline_wander_mv=0.25,
      powerline_mv=0.08,
      noise_std_mv=0.03,
    ),
  )
  b.bench(name="pan_tompkins_30s_360hz", fn() {
    let cleaned = try! @dsp.clean_ecg(
      ecg.samples,
      ecg.sampling_freq,
      powerline_hz=Some(50.0),
    )
    let peaks = try! @dsp.detect_r_peaks_pan_tompkins(
      cleaned,
      ecg.sampling_freq,
    )
    b.keep(peaks.length())
  })
}

///|
test "bench: full HRV analysis pipeline (180s tachogram: Time + Stress + Welch + Lomb + Burg AR + Nonlinear)" (
  b : @bench.T,
) {
  let rr = @synth.generate_rr_tachogram(180.0, mean_hr_bpm=70.0)
  b.bench(name="analyze_rr_180s_full_hrv", fn() {
    let rep = try! @moon_cardio.analyze_rr(rr, record_name="bench_hrv")
    b.keep(rep.time_domain.sdnn_ms + rep.nonlinear.sample_entropy)
  })
}

///|
test "bench: P-Q-R-S-T morphological delineation (30s @ 360Hz)" (b : @bench.T) {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(duration_sec=30.0, sampling_freq=360.0),
  )
  let peaks = @dsp.detect_r_peaks_pan_tompkins(ecg.samples, ecg.sampling_freq)
  b.bench(name="delineate_ecg_30s_360hz", fn() {
    let morph = try! @dsp.delineate_ecg(ecg.samples, peaks, ecg.sampling_freq)
    b.keep(morph.qtc_bazett_ms)
  })
}
