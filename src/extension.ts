import * as vscode from 'vscode';
import { exec } from 'child_process';

export function activate(context: vscode.ExtensionContext) {
    console.log('智能中英文切换插件已激活！');

    // 1. 监听窗口焦点变化 (当你从浏览器切回 VS Code 时触发)
    const windowDisposable = vscode.window.onDidChangeWindowState((windowState) => {
        if (windowState.focused) {
            applyImeByCurrentFile();
        }
    });

    // 2. 监听编辑器标签页切换 (当你在这 VS Code 内部切换不同文件时触发)
    const editorDisposable = vscode.window.onDidChangeActiveTextEditor((editor) => {
        if (editor) {
            applyImeByCurrentFile();
        }
    });

    context.subscriptions.push(windowDisposable, editorDisposable);
}

// 核心判断逻辑
function applyImeByCurrentFile() {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return; // 如果没有打开任何文件，则什么都不做

    // 获取当前文件的语言类型，比如 'cpp', 'markdown', 'python', 'plaintext'
    const languageId = editor.document.languageId;
    
    // 你可以在这里自由定制你的规则！
    // 我们假设：写 Markdown 文档和普通文本时用中文 (1)，其他所有代码文件都用英文 (0)
    if (languageId === 'markdown' || languageId === 'plaintext') {
        setImeMode(1); // 1 代表中文模式
    } else {
        setImeMode(0); // 0 代表英文模式（包括 cpp, python, ts 等等）
    }
}

// 执行底层切换
function setImeMode(mode: number) {
    // PowerShell 脚本升级版：接受 mode 参数，0 为英，1 为中
    const psScript = `
$code = @"
using System;
using System.Runtime.InteropServices;
public class IMEState {
    [DllImport("user32.dll")]
    public static extern IntPtr GetForegroundWindow();

    [DllImport("imm32.dll")]
    public static extern IntPtr ImmGetDefaultIMEWnd(IntPtr hWnd);

    [DllImport("user32.dll", CharSet = CharSet.Auto)]
    public static extern IntPtr SendMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);

    public static void SetMode(int mode) {
        IntPtr hwnd = GetForegroundWindow();
        IntPtr imeHwnd = ImmGetDefaultIMEWnd(hwnd);
        if (imeHwnd != IntPtr.Zero) {
            // 参数 mode: 0 是英文，1 是原生中文
            SendMessage(imeHwnd, 0x0283, (IntPtr)2, (IntPtr)mode);
        }
    }
}
"@
Add-Type -TypeDefinition $code -ErrorAction Ignore
[IMEState]::SetMode(${mode})
`;

    // 转码并执行
    const buffer = Buffer.from(psScript, 'utf16le');
    const encodedCommand = buffer.toString('base64');
    const command = `powershell -WindowStyle Hidden -NoProfile -NonInteractive -ExecutionPolicy Bypass -EncodedCommand ${encodedCommand}`;

    exec(command, (error) => {
        if (error) {
            console.error('切换输入法状态失败:', error);
        }
    });
}

export function deactivate() {}