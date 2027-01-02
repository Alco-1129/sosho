# ส่วนขยายวินิจฉัย SO-SHO BLE

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | ไทย | [Español](README.es.md) | [Deutsch](README.de.md)

ส่วนขยาย Chrome (Manifest V3) สำหรับตรวจ Web Bluetooth และการเชื่อมต่อ GATT ของ ZMK Studio แยกจากหน้าเว็บที่เผยแพร่ ไม่เปลี่ยนการตั้งค่า Windows การจับคู่ หรือเฟิร์มแวร์

## การโหลด

1. เปิด `chrome://extensions` และเปิดโหมดนักพัฒนา
2. เลือก "โหลดส่วนขยายที่คลายการบีบอัด" แล้วเลือกโฟลเดอร์นี้
3. ในป๊อปอัป เรียกการวินิจฉัยเบราว์เซอร์ แล้วกดเชื่อมต่อและเลือก SO-SHO

## สิ่งที่ตรวจ

secure context และการรองรับ Web Bluetooth การค้นหา service และ characteristic ของ ZMK Studio การแจ้งเตือนและการตัดการเชื่อมต่อ

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy` ใช้ได้เฉพาะ ChromeOS จึงไม่ใช่สิ่งทดแทน Bluetooth ของ Windows
