# moon_cardio

[English README](./README.md) · [**在线交互式浏览器工作台（纯前端零后端）**](https://ssyy6619.github.io/moon_cardio/) · [**mooncakes.io 官方文档 (`v0.1.1`)**](https://mooncakes.io/docs/ssyy6619/moon_cardio)

**纯 MoonBit 零依赖生物医学心电（WFDB/ECG）格式解析、Pan-Tompkins QRS 检测、临床心率变异性（HRV）分析引擎与 SVG 图表库，原生支持 `wasm` / `wasm-gc` / `js` / `native` 多后端。**

## 核心特性

- **PhysioNet WFDB 标准二进制编解码 (`wfdb`)**：完整支持 `.hea` 头文件解析/序列化与导联按名查找、`.dat` 双向波形编解码（**Format 16 / 24 / 32 / 61 / 80** 及 MIT-BIH 经典 12-bit 压缩格式 **Format 212**）与 16-bit 校验和校验，以及 **MIT-BIH `.atr`** 标注文件编解码（支持 PDP-11 32-bit `SKIP`、`NUM`、`SUB`、`CHN`、`AUX`）。
- **心电数字信号处理、波形定位、质量评估与呼吸率 (`dsp`)**：双线性变换 Butterworth 低/高/带通与 50/60 Hz 陷波器、奇对称零相位 `filtfilt`、完整 Pan-Tompkins R 波检测、**P-Q-R-S-T 波形定位 (`delineate_ecg`)**（自动测量 `PR`/`QRS`/`QT`/`QTcB`/`QTcF` 临床间期并生成心拍平均模板）、临床 **心电信号质量指数 (`assess_ecg_sqi`)**、**心电衍生呼吸率 (`estimate_respiration_rate`)**、Malik 异位心拍清洗、自然三次样条重采样、基 2 FFT、**Welch PSD**、**Lomb-Scargle** 与 FFT 加速 **Burg AR(p)** 参数谱。
- **临床全套 HRV 指标引擎 (`hrv`)**：
  - **时域、几何与压力指标**：`MeanNN`、`SDNN`、`RMSSD`、`SDSD`、`NN50`/`pNN50`、`NN20`/`pNN20`、`CVNN`、`CVSD`、`MedianNN`、`MAD`、`IQR`、`HTI`（1/128 秒标准直方图）、`TINN` 以及 **Baevsky 压力指数 (`SI` / `√SI`)**。
  - **频域指标（三引擎对比）**：同时提供 **Welch PSD**、**Lomb-Scargle** 与 **Burg AR(16)** 三种临床标准方法，计算 `VLF`/`LF`/`HF` 功率、总功率、`LF/HF`、`LFn`/`HFn` 与主峰频率。
  - **非线性指标**：Poincaré 散点几何（`SD1`、`SD2`、`SD1/SD2`、椭圆面积、`CSI`、`CVI`）、**样本熵 (`SampEn`)**、**近似熵 (`ApEn`)** 与 **去趋势波动分析 (`DFA α1`、`DFA α2`)**。
- **零依赖临床 SVG 可视化 (`viz`)**：直接生成 5 类临床 SVG 图表——标准 5mm/1mm 网格心电图、心拍平均 P-QRS-T 形态模板图、NN 间期趋势图（Tachogram，含均值±1SD 带与异位标记）、Poincaré 散点与 45° 置信椭圆图、VLF/LF/HF 分色功率谱图。
- **Python / SciPy 黄金数值交叉验证**：Butterworth 滤波器系数与 `scipy.signal.butter` 误差 `< 1e-10`；时域、Poincaré、样本熵与 DFA α1 与独立 Python 参考实现误差 `< 1e-9`。

## 可视化输出示例（由 `moon_cardio` 编译产物直接生成）

### 临床标准心电图（5mm / 1mm 网格 + Pan-Tompkins 检测 R 波）

![ECG Rhythm Strip](./docs/assets/ecg_strip.svg)

### 心拍平均形态模板（P-QRS-T）& NN 间期趋势图（Tachogram）

| 心拍平均模板（含 PR / QRS / QTc 间期） | NN 间期趋势图（Mean ± 1 SD） |
| :---: | :---: |
| ![Beat Template](./docs/assets/beat_template.svg) | ![NN Tachogram](./docs/assets/tachogram.svg) |

### Poincaré 散点图 & HRV 功率谱图（Lomb-Scargle）

| Poincaré 散点与置信椭圆 | HRV 分频段功率谱 |
| :---: | :---: |
| ![Poincaré Plot](./docs/assets/poincare.svg) | ![HRV PSD](./docs/assets/psd.svg) |

## 模块架构

| 子包 | 核心职责 |
| :--- | :--- |
| `ssyy6619/moon_cardio` | 顶层端到端分析 API（`analyze_ecg`、`analyze_rr`、`analyze_rr_csv`、`analyze_wfdb`、`analyze_wfdb_lead`、报告与 SVG 导出） |
| `ssyy6619/moon_cardio/wfdb` | PhysioNet WFDB `.hea`、`.dat`（Format 16/24/32/61/80/212 双向 + 校验和）、`.atr` 标注二进制编解码 |
| `ssyy6619/moon_cardio/dsp` | Butterworth/Notch 滤波、`filtfilt`、Pan-Tompkins、P-Q-R-S-T 定位、SQI、EDR、RR CSV 解析与清洗、三次样条、FFT、Welch/Lomb/Burg AR |
| `ssyy6619/moon_cardio/hrv` | 时域、几何（`HTI`/`TINN`）、Baevsky 压力指数、三引擎频域与非线性（`SD1`/`SD2`、`SampEn`、`ApEn`、`DFA α1/α2`） |
| `ssyy6619/moon_cardio/viz` | 零依赖 SVG：5mm/1mm 心电图、平均心拍模板、NN 趋势图、Poincaré 散点椭圆图、PSD 功率谱图 |
| `ssyy6619/moon_cardio/synth` | 可控心率、LF/RSA 调制、基线漂移与工频干扰的合成 P-QRS-T 心电生成器 |
| `ssyy6619/moon_cardio/web` | MoonBit JS/ESM `foreign_library`，驱动 `docs/index.html` 离线交互式临床工作台 |
| `cmd/main` | 可运行演示命令行工具，支持输出 Markdown 报告、JSON 与五张 SVG 图表 |

## 安装依赖与源码构建

在已有 MoonBit 项目中引入（要求 `moonc >= 1.0.0-rc3`）：

```bash
moon add ssyy6619/moon_cardio
```

或从源码克隆构建与复现：

```bash
git clone https://github.com/ssyy6619/moon_cardio.git
cd moon_cardio
moon build --release
moon test --target wasm
```

## 快速运行与可复现样例

完整样例数据（`examples/resting_rr.csv`、`examples/mitbih_100_10s.{hea,dat}`）及命令行说明见 [`examples/README.md`](./examples/README.md)。

```bash
# 运行完整端到端合成心电演示（WFDB Format 212 -> Pan-Tompkins -> HRV 临床报告）
moon run cmd/main

# 导出结构化 JSON 指标或切换生理模拟场景（stress / athletic / noisy）
moon run cmd/main -- --json
moon run cmd/main -- --scenario stress --json
moon run cmd/main -- --scenario athletic

# 直接分析穿戴设备 RR 间期 CSV 文件（自动识别 timestamp_s,rr_ms 多列表格）
moon run cmd/main -- --rr "$(cat examples/resting_rr.csv)" --json

# 导出五张 SVG 临床图表
moon run cmd/main -- --ecg-svg > ecg.svg
moon run cmd/main -- --poincare-svg > poincare.svg
moon run cmd/main -- --psd-svg > psd.svg
moon run cmd/main -- --tachogram-svg > tachogram.svg
moon run cmd/main -- --beat-svg > beat_template.svg

# 静态检查、构建与多后端测试
moon check --deny-warn --target all
moon build --release
moon test --target wasm
moon test --target wasm-gc
moon test --target js
```

## 真实临床验证与 WebAssembly 性能基准（`moon bench --target wasm`）

- **多记录真实 MIT-BIH 临床验证（ODC-By 1.0）**：在 PhysioNet MIT-BIH 心律失常数据库 **Record 100**（窦性 + 房性早搏 `A`）、**Record 101**（窦性 + 轻度 ST 压低形态定位）及 **Record 119**（频发宽大室性早搏 `V`）三组真实二进制文件上，16-bit 校验和 100% 通过，Pan-Tompkins 实现 **34/34 心拍全部命中（100% 敏感度 / 100% PPV）**，Record 119 室性早搏导致的异位 RR 间期与代偿间歇被自动检出清洗。
- **Wasm 实测性能**：
  - `delineate_ecg_30s_360hz`（30 秒 P-Q-R-S-T 波形定位 + PR/QRS/QT/QTc + 平均模板）：**`74.5 µs`**
  - `wfdb_decode_format212_30s`（10,800 样本 + 校验和）：**`83.9 µs`**
  - `pan_tompkins_30s_360hz`（30 秒 360 Hz 零相位滤波 + 陷波 + R 波检测）：**`1.04 ms`**
  - `analyze_rr_180s_full_hrv`（3 分钟全套时/压力/Welch/Lomb/Burg AR/非线性 HRV）：**`27.99 ms`**

## 开源协议与临床数据署名

- **代码许可**：本项目全部算法均为纯 MoonBit 原创实现，基于 [Apache-2.0](./LICENSE) 协议开源。
- **临床测试数据声明**：测试与在线工作台内置的 3 段 10 秒 PhysioNet MIT-BIH 心律失常数据库（Record 100 / 101 / 119）临床切片遵循 **ODC-By 1.0** 协议，完整引用与署名见 [NOTICE](./NOTICE)。
