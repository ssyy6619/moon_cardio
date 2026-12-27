///|
/// Runnable demonstration CLI for `ssyy6619/moon_cardio`.
///
/// Usage:
///   moon run cmd/main                                  # Default 120s WFDB Format 212 Markdown report
///   moon run cmd/main -- --json                        # Machine-readable JSON metrics
///   moon run cmd/main -- --scenario stress --json      # Sympathetic stress ECG simulation
///   moon run cmd/main -- --scenario athletic           # Vagal-dominant athletic ECG simulation
///   moon run cmd/main -- --scenario noisy              # Heavy artifact stress-test ECG simulation
///   moon run cmd/main -- --rr "812,825,840,..." --json # Direct wearable RR interval CSV analysis
///   moon run cmd/main -- --ecg-svg                     # Clinical 5mm/1mm grid ECG strip SVG
///   moon run cmd/main -- --poincare-svg                # Poincare SD1/SD2 ellipse SVG
///   moon run cmd/main -- --psd-svg                     # Shaded VLF/LF/HF PSD SVG
///   moon run cmd/main -- --tachogram-svg               # NN interval tachogram SVG
///   moon run cmd/main -- --beat-svg                    # Beat-averaged P-QRS-T morphology SVG

///|
const CLI_VERSION : String = "moon_cardio 0.1.1"

///|
fn cli_usage() -> String {
  let sb = StringBuilder()
  sb.write_string(
    "moon_cardio — Pure MoonBit Clinical ECG/WFDB & HRV CLI\n\n",
  )
  sb.write_string("Usage:\n")
  sb.write_string(
    "  moon run cmd/main [-- [OUTPUT_MODE] [--scenario NAME | --rr CSV]]\n\n",
  )
  sb.write_string("Output Modes:\n")
  sb.write_string("  --markdown       Clinical Markdown report (default)\n")
  sb.write_string("  --json           Structured JSON metrics\n")
  sb.write_string("  --ecg-svg        5mm/1mm clinical ECG rhythm strip SVG\n")
  sb.write_string(
    "  --poincare-svg   Poincare SD1/SD2 confidence ellipse SVG\n",
  )
  sb.write_string(
    "  --psd-svg        VLF/LF/HF shaded power spectral density SVG\n",
  )
  sb.write_string(
    "  --tachogram-svg  NN interval tachogram SVG (Mean +/- 1 SD)\n",
  )
  sb.write_string(
    "  --beat-svg       Beat-averaged P-QRS-T morphology template SVG\n\n",
  )
  sb.write_string("Input / Simulation Options:\n")
  sb.write_string(
    "  --scenario NAME  resting (default 120s WFDB-212) | stress | athletic | noisy\n",
  )
  sb.write_string(
    "  --rr CSV         Analyze custom RR intervals (CSV, newline, or comma-separated)\n",
  )
  sb.write_string("  -V, --version    Print version information\n")
  sb.write_string("  -h, --help       Show this help message\n")
  sb.to_string()
}

///|
fn run_simulated_ecg(
  record_name : String,
  cfg : @synth.EcgSimConfig,
) -> Result[(@cardio.CardioReport, String, String, String), String] {
  let ecg = @synth.generate_ecg(cfg)
  let report = @cardio.analyze_ecg(
    ecg.samples,
    ecg.sampling_freq,
    record_name~,
    powerline_hz=Some(50.0),
  ) catch {
    e => return Err("ECG analysis failed: \{debug(e)}")
  }
  let cleaned = @dsp.clean_ecg(
    ecg.samples,
    ecg.sampling_freq,
    powerline_hz=Some(50.0),
  ) catch {
    e => return Err("ECG filtering failed: \{debug(e)}")
  }
  let (ecg_svg, pc_svg, psd_svg) = @cardio.render_report_svgs(cleaned, report)
  Ok((report, ecg_svg, pc_svg, psd_svg))
}

///|
fn run_scenario(
  scenario : String,
) -> Result[(@cardio.CardioReport, String, String, String), String] {
  match scenario {
    "resting" | "default" => {
      let res = @cardio.run_synthetic_demo() catch {
        e => return Err("moon_cardio demo error: \{debug(e)}")
      }
      Ok(res)
    }
    "stress" =>
      run_simulated_ecg(
        "sim_stress_94bpm",
        @synth.EcgSimConfig::default(
          duration_sec=60.0,
          sampling_freq=360.0,
          mean_hr_bpm=94.0,
          lf_amp_ms=34.0,
          hf_amp_ms=10.0,
          baseline_wander_mv=0.15,
          powerline_mv=0.05,
          noise_std_mv=0.015,
          seed=20261221UL,
        ),
      )
    "athletic" =>
      run_simulated_ecg(
        "sim_athletic_54bpm",
        @synth.EcgSimConfig::default(
          duration_sec=60.0,
          sampling_freq=360.0,
          mean_hr_bpm=54.0,
          lf_amp_ms=22.0,
          hf_amp_ms=58.0,
          baseline_wander_mv=0.10,
          powerline_mv=0.03,
          noise_std_mv=0.01,
          seed=20261222UL,
        ),
      )
    "noisy" =>
      run_simulated_ecg(
        "sim_noisy_artifact",
        @synth.EcgSimConfig::default(
          duration_sec=60.0,
          sampling_freq=360.0,
          mean_hr_bpm=72.0,
          lf_amp_ms=25.0,
          hf_amp_ms=32.0,
          baseline_wander_mv=0.45,
          powerline_mv=0.12,
          noise_std_mv=0.04,
          seed=20261223UL,
        ),
      )
    _ =>
      Err(
        "unknown scenario: \{scenario} (expected: resting | stress | athletic | noisy)",
      )
  }
}

///|
fn run_cli(args : Array[String]) -> Result[String, String] {
  let mut mode = "--markdown"
  let mut scenario = "resting"
  let mut rr_csv : String? = None
  let mut i = 1
  while i < args.length() {
    match args[i] {
      "--help" | "-h" => return Ok(cli_usage())
      "--version" | "-V" => return Ok(CLI_VERSION)
      "--markdown"
      | "--json"
      | "--ecg-svg"
      | "--poincare-svg"
      | "--psd-svg"
      | "--tachogram-svg"
      | "--beat-svg" => mode = args[i]
      "--scenario" => {
        if i + 1 >= args.length() {
          return Err(
            "missing value for --scenario (expected: resting | stress | athletic | noisy)",
          )
        }
        scenario = args[i + 1]
        i += 1
      }
      "--rr" => {
        if i + 1 >= args.length() {
          return Err("missing CSV/list argument for --rr")
        }
        rr_csv = Some(args[i + 1])
        i += 1
      }
      unknown =>
        return Err(
          "unknown option: \{unknown}\nRun with `-- --help` to see supported options.",
        )
    }
    i += 1
  }
  match rr_csv {
    Some(csv_text) => {
      let report = @cardio.analyze_rr_csv(csv_text, record_name="cli_rr_input") catch {
        e => return Err("RR analysis failed: \{debug(e)}")
      }
      let pc_svg = @viz.render_poincare_svg(
        report.cleaned_rr.nn_ms,
        report.nonlinear,
        title="Poincare Plot — \{report.record_name}",
      )
      let psd_svg = @viz.render_psd_svg(
        report.freq_lomb,
        title="HRV Power Spectral Density — \{report.record_name}",
      )
      let (tacho_svg, _) = @cardio.render_extended_svgs(report)
      match mode {
        "--json" => Ok(report.to_json_string())
        "--poincare-svg" => Ok(pc_svg)
        "--psd-svg" => Ok(psd_svg)
        "--tachogram-svg" => Ok(tacho_svg)
        "--ecg-svg" | "--beat-svg" =>
          Err(
            "\{mode} requires an ECG waveform; use --scenario instead of --rr",
          )
        _ => Ok(report.to_markdown())
      }
    }
    None =>
      match run_scenario(scenario) {
        Err(msg) => Err(msg)
        Ok((report, ecg_svg, pc_svg, psd_svg)) => {
          let (tacho_svg, beat_svg) = @cardio.render_extended_svgs(report)
          match mode {
            "--json" => Ok(report.to_json_string())
            "--ecg-svg" => Ok(ecg_svg)
            "--poincare-svg" => Ok(pc_svg)
            "--psd-svg" => Ok(psd_svg)
            "--tachogram-svg" => Ok(tacho_svg)
            "--beat-svg" => Ok(beat_svg)
            _ =>
              Ok(
                report.to_markdown() +
                "\n---\nTip: pass `-- --json`, `-- --scenario stress`, `-- --rr \"812,825,...\"`, `-- --ecg-svg`, `-- --poincare-svg`, `-- --psd-svg`, `-- --tachogram-svg`, or `-- --beat-svg`.",
              )
          }
        }
      }
  }
}

///|
fn main {
  match run_cli(@env.args()) {
    Ok(out) => println(out)
    Err(msg) => println("Error: \{msg}")
  }
}
