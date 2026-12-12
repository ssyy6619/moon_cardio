# moon_cardio

[English README](./README.md)

**纯 MoonBit 零依赖生物医学心电（WFDB/ECG）格式解析、QRS 检测与临床心率变异性（HRV）分析引擎，原生支持 `wasm` / `wasm-gc` / `js` / `native` 多后端。**

## 项目背景

心电信号（ECG）读取与心率变异性（HRV）分析是智能穿戴、临床监护与数字健康研究的基础能力，传统方案高度依赖 Python/C 生态（`wfdb`、`NeuroKit2`、`SciPy`）。`moon_cardio` 面向 MoonBit 生态提供一套零外部 FFI 依赖、严格遵循国际标准规范且可直接编译为 WebAssembly 在浏览器端运行的心电分析基础库。

## 架构与开发里程碑

| 子包 | 核心能力 | 当前状态 |
| :--- | :--- | :--- |
| `wfdb` | PhysioNet WFDB 标准 `.hea` 头文件解析/序列化、`.dat` Format 16 / Format 212 二进制波形编解码与 16-bit 校验和验证、`.atr` MIT-BIH 心拍标注编解码 | 里程碑 1（开发中） |
| `dsp` | 零相位 Butterworth 带通/低通/高通 IIR 滤波（`filtfilt`）、50/60 Hz 工频陷波、Pan-Tompkins R 波检测、异常 RR 间期清洗、Radix-2 FFT、Welch PSD 与 Lomb-Scargle 周期图 | 里程碑 2（计划中） |
| `hrv` | 临床全套 HRV 指标：时域（`SDNN`、`RMSSD`、`pNN50`、`HTI`、`TINN`）、频域（`VLF`/`LF`/`HF`、`LF/HF`）、非线性（Poincaré `SD1`/`SD2`、`SampEn`、`ApEn`、`DFA α1/α2`），支持 JSON/Markdown 报告 | 里程碑 3（计划中） |
| `viz` | 零依赖 SVG 医疗图表导出：标准心电图纸网格波形图（带 R 波标注）、Poincaré 散点与置信椭圆图、HRV 频段功率谱图 | 里程碑 4（计划中） |
| `synth` | 可控心率、呼吸窦性心律不齐（RSA）、基线漂移与工频干扰的合成 P-QRS-T 心电与 RR 间期生成器 | 里程碑 4（计划中） |
| `moon_cardio` & `cmd/main` | 顶层端到端分析 API 与可运行命令行演示程序 | 里程碑 4（计划中） |

## 快速开始

```bash
moon check --deny-warn
moon test --target all
moon run cmd/main
```

## 开源协议

本项目基于 [Apache-2.0](./LICENSE) 协议开源。
