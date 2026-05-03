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

目前本项目暂未发布到插件市场，你可以通过源码在本地打包安装：

1. 克隆本项目到本地：
   ```bash
   git clone [https://github.com/HugACDream/en-change.git]
   ```
2. 进入项目目录并安装依赖（需提前安装好 Node.js）：
    ```bash
    cd auto-switch-english
    npm install
    ```
3. 安装打包工具并生成  安装包：.vsix
    ```bash
    npm install -g @vscode/vsce
    npm run compile
    vsce package
    ```
4. 在 VS Code 中安装：\
打开 VS Code，进入左侧扩展面板 -> 点击右上角  -> 选择 “从 VSIX 安装...” (Install from VSIX...) -> 选中刚生成的  文件即可。\
auto-switch-english-1.0.x.vsix
