# Runnable Examples for `moon_cardio`

This directory contains ready-to-use clinical and wearable sample inputs for reproducing `moon_cardio` via the CLI, the MoonBit library API, or the [Live Browser Workbench](https://ssyy6619.github.io/moon_cardio/).

## Included Sample Files

| File | Description | License / Attribution |
| :--- | :--- | :--- |
| `resting_rr.csv` | 60-beat resting wearable RR-interval CSV with comments, header, and one ectopic artifact (`1385.0 ms`) | Apache-2.0 (synthetic sample) |
| `mitbih_100_10s.hea` & `mitbih_100_10s.dat` | First 10 seconds (3,600 samples @ 360 Hz, Format 212) of PhysioNet MIT-BIH Arrhythmia Database Record 100 (`MLII` + `V5`) | ODC-By 1.0 (see [NOTICE](../NOTICE)) |

## 1. Run Built-In CLI Scenarios

```bash
# Default 120-second WFDB Format 212 -> Pan-Tompkins -> Full Clinical HRV report (Markdown)
moon run cmd/main

# Structured JSON output
moon run cmd/main -- --json

# Compare physiological states (sympathetic stress vs. athletic vagal tone vs. noisy artifact)
moon run cmd/main -- --scenario stress --json
moon run cmd/main -- --scenario athletic
moon run cmd/main -- --scenario noisy

# Export all five clinical SVG charts
moon run cmd/main -- --ecg-svg > ecg_strip.svg
moon run cmd/main -- --beat-svg > beat_template.svg
moon run cmd/main -- --tachogram-svg > tachogram.svg
moon run cmd/main -- --poincare-svg > poincare.svg
moon run cmd/main -- --psd-svg > psd.svg
```

## 2. Analyze `examples/resting_rr.csv` via CLI

**Linux / macOS (bash/zsh):**
```bash
moon run cmd/main -- --rr "$(cat examples/resting_rr.csv)"
moon run cmd/main -- --rr "$(cat examples/resting_rr.csv)" --json
moon run cmd/main -- --rr "$(cat examples/resting_rr.csv)" --poincare-svg > resting_poincare.svg
```

**Windows PowerShell:**
```powershell
moon run cmd/main -- --rr (Get-Content -Raw examples/resting_rr.csv)
moon run cmd/main -- --rr (Get-Content -Raw examples/resting_rr.csv) --json
```

## 3. Analyze Real MIT-BIH Record 100 (`mitbih_100_10s.hea` + `.dat`) Offline in Browser

1. Open the zero-backend interactive workbench: https://ssyy6619.github.io/moon_cardio/
2. Switch to the **Local WFDB Upload** tab and drop `examples/mitbih_100_10s.hea` and `examples/mitbih_100_10s.dat`.
3. `moon_cardio` decodes Format 212 locally in your browser, verifies the 16-bit WFDB sample checksum, runs Pan-Tompkins QRS detection + P-Q-R-S-T delineation + SQI, and renders all five SVG charts with zero server uploads.
