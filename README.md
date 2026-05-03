# ⌨️ Auto Switch English (智能中英文输入法切换)

这是一个专为 Windows 用户打造的 VS Code 极简插件。当你从浏览器或其他软件切回 VS Code，或者在不同代码文件之间切换时，它能**自动为你调整输入法的中英文状态**，让你彻底告别频繁按 `Shift` 键的烦恼，保持心流状态！

## ✨ 核心特性 (Features)

* **🔄 窗口无缝切换**：当你从其他程序切回 VS Code 时，自动将输入法恢复为纯英文模式，立刻开始敲代码。
* **🧠 智能文件识别**：根据当前打开的文件类型自动判断：
  * 打开 `Markdown` (`.md`) 或纯文本 (`.txt`) 时，自动切换为**中文模式**，方便写注释和文档。
  * 打开 `C++`, `TypeScript`, `Python` 等代码文件时，自动切换为**英文模式**。
* **🚀 绝对零依赖**：直接调用 Windows 底层 Win32 API (`imm32.dll`) 和原生 PowerShell，**不需要**在电脑上安装任何第三方的 `.exe` 切换工具。
* **🎯 沉浸式体验**：不改变系统的键盘布局，直接控制当前输入法（如微软拼音、搜狗、微信键盘）的中英状态，切换过程极其丝滑。

## 💻 系统要求 (Requirements)

* **操作系统**：仅支持 **Windows** (因底层核心依赖 Windows API)。
* **VS Code 版本**：`^1.80.0` 及以上。

## 📦 安装说明 (Installation)

### 方案 A：直接下载安装（推荐）
1. [👉 点击这里下载最新版 VSIX 安装包](https://github.com/HugACDream/en-change/releases/download/v1.0.2/auto-switch-english-1.0.2.vsix)
2. 打开 VS Code，进入左侧**扩展**面板。
3. 点击面板右上角的 `...` -> 选择 **“从 VSIX 安装...” (Install from VSIX...)**。
4. 选中你刚才下载的 `.vsix` 文件即可。

### 方案 B：本地源码编译
如果你想自己修改代码并编译：
```bash
git clone https://github.com/HugACDream/en-change.git
cd auto-switch-english
npm install
npm run compile
vsce package
```
