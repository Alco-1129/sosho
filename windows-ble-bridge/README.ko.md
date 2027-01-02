# SO-SHO Windows BLE 브리지

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | 한국어 | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

Windows의 Chrome Bluetooth 목록에 SO-SHO가 나오지 않을 때, 웹 앱과 페어링된 키보드를 중계하는 보조 앱입니다.

## 설치

1. 웹 앱에서 `sosho-windows-ble-bridge-setup.exe`를 내려받아 실행합니다. 관리자 권한과 Python은 필요 없습니다.
2. 웹 앱에서 ‘Windows BLE 브리지로 연결’을 누릅니다.

EXE는 서명되지 않아 ‘알 수 없는 게시자’로 표시됩니다([Code signing policy](CODE_SIGNING.md)). `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge`에 설치되고 로그온 시 자동 실행되며, SO-SHO 웹 앱의 연결만 받습니다.

## 종료와 삭제

작업 관리자에서 `sosho_ble_bridge`를 종료합니다. 삭제하려면 설치 폴더의 `uninstall-windows.ps1`을 실행합니다.

## 문제 해결

- 설치 로그: `%TEMP%\sosho-windows-ble-bridge-install.log`
- 연결되지 않으면 Windows Bluetooth 설정에서 한 번 연결을 끊고 다시 시도하세요.
- 매크로는 USB로 편집하세요.

## 개발자용

Python 3.10 이상에서 실행합니다.

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

서명 없는 설치 프로그램을 다시 만들려면 브리지를 빌드한 뒤 저장소 루트에서 실행합니다.

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
