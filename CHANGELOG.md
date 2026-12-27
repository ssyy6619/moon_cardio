# Changelog

All notable changes to `ssyy6619/moon_cardio` are documented in this file.

## [0.1.1] - 2026-12-27

### Added
- **Runnable Examples (`examples/`)**: Added reproducible sample fixtures (`examples/resting_rr.csv`, `examples/mitbih_100_10s.hea`, `examples/mitbih_100_10s.dat`) and step-by-step usage guide (`examples/README.md`).
- **Enhanced CLI (`cmd/main`)**: Added physiological simulation scenarios (`--scenario resting|stress|athletic|noisy`), direct wearable RR CSV analysis (`--rr <csv>`), `--version`, and dedicated CLI unit tests (`cmd/main/main_wbtest.mbt`).
- **Smart Tabular RR CSV Parser (`dsp`)**: Upgraded `parse_rr_csv` to detect multi-column wearable CSV headers (`timestamp_s,rr_ms`, `ibi_ms`, `nn_ms`) and headerless 2-column monotonic `(timestamp, rr)` exports while staying backward-compatible with flat RR lists.
- **Compliance & Packaging**: Added standard Apache-2.0 `NOTICE` file with explicit PhysioNet MIT-BIH Arrhythmia Database (ODC-By 1.0) attribution and `.moonignore` to exclude standalone GitHub Pages JS/HTML assets from `mooncakes.io` packages while keeping README SVG charts intact.
- **CI Build & Smoke Pipeline**: Expanded GitHub Actions across Linux, macOS, and Windows to explicitly run `moon check --deny-warn --target all`, `moon build --target all --release`, multi-target debug/release tests, and CLI smoke tests.

### Changed
- **MoonBit `v1.0.0-rc3` Compatibility**: Verified full codebase under `moonc v1.0.0-rc3`, refreshed all generated `.mbti` interface headers, rebuilt the browser workbench JS bundle (`docs/moon_cardio_web.js`), and removed unused scaffold templates.

## [0.1.0] - 2026-12-17

### Added
- **`web` & GitHub Pages Workbench**: Added `ssyy6619/moon_cardio/web` (`foreign_library` JS/ESM exports) and zero-backend interactive browser clinical workbench (`docs/index.html`) supporting real MIT-BIH 100/101/119 presets, configurable synthetic ECG lab, local drag-and-drop WFDB `.hea`/`.dat` offline decoding, and RR CSV paste.
- **`dsp` & `moon_cardio`**: Added `parse_rr_csv` and `analyze_rr_csv` supporting wearable CSV/text exports (mixed delimiters, `#` comments, headers, automatic seconds-to-milliseconds conversion).
- **`wfdb`**: Added full-duplex binary signal codecs for **WFDB Format 24** (24-bit signed LE) and **WFDB Format 32** (32-bit signed LE), plus `encode_format61` and `encode_format80`, making all six supported WFDB formats (`16`, `24`, `32`, `61`, `80`, `212`) bidirectional.
- **`wfdb`**: Added case-insensitive lead lookup (`RecordHeader::find_channel`, `SignalData::channel_by_name`) and `RecordHeader::duration_sec`.
- **`dsp`**: Added clinical **ECG Signal Quality Index (`assess_ecg_sqi`)** implementing kurtosis (`kSQI`), QRS spectral ratio (`pSQI`), baseline drift ratio (`basSQI`), and contiguous flatline-run detection with `Good`/`Acceptable`/`Poor` grading.
- **`dsp`**: Added **ECG-Derived Respiration (`estimate_respiration_rate`)** supporting both Respiratory Sinus Arrhythmia (`EDR-RSA`) and R-peak amplitude modulation (`EDR-Amplitude`) via uneven-sampling Lomb-Scargle spectral estimation.
- **`moon_cardio`**: Added `analyze_wfdb_lead` for direct lead-name analysis (e.g., `"MLII"`, `"V5"`).
- **`dsp`**: Added **P-Q-R-S-T morphological fiducial delineation (`delineate_ecg`)** computing median clinical `PR`, `QRS`, `QT`, Bazett `QTcB`, and Fridericia `QTcF` intervals with slope-based J-point detection (robust to ST depression/elevation) and beat-averaged morphology templates.
- **`dsp` & `hrv`**: Added FFT-accelerated **Burg Autoregressive AR(p)** parametric PSD (`fit_burg_ar`, `burg_ar_psd`, `compute_frequency_domain_ar`) and **Baevsky's Stress Index (`compute_stress_index`)**.
- **`viz`**: Added `render_tachogram_svg` (NN tachogram with ±1 SD band & ectopic markers) and `render_beat_template_svg` (beat-averaged P-QRS-T clinical waveform with interval summary).
- **`moon_cardio` & `cmd/main`**: Wired SQI, EDR, Morphology (`PR`/`QRS`/`QT`/`QTc`), Baevsky Stress Index, and Burg AR(16) into `CardioReport`, Markdown/JSON reports, `render_extended_svgs`, and CLI `--tachogram-svg` / `--beat-svg` flags.
- **Benchmarks**: Added `moon bench` suite (`cardio_bench_test.mbt`) covering Format 212 decode (`83.9 µs`), P-Q-R-S-T delineation (`74.5 µs`), zero-phase ECG cleaning + Pan-Tompkins QRS detection (`1.04 ms`), and full 180-second HRV pipeline throughput (`27.99 ms`).
- **Validation**: Expanded real PhysioNet MIT-BIH Arrhythmia Database regression tests to **Records 100, 101, and 119** (34/34 cardiologist-annotated beats including APC `A` and wide PVCs `V`, 100% Sensitivity & PPV).

### Initial Core Foundation (2026-12-12)
- Initial release of `ssyy6619/moon_cardio` across 6 modular pure-MoonBit packages (`wfdb`, `dsp`, `hrv`, `viz`, `synth`, and root facade + `cmd/main` CLI).
- PhysioNet WFDB `.hea` header parser/serializer, `.dat` Format 16/61/80/212 codecs with 16-bit checksum verification, and `.atr` MIT-BIH annotation binary codec.
- Zero-phase Butterworth & 50/60 Hz Notch IIR filters (`filtfilt`), Pan-Tompkins R-peak detector, Malik ectopic beat cleaning, natural cubic spline resampling, Radix-2 FFT, Welch PSD, and Lomb-Scargle periodogram.
- Full clinical HRV metrics: Time-Domain, Geometric (`HTI`/`TINN`), Frequency-Domain (Welch & Lomb-Scargle), and Nonlinear (`Poincaré SD1/SD2/CSI/CVI`, `SampEn`, `ApEn`, `DFA α1/α2`).
- Zero-dependency clinical SVG visualizers (`ecg_strip.svg`, `poincare.svg`, `psd.svg`) and Python/SciPy golden cross-validation test suite passing across `wasm`, `wasm-gc`, `js`, and `native`.
