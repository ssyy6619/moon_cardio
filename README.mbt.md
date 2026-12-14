# moon_cardio

[中文说明 (Chinese README)](./README_CN.md)

**Pure MoonBit biomedical ECG/WFDB format parser, Pan-Tompkins QRS detector, clinical Heart Rate Variability (HRV) engine, and SVG visualizer — zero external FFI dependencies, multi-target (`wasm`, `wasm-gc`, `js`, `native`).**

## Highlights

- **PhysioNet WFDB Standard Codec (`wfdb`)**: Full `.hea` header parser/serializer with case-insensitive lead lookup, bidirectional `.dat` binary signal decoders/encoders for **Format 16**, **Format 24**, **Format 32**, **Format 61**, **Format 80**, and **Format 212** (MIT-BIH 12-bit packed) with signed 16-bit checksum verification, plus **MIT-BIH `.atr`** annotation binary codec (including PDP-11 32-bit `SKIP`, `NUM`, `SUB`, `CHN`, and `AUX`).
- **Clinical ECG Signal Processing (`dsp`)**: Bilinear-transform Butterworth LP/HP/BP & 50/60 Hz Notch IIR biquads, odd-reflection zero-phase `filtfilt`, Pan-Tompkins QRS/R-peak detector, clinical **ECG Signal Quality Index (`assess_ecg_sqi`)**, **ECG-Derived Respiration (`estimate_respiration_rate`)**, Malik/median ectopic beat cleaning, $O(n)$ natural cubic spline resampling, Radix-2 FFT, Welch PSD, and uneven-sampling Lomb-Scargle periodogram.
- **Complete Clinical HRV Suite (`hrv`)**:
  - **Time-Domain & Geometric**: `MeanNN`, `SDNN`, `RMSSD`, `SDSD`, `NN50`/`pNN50`, `NN20`/`pNN20`, `CVNN`, `CVSD`, `MedianNN`, `MAD`, `IQR`, `HTI` (1/128 s histogram), `TINN`.
  - **Frequency-Domain**: `VLF` (0.0033–0.04 Hz), `LF` (0.04–0.15 Hz), `HF` (0.15–0.40 Hz), `Total Power`, `LF/HF`, `LFn`, `HFn`, peak frequencies — via both **Welch PSD** and **Lomb-Scargle PSD**.
  - **Nonlinear**: Poincaré `SD1`/`SD2`/`SD1:SD2`/ellipse area/`CSI`/`CVI`, **Sample Entropy (`SampEn`)**, **Approximate Entropy (`ApEn`)**, and **Detrended Fluctuation Analysis (`DFA α1`, `DFA α2`)**.
- **Zero-Dependency Clinical SVG Charts (`viz`)**: Standard 5mm/1mm pink-grid ECG rhythm strip with R-peak markers, Poincaré scatter + 45° SD1/SD2 confidence ellipse, and shaded VLF/LF/HF PSD plots.
- **Cross-Validated Against Python / SciPy**: Filter coefficients match `scipy.signal.butter` to $< 10^{-10}$; Time-Domain, Poincaré, Sample Entropy, and DFA α1 match independent Python reference implementations to $< 10^{-9}$.

## Visual Output Gallery (Generated Directly by `moon_cardio`)

### Clinical ECG Rhythm Strip (5mm / 1mm Millimeter Paper Grid + Detected R-Peaks)

![ECG Rhythm Strip](./docs/assets/ecg_strip.svg)

### Poincaré Plot & HRV Power Spectral Density (Lomb-Scargle)

| Poincaré Plot (`SD1` / `SD2` Ellipse) | HRV PSD (`VLF` / `LF` / `HF` Bands) |
| :---: | :---: |
| ![Poincaré Plot](./docs/assets/poincare.svg) | ![HRV PSD](./docs/assets/psd.svg) |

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
| `ssyy6619/moon_cardio` | High-level facade (`analyze_ecg`, `analyze_rr`, `analyze_wfdb`, `render_report_svgs`, Markdown/JSON reports) |
| `ssyy6619/moon_cardio/wfdb` | PhysioNet WFDB `.hea`, `.dat` (Format 16/61/80/212 + 16-bit checksums), `.atr` MIT-BIH binary annotations |
| `ssyy6619/moon_cardio/dsp` | Butterworth/Notch IIR biquads, zero-phase `filtfilt`, Pan-Tompkins QRS detector, RR cleaning, cubic spline, FFT, Welch & Lomb-Scargle PSD |
| `ssyy6619/moon_cardio/hrv` | Time-domain, Geometric (`HTI`/`TINN`), Frequency-domain (Welch & Lomb-Scargle), Nonlinear (`SD1`/`SD2`, `SampEn`, `ApEn`, `DFA α1/α2`) |
| `ssyy6619/moon_cardio/viz` | Zero-dependency SVG ECG strip, Poincaré plot, and PSD band visualization |
| `ssyy6619/moon_cardio/synth` | Synthetic P-QRS-T Lead II ECG and RSA tachogram generator with deterministic noise |
| `cmd/main` | Runnable CLI exporting Markdown reports, JSON summaries, and SVG charts |

## CLI Usage

```bash
# Run full synthetic WFDB Format 212 -> Pan-Tompkins -> HRV demo (Markdown output)
moon run cmd/main

# Export JSON metrics
moon run cmd/main -- --json

# Export clinical SVG charts
moon run cmd/main -- --ecg-svg > ecg.svg
moon run cmd/main -- --poincare-svg > poincare.svg
moon run cmd/main -- --psd-svg > psd.svg

# Verify lint, formatting, and multi-target tests
moon check --deny-warn
moon test --target wasm
moon test --target wasm-gc
moon test --target js
```

## Numerical Validation Summary

| Component | Reference Baseline | Agreement |
| :--- | :--- | :--- |
| Real Clinical MIT-BIH Record 100 (`wfdb` + `dsp`) | PhysioNet MIT-BIH `.dat`/`.atr` cardiologist beats (ODC-By 1.0) | `13/13` (`100%` Sensitivity & PPV, `< 10 ms` MAE, `Good` SQI) |
| Butterworth 2nd-order LP/HP (`dsp`) | `scipy.signal.butter` | `< 1e-10` coefficient error |
| Welch PSD (`dsp`) | `scipy.signal.welch` (Hann, 50% overlap) | Exact peak frequency; `< 1%` band power diff |
| Time-Domain + Poincaré + SampEn + DFA (`hrv`) | Independent Python reference | `< 1e-9` absolute error |
| Pan-Tompkins QRS Detector (`dsp`) | Clean & noisy 360 Hz synthetic ECG | `100%` F1 clean (`< 3 ms` MAE); `> 98%` F1 under baseline wander + 50 Hz hum + Gaussian noise |

## WebAssembly Benchmarks (`moon bench --target wasm`)

| Benchmark | Workload | Mean Time |
| :--- | :--- | ---: |
| `wfdb_decode_format212_30s` | Decode 10,800 Format 212 samples + 16-bit checksum | `105.5 µs` |
| `pan_tompkins_30s_360hz` | Zero-phase bandpass + 50 Hz notch + Pan-Tompkins QRS (30s @ 360 Hz) | `1.35 ms` |
| `analyze_rr_180s_full_hrv` | Full 3-min HRV (Time + HTI/TINN + Welch + 512-bin Lomb-Scargle + Nonlinear) | `33.68 ms` |

## References

- PhysioNet WFDB Applications Guide & MIT-BIH Signal/Annotation Format Specifications
- Pan, J., & Tompkins, W. J. (1985). *A Real-Time QRS Detection Algorithm*. IEEE Trans. Biomed. Eng.
- Task Force of ESC & NASPE (1996). *Heart Rate Variability: Standards of Measurement, Physiological Interpretation, and Clinical Use*.
- Brennan, M., Palaniswami, M., & Kamen, P. (2001). *Do Existing Measures of Poincaré Plot Geometry Reflect Nonlinear Features of Heart Rate Variability?* IEEE TBME.
- Richman, J. S., & Moorman, J. R. (2000). *Physiological Time-Series Analysis Using Approximate Entropy and Sample Entropy*. Am. J. Physiol.
- Peng, C. K. et al. (1995). *Quantification of Scaling Exponents and Crossover Phenomena in Nonstationary Heartbeat Time Series*. Chaos.

## License

Licensed under the [Apache License 2.0](./LICENSE).
