# SO-SHO Windows BLE bridge

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | ไทย | [Español](README.es.md) | [Deutsch](README.de.md)

โปรแกรมช่วยเชื่อมเว็บแอปกับ SO-SHO ที่จับคู่แล้ว เมื่อ Chrome บน Windows ไม่แสดงในรายการ Bluetooth

## การติดตั้ง

1. ดาวน์โหลด `sosho-windows-ble-bridge-setup.exe` จากเว็บแอปแล้วเรียกใช้ ไม่ต้องใช้สิทธิ์ผู้ดูแลหรือ Python
2. ในเว็บแอป กด "เชื่อมต่อผ่าน Windows BLE bridge"

EXE ยังไม่ได้ลงลายเซ็น Windows จะแจ้งว่าไม่ทราบผู้เผยแพร่ ([Code signing policy](CODE_SIGNING.md)) ติดตั้งที่ `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge` เริ่มทำงานเมื่อเข้าสู่ระบบ และรับการเชื่อมต่อจากเว็บแอป SO-SHO เท่านั้น

## ปิดและถอนการติดตั้ง

ปิด `sosho_ble_bridge` ใน Task Manager ถอนการติดตั้งด้วย `uninstall-windows.ps1` ในโฟลเดอร์ที่ติดตั้ง

## การแก้ปัญหา

- บันทึกการติดตั้ง: `%TEMP%\sosho-windows-ble-bridge-install.log`
- หากเชื่อมต่อไม่ได้ ให้ตัดการเชื่อมต่อในการตั้งค่า Bluetooth ของ Windows หนึ่งครั้งแล้วลองใหม่
- แก้ไขมาโครผ่าน USB

## สำหรับนักพัฒนา

ใช้ Python 3.10 ขึ้นไป

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

หากต้องการสร้างตัวติดตั้งแบบไม่ลงลายเซ็นใหม่ ให้บิลด์ bridge ก่อน แล้วเรียกจากรากของ repository

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
