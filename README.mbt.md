# moon_cardio

[中文说明 (Chinese README)](./README_CN.md)

**Pure MoonBit biomedical ECG/WFDB parser, QRS detector, and clinical Heart Rate Variability (HRV) analysis engine — zero FFI, multi-target (`wasm`, `wasm-gc`, `js`, `native`).**

## Why `moon_cardio`?

Biomedical physiological signal processing (ECG, PPG, RR tachograms, PhysioNet WFDB datasets) traditionally relies on heavy C/Python stacks (`wfdb`, `NeuroKit2`, `SciPy`). `moon_cardio` brings a clean, specification-compliant, zero-dependency implementation to the MoonBit ecosystem that compiles seamlessly to WebAssembly, JavaScript, and Native binaries.

## Architecture & Package Roadmap

| Package | Responsibility | Status |
| :--- | :--- | :--- |
| `ssyy6619/moon_cardio/wfdb` | PhysioNet WFDB `.hea` header, `.dat` (Format 16 & Format 212) signal codec with 16-bit checksum verification, `.atr` MIT-BIH annotation binary codec | Milestone 1 (In Progress) |
| `ssyy6619/moon_cardio/dsp` | Zero-phase Butterworth IIR filters (`filtfilt`), 50/60 Hz Notch filter, Pan-Tompkins R-peak detector, RR artifact filtering, Radix-2 FFT, Welch PSD & Lomb-Scargle periodogram | Milestone 2 (Planned) |
| `ssyy6619/moon_cardio/hrv` | Clinical HRV engine: Time-domain (`SDNN`, `RMSSD`, `pNN50`, `HTI`, `TINN`), Frequency-domain (`VLF`/`LF`/`HF`, `LF/HF`), Nonlinear (`Poincaré SD1/SD2`, `SampEn`, `ApEn`, `DFA α1/α2`), JSON & Markdown reports | Milestone 3 (Planned) |
| `ssyy6619/moon_cardio/viz` | Zero-dependency SVG clinical ECG strip chart (5mm/1mm grid), Poincaré scatter/ellipse plot, and HRV PSD band plot | Milestone 4 (Planned) |
| `ssyy6619/moon_cardio/synth` | Synthetic P-QRS-T ECG & RSA tachogram generator for reproducible demos, benchmarks, and accuracy testing | Milestone 4 (Planned) |
| `ssyy6619/moon_cardio` | Unified end-to-end facade (`analyze_ecg`, `analyze_rr`, `analyze_wfdb`) & runnable CLI (`cmd/main`) | Milestone 4 (Planned) |

## Quick Start

```bash
# Type-check with warnings denied
moon check --deny-warn

# Run tests across targets
moon test --target all

# Run the demo CLI
moon run cmd/main
```

## Clinical & Technical References

- PhysioNet WFDB Applications Guide & Signal/Annotation Format Specifications (Format 16, Format 212, MIT-BIH `.hea` / `.atr`)
- Pan, J., & Tompkins, W. J. (1985). *A Real-Time QRS Detection Algorithm*. IEEE Trans. Biomed. Eng.
- Task Force of the European Society of Cardiology & NASPE (1996). *Heart Rate Variability: Standards of Measurement, Physiological Interpretation, and Clinical Use*.
- Shaffer, F., & Ginsberg, J. P. (2017). *An Overview of Heart Rate Variability Metrics and Norms*. Frontiers in Public Health.

## License

Licensed under the [Apache License 2.0](./LICENSE).
