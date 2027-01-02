# SO-SHO 网页键位编辑器

[日本語](README.md) | [English](README.en.md) | 简体中文 | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

用浏览器编辑 ELEKIT 无线分体键盘 SO-SHO 的按键分配，无需安装。

- https://robo1129-ops.github.io/sosho/
- https://alco-1129.github.io/sosho/

固件在 [sosho-firmware](https://github.com/robo1129-ops/sosho-firmware)。

## 功能

| 标签页 | 内容 |
|---|---|
| 键位 | 各层按键、点按/长按、左右旋钮 |
| 轨迹球 / 触摸板 | 分配用于增减 CPI、触摸板移动量和滚动量的按键；自动睡眠（关闭或 1–1440 分钟） |
| 宏 | 最多 16 个（各 64 步、512 字节），拖到按键上分配 |
| 高级设置 | JSON 导出/导入 |
| 固件与连接 | 从浏览器写入、下载 UF2/ZIP、连接日志 |

- 界面语言（首次按系统语言显示，不支持时显示英语）：日本語、English、简体中文、한국어、ไทย、Español、Deutsch（日语以外的翻译为机器生成，未经母语者校对）
- 深色/浅色主题，4 种强调色
- 可生成键位表 PDF（在浏览器内生成，不向外发送）

## 使用方法

1. 用电脑版 Chrome 或 Edge 打开页面。
2. 通过 USB 或蓝牙连接**右侧**（Central）。若 Windows 蓝牙列表中找不到，请使用 [Windows BLE 桥接](windows-ble-bridge/README.zh-CN.md)。
3. 读取设备完成后再编辑。
4. 点击保存，并确认回读结果一致。

从右侧列表（基本、F 键、修饰键、层等）拖动即可直接分配。点击键盘上的按键可打开组合键和点按／长按的详细设置。

请勿同时连接 USB 和蓝牙。

## 写入固件

1. 只用 USB 连接要写入的一侧，按两次复位键。
2. 在“固件与连接”标签页的浏览器写入区域，点击对应一侧的按钮。
3. 选择 `XIAO-BOOT` 驱动器并允许写入。

当前版本：右侧 2027-01-04，左侧 2027-01-02。若失败，请下载 UF2 后复制到该驱动器。

## 注意事项

- **布局自动判定：** 首次会读取电脑的键盘布局并自动选择（Chrome 和 Edge）。如有不符，请在菜单中改选。
- **日语布局：** 布局选择“Japanese”时，符号按日语布局电脑实际输入的字符保存。选择 UK、German、French 等时，符号仍按 US 处理。
- **宏：** 通过 Windows BLE 桥接时不会自动读取宏。未读取就写入可能清除键盘中的宏，请用 USB 编辑宏。
- **备份：** 大改之前请下载 JSON。
- **页面仍是旧版：** 按 `Ctrl+Shift+R` 重新加载。

## 开发

静态文件，无需构建。测试需要 Node.js 20 以上。

```bash
npm run syntax-check
npm run smoke-test
```

排查蓝牙问题可用[诊断用 Chrome 扩展](chrome-extension/README.zh-CN.md)。可保存到设备的范围见 [CAPABILITY_MATRIX.md](CAPABILITY_MATRIX.md)（日语）。

## 许可证

自有代码采用 [Apache-2.0](LICENSE)。第三方声明见 [NOTICE](NOTICE) 及各文件。界面结构参考了 [ZMK Studio](https://github.com/zmkfirmware/zmk-studio) 和 Keyball Link。Windows 桥接的签名状况见 [Code signing policy](windows-ble-bridge/CODE_SIGNING.md)。
