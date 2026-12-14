# moon_cardio

[English README](./README.md)

**纯 MoonBit 零依赖生物医学心电（WFDB/ECG）格式解析、Pan-Tompkins QRS 检测、临床心率变异性（HRV）分析引擎与 SVG 图表库，原生支持 `wasm` / `wasm-gc` / `js` / `native` 多后端。**

## 核心特性

- **PhysioNet WFDB 标准二进制编解码 (`wfdb`)**：完整支持 `.hea` 头文件解析/序列化与导联按名查找、`.dat` 双向波形编解码（**Format 16 / 24 / 32 / 61 / 80** 及 MIT-BIH 经典 12-bit 压缩格式 **Format 212**）与 16-bit 校验和校验，以及 **MIT-BIH `.atr`** 标注文件编解码（支持 PDP-11 32-bit `SKIP`、`NUM`、`SUB`、`CHN`、`AUX`）。
- **心电数字信号处理、质量评估与呼吸率 (`dsp`)**：双线性变换 Butterworth 低/高/带通与 50/60 Hz 陷波器、奇对称零相位 `filtfilt`、完整 Pan-Tompkins R 波检测、临床 **心电信号质量指数 (`assess_ecg_sqi`)**、**心电衍生呼吸率 (`estimate_respiration_rate` EDR-RSA / EDR-Amplitude)**、Malik 异位心拍清洗、自然三次样条重采样、基 2 FFT、Welch PSD 与 Lomb-Scargle 周期图。
- **临床全套 HRV 指标引擎 (`hrv`)**：
  - **时域与几何指标**：`MeanNN`、`SDNN`、`RMSSD`、`SDSD`、`NN50`/`pNN50`、`NN20`/`pNN20`、`CVNN`、`CVSD`、`MedianNN`、`MAD`、`IQR`、`HTI`（1/128 秒标准直方图）、`TINN`。
  - **频域指标**：同时提供 **Welch PSD** 与 **Lomb-Scargle PSD** 两种方法，计算 `VLF`（0.0033–0.04 Hz）、`LF`（0.04–0.15 Hz）、`HF`（0.15–0.40 Hz）、总功率、`LF/HF`、`LFn`/`HFn` 与主峰频率。
  - **非线性指标**：Poincaré 散点几何（`SD1`、`SD2`、`SD1/SD2`、椭圆面积、`CSI`、`CVI`）、**样本熵 (`SampEn`)**、**近似熵 (`ApEn`)** 与 **去趋势波动分析 (`DFA α1`、`DFA α2`)**。
- **零依赖临床 SVG 可视化 (`viz`)**：直接生成标准心电图纸（5mm/1mm 粉色网格 + R 波标注）波形图、Poincaré 散点与 45° 置信椭圆图、以及 VLF/LF/HF 分色功率谱图。
- **Python / SciPy 黄金数值交叉验证**：Butterworth 滤波器系数与 `scipy.signal.butter` 误差 `< 1e-10`；时域、Poincaré、样本熵与 DFA α1 与独立 Python 参考实现误差 `< 1e-9`。

## 可视化输出示例（由 `moon_cardio` 编译产物直接生成）

### 临床标准心电图（5mm / 1mm 网格 + Pan-Tompkins 检测 R 波）

![ECG Rhythm Strip](./docs/assets/ecg_strip.svg)

### Poincaré 散点图 & HRV 功率谱图（Lomb-Scargle）

| Poincaré 散点与置信椭圆 | HRV 分频段功率谱 |
| :---: | :---: |
| ![Poincaré Plot](./docs/assets/poincare.svg) | ![HRV PSD](./docs/assets/psd.svg) |

## 模块架构

| 子包 | 核心职责 |
| :--- | :--- |
| `ssyy6619/moon_cardio` | 顶层端到端分析 API（`analyze_ecg`、`analyze_rr`、`analyze_wfdb`、`render_report_svgs`、Markdown/JSON 报告） |
| `ssyy6619/moon_cardio/wfdb` | PhysioNet WFDB `.hea`、`.dat`（Format 16/61/80/212 + 校验和）、`.atr` 标注二进制编解码 |
| `ssyy6619/moon_cardio/dsp` | Butterworth/Notch IIR 滤波、零相位 `filtfilt`、Pan-Tompkins R 波检测、RR 清洗、三次样条、FFT、Welch & Lomb-Scargle PSD |
| `ssyy6619/moon_cardio/hrv` | 时域、几何（`HTI`/`TINN`）、频域（Welch & Lomb-Scargle）与非线性（`SD1`/`SD2`、`SampEn`、`ApEn`、`DFA α1/α2`）HRV 引擎 |
| `ssyy6619/moon_cardio/viz` | 零依赖 SVG 心电图、Poincaré 散点图与 PSD 功率谱绘图 |
| `ssyy6619/moon_cardio/synth` | 可控心率、LF/RSA 调制、基线漂移与工频干扰的合成 P-QRS-T 心电生成器 |
| `cmd/main` | 可运行演示命令行工具，支持输出 Markdown 报告、JSON 与三张 SVG 图表 |

## 快速运行

```bash
# 运行完整端到端合成心电演示（WFDB Format 212 -> Pan-Tompkins -> HRV 临床报告）
moon run cmd/main

# 导出结构化 JSON 指标
moon run cmd/main -- --json

# 导出三张 SVG 临床图表
moon run cmd/main -- --ecg-svg > ecg.svg
moon run cmd/main -- --poincare-svg > poincare.svg
moon run cmd/main -- --psd-svg > psd.svg

# 静态检查与多后端测试
moon check --deny-warn
moon test --target wasm
moon test --target wasm-gc
moon test --target js
```

## 真实临床验证与 WebAssembly 性能基准（`moon bench --target wasm`）

- **真实 MIT-BIH Record 100 临床验证（ODC-By 1.0）**：在 PhysioNet MIT-BIH 心律失常数据库 100 号记录真实二进制文件（Format 212 `.dat` + 专家 `.atr` 标注，含房性早搏 `A`）上，校验和 100% 通过，Pan-Tompkins 实现 **13/13 心拍检出（100% 敏感度 / 100% PPV，平均定位误差 `< 10 ms`）**，信号质量评级 `Good`。
- **Wasm 实测性能**：
  - `wfdb_decode_format212_30s`（10,800 样本 + 校验和）：**`105.5 µs`**
  - `pan_tompkins_30s_360hz`（30 秒 360 Hz 零相位滤波 + 陷波 + R 波检测）：**`1.35 ms`**
  - `analyze_rr_180s_full_hrv`（3 分钟全套时/频/非线性 HRV，含 512 点 Lomb-Scargle）：**`33.68 ms`**

## 开源协议

本项目基于 [Apache-2.0](./LICENSE) 协议开源。
