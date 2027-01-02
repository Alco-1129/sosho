# SO-SHO Web Keymap Editor

[日本語](README.md) | English | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

A browser app for editing the key assignments of the SO-SHO wireless split keyboard by ELEKIT. Nothing to install.

- https://robo1129-ops.github.io/sosho/
- https://alco-1129.github.io/sosho/

The firmware lives in [sosho-firmware](https://github.com/robo1129-ops/sosho-firmware).

## Features

| Tab | What it does |
|---|---|
| Keymap | Keys per layer, tap/hold, both rotary encoders |
| Trackball / Trackpad | Assign keys that raise or lower CPI, trackpad movement and scroll speed; auto sleep (off or 1–1440 minutes) |
| Macros | Up to 16 (64 steps and 512 bytes each); drag onto a key |
| Advanced | Export/import JSON |
| Firmware / Connection | Write from the browser, download UF2/ZIP, connection log |

- Interface languages (follows your system language at first, English if unsupported): 日本語, English, 简体中文, 한국어, ไทย, Español, Deutsch (translations other than Japanese are machine-made and not checked by native speakers)
- Dark/light theme and four accent colors
- A printable keymap PDF, generated in the browser and sent nowhere

## Usage

1. Open the page in desktop Chrome or Edge.
2. Connect the **right** (Central) half by USB or Bluetooth. If Windows does not list it over Bluetooth, use the [Windows BLE bridge](windows-ble-bridge/README.en.md).
3. Edit after the keyboard has been read.
4. Press Save and check that the read-back matches.

Drag a key from the list on the right (Basic, F keys, Modifiers, Layers and so on) to assign it directly. Click a key on the keyboard to open the detailed editor for combinations and tap / hold.

Do not connect USB and Bluetooth at the same time.

## Writing firmware

1. Plug in only the half you are writing and press its reset button twice.
2. In the Firmware / Connection tab, under writing from the browser, press the button for that half.
3. Pick the `XIAO-BOOT` drive and allow writing.

Current versions: right 2027-01-04, left 2027-01-02. If this fails, download the UF2 and copy it to the drive.

## Notes

- **Layout detection:** at first the PC's keyboard layout is read and selected (Chrome and Edge). Pick another from the menu if it is wrong.
- **Japanese layout:** with layout "Japanese", symbols are saved as the characters a PC set to the Japanese layout will type. UK, German, French and others are still treated as US for symbols.
- **Macros:** they are not read automatically over the Windows BLE bridge. Writing without reading may erase the keyboard's macros, so edit macros over USB.
- **Backup:** download the JSON before large changes.
- **Old page showing:** reload with `Ctrl+Shift+R`.

## Development

Static files with no build step. Tests need Node.js 20 or later.

```bash
npm run syntax-check
npm run smoke-test
```

A [diagnostic Chrome extension](chrome-extension/README.en.md) helps isolate Bluetooth problems. See [CAPABILITY_MATRIX.md](CAPABILITY_MATRIX.md) (Japanese) for what can be saved to the keyboard.

## License

Original code is [Apache-2.0](LICENSE). Third-party notices are in [NOTICE](NOTICE) and the individual files. The layout takes cues from [ZMK Studio](https://github.com/zmkfirmware/zmk-studio) and Keyball Link. For the signing status of the Windows bridge see the [Code signing policy](windows-ble-bridge/CODE_SIGNING.md).
