# SO-SHO Windows BLE 桥接

[日本語](README.md) | [English](README.en.md) | 简体中文 | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

当 Windows 上的 Chrome 蓝牙列表中找不到 SO-SHO 时，用于连接网页应用与已配对键盘的辅助程序。

## 安装

1. 从网页应用下载并运行 `sosho-windows-ble-bridge-setup.exe`。无需管理员权限或 Python。
2. 在网页应用中点击“通过 Windows BLE 桥接连接”。

EXE 未签名，Windows 会显示“未知发布者”（[Code signing policy](CODE_SIGNING.md)）。程序安装在 `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge`，登录时自动启动，只接受 SO-SHO 网页应用的连接。

## 退出与卸载

在任务管理器中结束 `sosho_ble_bridge` 即可退出。运行安装目录中的 `uninstall-windows.ps1` 即可卸载。

## 故障排除

- 安装日志：`%TEMP%\sosho-windows-ble-bridge-install.log`
- 无法连接时，请先在 Windows 蓝牙设置中断开一次再重试。
- 请用 USB 编辑宏。

## 开发者

使用 Python 3.10 以上：

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

重新制作未签名安装程序时，先构建桥接程序，然后在仓库根目录运行：

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
