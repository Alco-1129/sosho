# SO-SHO Windows BLE Bridge

[日本語](README.md) | English | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

A helper app that connects the web app to an already paired SO-SHO when Chrome on Windows does not list it over Bluetooth.

## Setup

1. Download `sosho-windows-ble-bridge-setup.exe` from the web app and run it. No administrator rights or Python needed.
2. In the web app press the button to connect through the Windows BLE bridge.

The EXE is unsigned, so Windows reports an unknown publisher ([Code signing policy](CODE_SIGNING.md)). It is installed in `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge`, starts at sign-in, and accepts connections only from the SO-SHO web app.

## Stop and remove

End `sosho_ble_bridge` in Task Manager to stop it. Run `uninstall-windows.ps1` in the install folder to remove it.

## Troubleshooting

- Install log: `%TEMP%\sosho-windows-ble-bridge-install.log`
- If it cannot connect, disconnect the keyboard once in Windows Bluetooth settings and retry.
- Edit macros over USB.

## For developers

With Python 3.10 or later:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

To rebuild an unsigned installer, build the bridge first, then run from the repository root:

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
