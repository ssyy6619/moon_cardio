///|
/// Runnable demonstration CLI for `ssyy6619/moon_cardio`.
///
/// Usage:
///   moon run cmd/main                  # Print Markdown clinical ECG & HRV report
///   moon run cmd/main -- --json        # Print machine-readable JSON metrics
///   moon run cmd/main -- --ecg-svg     # Emit clinical 5mm/1mm grid ECG strip SVG
///   moon run cmd/main -- --poincare-svg # Emit Poincare SD1/SD2 ellipse SVG
///   moon run cmd/main -- --psd-svg     # Emit shaded VLF/LF/HF PSD SVG
///   moon run cmd/main -- --tachogram-svg # Emit NN interval tachogram SVG
///   moon run cmd/main -- --beat-svg    # Emit beat-averaged P-QRS-T morphology SVG
fn main {
  let args = @env.args()
  let mode = if args.length() >= 2 { args[1] } else { "--markdown" }
  try {
    let (report, ecg_svg, pc_svg, psd_svg) = @cardio.run_synthetic_demo()
    let (tacho_svg, beat_svg) = @cardio.render_extended_svgs(report)
    match mode {
      "--json" => println(report.to_json_string())
      "--ecg-svg" => println(ecg_svg)
      "--poincare-svg" => println(pc_svg)
      "--psd-svg" => println(psd_svg)
      "--tachogram-svg" => println(tacho_svg)
      "--beat-svg" => println(beat_svg)
      "--help" | "-h" =>
        println(
          "Usage: moon run cmd/main [-- --markdown | --json | --ecg-svg | --poincare-svg | --psd-svg | --tachogram-svg | --beat-svg]",
        )
      _ => {
        println(report.to_markdown())
        println(
          "\n---\nTip: pass `-- --json`, `-- --ecg-svg`, `-- --poincare-svg`, `-- --psd-svg`, `-- --tachogram-svg`, or `-- --beat-svg`.",
        )
      }
    }
  } catch {
    e => println("moon_cardio demo error: \{debug(e)}")
  }
}
