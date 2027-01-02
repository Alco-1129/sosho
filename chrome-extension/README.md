# SO-SHO BLE 診断拡張

日本語 | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

公開ページとは別に、Web Bluetooth と ZMK Studio の GATT 接続を確認する Chrome 拡張（Manifest V3）です。Windowsの設定、ペアリング、ファームウェアは変更しません。

## 読み込み

1. `chrome://extensions` を開き、デベロッパーモードを有効にします。
2. 「パッケージ化されていない拡張機能を読み込む」で、このフォルダーを選びます。
3. ポップアップで「ブラウザー診断」を実行し、「soshoへ接続」でSO-SHOを選びます。

## 確認できること

セキュアコンテキストとWeb Bluetoothの可否、ZMK Studioのサービスと特性の検出、通知と切断のイベントです。

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy` はChromeOS専用のため、この拡張はWindowsのBluetoothの代わりにはなりません。
