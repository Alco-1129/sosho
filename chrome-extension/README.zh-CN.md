# SO-SHO BLE 诊断扩展

[日本語](README.md) | [English](README.en.md) | 简体中文 | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

独立于公开页面检查 Web Bluetooth 和 ZMK Studio GATT 连接的 Chrome 扩展（Manifest V3）。不会更改 Windows 设置、配对或固件。

## 加载

1. 打开 `chrome://extensions`，启用开发者模式。
2. 点击“加载已解压的扩展程序”，选择此文件夹。
3. 在弹窗中运行浏览器诊断，然后点击连接并选择 SO-SHO。

## 检查内容

安全上下文与 Web Bluetooth 支持情况、ZMK Studio 服务和特征的发现、通知与断开事件。

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy` 仅限 ChromeOS，因此本扩展不能替代 Windows 蓝牙。
