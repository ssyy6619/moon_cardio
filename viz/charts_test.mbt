///|
test "SVG charts generate valid XML markup with expected clinical elements" {
  let ecg = @synth.generate_ecg(
    @synth.EcgSimConfig::default(duration_sec=30.0, sampling_freq=360.0),
  )
  let peaks = @dsp.detect_r_peaks_pan_tompkins(ecg.samples, ecg.sampling_freq)
  let ecg_svg = @viz.render_ecg_strip_svg(
    ecg.samples,
    ecg.sampling_freq,
    peaks,
    start_sec=0.0,
    duration_sec=5.0,
  )
  assert_true(ecg_svg.has_prefix("<svg "))
  assert_true(ecg_svg.contains("</svg>"))
  assert_true(ecg_svg.contains("<polyline "))
  assert_true(ecg_svg.contains("<circle "))

  let rr = @dsp.r_peaks_to_rr_ms(peaks, ecg.sampling_freq)
  let nl = @hrv.compute_nonlinear(rr)
  let pc_svg = @viz.render_poincare_svg(rr, nl)
  assert_true(pc_svg.has_prefix("<svg "))
  assert_true(pc_svg.contains("<ellipse "))
  assert_true(pc_svg.contains("SD1="))

  let freq = @hrv.compute_frequency_domain_lomb(rr)
  let psd_svg = @viz.render_psd_svg(freq)
  assert_true(psd_svg.has_prefix("<svg "))
  assert_true(psd_svg.contains("<polygon "))
  assert_true(psd_svg.contains("LF/HF="))

  let tacho_svg = @viz.render_tachogram_svg(rr, rejected_indices=[2])
  assert_true(tacho_svg.has_prefix("<svg "))
  assert_true(tacho_svg.contains("<polyline "))
  assert_true(tacho_svg.contains("<circle "))
  assert_true(tacho_svg.contains("SDNN="))

  let morph = @dsp.delineate_ecg(ecg.samples, peaks, ecg.sampling_freq)
  let beat_svg = @viz.render_beat_template_svg(morph)
  assert_true(beat_svg.has_prefix("<svg "))
  assert_true(beat_svg.contains("QTcB="))
  assert_true(beat_svg.contains("<polyline "))
}
