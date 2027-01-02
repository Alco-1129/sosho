# SO-SHO BLE-Diagnoseerweiterung

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | Deutsch

Chrome-Erweiterung (Manifest V3), die Web Bluetooth und die GATT-Verbindung von ZMK Studio unabhängig von der öffentlichen Seite prüft. Sie ändert weder Windows-Einstellungen noch Kopplung oder Firmware.

## Laden

1. `chrome://extensions` öffnen und den Entwicklermodus aktivieren.
2. **Entpackte Erweiterung laden** wählen und diesen Ordner auswählen.
3. Im Popup die Browserdiagnose ausführen, dann verbinden und die SO-SHO wählen.

## Geprüft wird

Sicherer Kontext und Web-Bluetooth-Unterstützung, Erkennung von Service und Characteristic von ZMK Studio, Benachrichtigungen und Trennungen.

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy` gibt es nur unter ChromeOS; die Erweiterung ersetzt also nicht Bluetooth unter Windows.
