# SO-SHO Windows BLE ブリッジ

日本語 | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

ChromeのBluetooth一覧にSO-SHOが出ないWindowsで、Webアプリとペアリング済みのキーボードを仲介する補助アプリです。

## セットアップ

1. Webアプリから `sosho-windows-ble-bridge-setup.exe` をダウンロードして実行します。管理者権限もPythonも不要です。
2. Webアプリで「Windows BLEブリッジで接続」を押します。

EXEは未署名のため「発行元不明」と表示されます（[Code signing policy](CODE_SIGNING.md)）。本体は `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge` に置かれ、Windowsのログオン時に自動で起動します。接続はSO-SHOのWebアプリからのものだけを受け付けます。

## 終了と削除

一時的に終了するには、タスクマネージャーで `sosho_ble_bridge` を終了します。削除するには、導入先の `uninstall-windows.ps1` を実行します。

## 困ったとき

- インストールのログは `%TEMP%\sosho-windows-ble-bridge-install.log` です。
- 接続できない場合は、WindowsのBluetooth設定で一度切断してから再試行してください。
- マクロの編集はUSB接続で行ってください。

## 開発者向け

Python 3.10以降で、次を実行します。

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

未署名のインストーラーを作り直すには、ブリッジをビルドしてから、リポジトリ直下で実行します。

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
