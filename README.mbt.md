# moon_cardio

[中文说明 (Chinese README)](./README_CN.md) · [**Live Interactive Browser Workbench (Zero-Backend)**](https://ssyy6619.github.io/moon_cardio/) · [**mooncakes.io Docs (`v0.1.1`)**](https://mooncakes.io/docs/ssyy6619/moon_cardio)

**Pure MoonBit biomedical ECG/WFDB format parser, Pan-Tompkins QRS detector, clinical Heart Rate Variability (HRV) engine, and SVG visualizer — zero external FFI dependencies, multi-target (`wasm`, `wasm-gc`, `js`, `native`).**

## Highlights

- **PhysioNet WFDB Standard Codec (`wfdb`)**: Full `.hea` header parser/serializer with case-insensitive lead lookup, bidirectional `.dat` binary signal decoders/encoders for **Format 16**, **Format 24**, **Format 32**, **Format 61**, **Format 80**, and **Format 212** (MIT-BIH 12-bit packed) with signed 16-bit checksum verification, plus **MIT-BIH `.atr`** annotation binary codec (including PDP-11 32-bit `SKIP`, `NUM`, `SUB`, `CHN`, and `AUX`).
- **Clinical ECG Signal Processing, Delineation & Quality (`dsp`)**: Bilinear-transform Butterworth LP/HP/BP & 50/60 Hz Notch IIR biquads, odd-reflection zero-phase `filtfilt`, Pan-Tompkins QRS/R-peak detector, **P-Q-R-S-T morphological delineation (`delineate_ecg`)** with `PR`/`QRS`/`QT`/`QTcB`/`QTcF` & beat-averaged templates, clinical **ECG Signal Quality Index (`assess_ecg_sqi`)**, **ECG-Derived Respiration (`estimate_respiration_rate`)**, Malik/median ectopic beat cleaning, `O(n)` natural cubic spline resampling, Radix-2 FFT, **Welch PSD**, **Lomb-Scargle PSD**, and FFT-accelerated **Burg AR(p)** parametric PSD.
- **Complete Clinical HRV Suite (`hrv`)**:
  - **Time-Domain, Geometric & Stress**: `MeanNN`, `SDNN`, `RMSSD`, `SDSD`, `NN50`/`pNN50`, `NN20`/`pNN20`, `CVNN`, `CVSD`, `MedianNN`, `MAD`, `IQR`, `HTI` (1/128 s histogram), `TINN`, and **Baevsky's Stress Index (`SI` / `√SI`)**.
  - **Frequency-Domain (3 Engines)**: `VLF` (0.0033–0.04 Hz), `LF` (0.04–0.15 Hz), `HF` (0.15–0.40 Hz), `Total Power`, `LF/HF`, `LFn`, `HFn`, peak frequencies — via **Welch PSD**, **Lomb-Scargle PSD**, and **Burg AR(16)**.
  - **Nonlinear**: Poincaré `SD1`/`SD2`/`SD1:SD2`/ellipse area/`CSI`/`CVI`, **Sample Entropy (`SampEn`)**, **Approximate Entropy (`ApEn`)**, and **Detrended Fluctuation Analysis (`DFA α1`, `DFA α2`)**.
- **Zero-Dependency Clinical SVG Charts (`viz`)**: Standard 5mm/1mm pink-grid ECG rhythm strip with R-peak markers, beat-averaged P-QRS-T morphology template with PR/QRS/QTc badge, NN interval tachogram with ±1 SD band & artifact markers, Poincaré scatter + 45° SD1/SD2 confidence ellipse, and shaded VLF/LF/HF PSD plots.
- **Cross-Validated Against Python / SciPy**: Filter coefficients match `scipy.signal.butter` to `< 1e-10`; Time-Domain, Poincaré, Sample Entropy, and DFA α1 match independent Python reference implementations to `< 1e-9`.

## Visual Output Gallery (Generated Directly by `moon_cardio`)

### Clinical ECG Rhythm Strip (5mm / 1mm Millimeter Paper Grid + Detected R-Peaks)

![ECG Rhythm Strip](./docs/assets/ecg_strip.svg)

### Beat-Averaged Morphology Template & NN Interval Tachogram

| Beat-Averaged P-QRS-T Template (`PR`/`QRS`/`QTc`) | NN Tachogram (`Mean ± 1 SD`) |
| :---: | :---: |
| ![Beat Template](./docs/assets/beat_template.svg) | ![NN Tachogram](./docs/assets/tachogram.svg) |

### Poincaré Plot & HRV Power Spectral Density (Lomb-Scargle)

| Poincaré Plot (`SD1` / `SD2` Ellipse) | HRV PSD (`VLF` / `LF` / `HF` Bands) |
| :---: | :---: |
| ![Poincaré Plot](./docs/assets/poincare.svg) | ![HRV PSD](./docs/assets/psd.svg) |

## Installation

Add `moon_cardio` to an existing MoonBit module (requires `moonc >= 1.0.0-rc3`):

```bash
moon add ssyy6619/moon_cardio
```

Or clone and build from source:

```bash
git clone https://github.com/ssyy6619/moon_cardio.git
cd moon_cardio
moon build --release
moon test --target wasm
```

## Quick Example (Verified Doctest)

```mbt check
///|
test "quick start: analyze RR intervals and generate report" {
  let rr = [
    812.0, 825.0, 840.0, 818.0, 795.0, 780.0, 792.0, 815.0, 838.0, 855.0, 848.0,
    820.0, 790.0, 775.0, 788.0, 810.0, 842.0, 868.0, 860.0, 830.0,
  ]
  let report = @moon_cardio.analyze_rr(rr, record_name="resting_demo")
  assert_eq(report.time_domain.count, 20)
  assert_true(report.time_domain.sdnn_ms > 20.0)
  assert_true(report.nonlinear.sd1_ms > 10.0)
  assert_true(report.to_markdown().contains("resting_demo"))
}
```

## Architecture

| Package | Responsibility |
| :--- | :--- |
| `ssyy6619/moon_cardio` | High-level facade (`analyze_ecg`, `analyze_rr`, `analyze_rr_csv`, `analyze_wfdb`, `analyze_wfdb_lead`, `render_report_svgs`, `render_extended_svgs`) |
| `ssyy6619/moon_cardio/wfdb` | PhysioNet WFDB `.hea`, `.dat` (bidirectional Format 16/24/32/61/80/212 + 16-bit checksums), `.atr` MIT-BIH binary annotations |
| `ssyy6619/moon_cardio/dsp` | Butterworth/Notch IIR biquads, zero-phase `filtfilt`, Pan-Tompkins QRS, P-Q-R-S-T delineation (`PR`/`QRS`/`QTc`), SQI, EDR, RR CSV & cleaning, cubic spline, FFT, Welch / Lomb-Scargle / Burg AR(p) PSD |
| `ssyy6619/moon_cardio/hrv` | Time-domain, Geometric (`HTI`/`TINN`), Baevsky Stress (`SI`/`√SI`), 3-engine Frequency-domain, Nonlinear (`SD1`/`SD2`, `SampEn`, `ApEn`, `DFA α1/α2`) |
| `ssyy6619/moon_cardio/viz` | Zero-dependency SVG ECG strip, Beat-Averaged Template, NN Tachogram, Poincaré plot, and PSD band visualization |
| `ssyy6619/moon_cardio/synth` | Synthetic P-QRS-T Lead II ECG and RSA tachogram generator with deterministic noise |
| `ssyy6619/moon_cardio/web` | MoonBit JS/ESM `foreign_library` powering the offline interactive browser workbench (`docs/index.html`) |
| `cmd/main` | Runnable CLI exporting Markdown reports, JSON summaries, and 5 clinical SVG charts |

## CLI Usage & Runnable Examples

See [`examples/README.md`](./examples/README.md) for sample datasets (`examples/resting_rr.csv`, `examples/mitbih_100_10s.{hea,dat}`) and full reproduction recipes.

```bash
# Run full synthetic WFDB Format 212 -> Pan-Tompkins -> HRV demo (Markdown output)
moon run cmd/main

# Export JSON metrics or compare physiological simulation scenarios
moon run cmd/main -- --json
moon run cmd/main -- --scenario stress --json
moon run cmd/main -- --scenario athletic
moon run cmd/main -- --scenario noisy

# Analyze wearable RR-interval CSV exports directly (supports timestamp_s,rr_ms)
moon run cmd/main -- --rr "$(cat examples/resting_rr.csv)" --json

# Export all five clinical SVG charts
moon run cmd/main -- --ecg-svg > ecg.svg
moon run cmd/main -- --poincare-svg > poincare.svg
moon run cmd/main -- --psd-svg > psd.svg
moon run cmd/main -- --tachogram-svg > tachogram.svg
moon run cmd/main -- --beat-svg > beat_template.svg

# Verify lint, formatting, builds, and multi-target tests
moon check --deny-warn --target all
moon build --release
moon test --target wasm
moon test --target wasm-gc
moon test --target js
```

## Numerical Validation Summary

| Component | Reference Baseline | Agreement |
| :--- | :--- | :--- |
| Real Clinical MIT-BIH Records 100, 101 & 119 (`wfdb` + `dsp`) | PhysioNet MIT-BIH `.dat`/`.atr` cardiologist beats (ODC-By 1.0, incl. `A` APC & wide `V` PVCs) | `34/34` (`100%` Sensitivity & PPV; `Good` SQI; PVCs flagged by RR cleaning) |
| Butterworth 2nd-order LP/HP (`dsp`) | `scipy.signal.butter` | `< 1e-10` coefficient error |
| Welch PSD & Burg AR(p) (`dsp`) | `scipy.signal.welch` / Parseval variance identity | Exact peak frequency; `< 1%` band power / `< 5%` Parseval diff |
| Time-Domain + Poincaré + SampEn + DFA (`hrv`) | Independent Python reference | `< 1e-9` absolute error |
| Pan-Tompkins QRS Detector (`dsp`) | Clean & noisy 360 Hz synthetic ECG | `100%` F1 clean (`< 3 ms` MAE); `> 98%` F1 under baseline wander + 50 Hz hum + Gaussian noise |

## WebAssembly Benchmarks (`moon bench --target wasm`)

| Benchmark | Workload | Mean Time |
| :--- | :--- | ---: |
| `delineate_ecg_30s_360hz` | P-Q-R-S-T delineation + PR/QRS/QT/QTc + beat template (30s @ 360 Hz) | `74.5 µs` |
| `wfdb_decode_format212_30s` | Decode 10,800 Format 212 samples + 16-bit checksum | `83.9 µs` |
| `pan_tompkins_30s_360hz` | Zero-phase bandpass + 50 Hz notch + Pan-Tompkins QRS (30s @ 360 Hz) | `1.04 ms` |
| `analyze_rr_180s_full_hrv` | Full 3-min HRV (Time + Stress + Welch + Lomb-Scargle + Burg AR(16) + Nonlinear) | `27.99 ms` |

## References

- PhysioNet WFDB Applications Guide & MIT-BIH Signal/Annotation Format Specifications
- Pan, J., & Tompkins, W. J. (1985). *A Real-Time QRS Detection Algorithm*. IEEE Trans. Biomed. Eng.
- Task Force of ESC & NASPE (1996). *Heart Rate Variability: Standards of Measurement, Physiological Interpretation, and Clinical Use*.
- Brennan, M., Palaniswami, M., & Kamen, P. (2001). *Do Existing Measures of Poincaré Plot Geometry Reflect Nonlinear Features of Heart Rate Variability?* IEEE TBME.
- Richman, J. S., & Moorman, J. R. (2000). *Physiological Time-Series Analysis Using Approximate Entropy and Sample Entropy*. Am. J. Physiol.
- Peng, C. K. et al. (1995). *Quantification of Scaling Exponents and Crossover Phenomena in Nonstationary Heartbeat Time Series*. Chaos.

## License & Data Attribution

- **Source Code**: Original pure-MoonBit implementation licensed under the [Apache License 2.0](./LICENSE).
- **Clinical Test Data**: Embedded 10-second clinical ECG excerpts from PhysioNet MIT-BIH Arrhythmia Database Records 100, 101, and 119 are used under the **Open Data Commons Attribution License v1.0 (ODC-By 1.0)** — see [NOTICE](./NOTICE) for full citations and attributions.
