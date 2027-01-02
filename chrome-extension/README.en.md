# SO-SHO BLE diagnostics extension

[日本語](README.md) | English | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

A Manifest V3 Chrome extension that checks Web Bluetooth and the ZMK Studio GATT connection apart from the public page. It does not change Windows settings, pairing or firmware.

## Load

1. Open `chrome://extensions` and enable Developer mode.
2. Choose **Load unpacked** and select this folder.
3. In the popup run the browser diagnostic, then connect and choose your SO-SHO.

## What it checks

Secure context and Web Bluetooth support, discovery of the ZMK Studio service and characteristic, notifications and disconnect events.

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy` is ChromeOS only, so this is not a replacement for the Windows Bluetooth stack.
