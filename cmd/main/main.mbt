///|
/// Runnable demonstration CLI for `ssyy6619/moon_cardio`.
/// Synthesizes a 2-minute resting ECG with realistic baseline wander & 50 Hz noise,
/// round-trips it through PhysioNet WFDB Format 212 with checksum verification,
/// detects R-peaks via Pan-Tompkins, computes full clinical HRV metrics,
/// and prints the Markdown summary & JSON output.
///
/// Run via: `moon run cmd/main`
fn main {
  try {
    let (report, ecg_svg, pc_svg, psd_svg) = @cardio.run_synthetic_demo()
    println(report.to_markdown())
    println("## JSON Summary\n")
    println(report.to_json_string())
    println(
      "\nGenerated SVG assets: ecg=\{ecg_svg.length()} chars, poincare=\{pc_svg.length()} chars, psd=\{psd_svg.length()} chars.",
    )
  } catch {
    e => println("moon_cardio demo error: \{debug(e)}")
  }
}
