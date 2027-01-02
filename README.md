# SO-SHO Web キーマップエディター

日本語 | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

エレキットの無線分割キーボード SO-SHO のキー割り当てを、ブラウザーで編集するアプリです。インストールは不要です。

- https://robo1129-ops.github.io/sosho/
- https://alco-1129.github.io/sosho/

ファームウェアは [sosho-firmware](https://github.com/robo1129-ops/sosho-firmware) にあります。

## できること

| タブ | 内容 |
|---|---|
| キーマップ | レイヤーごとのキー、タップ／ホールド、左右エンコーダーの割り当て |
| トラックボール・パッド設定 | CPI、トラックパッド移動量、スクロール量を増減するキーの割り当て、自動スリープ（オフまたは1〜1440分） |
| マクロ | 最大16個（各64ステップ・512バイト）。キーへドラッグして割り当て |
| 詳細設定 | JSONの保存と読み込み |
| ファームウェア・接続 | ブラウザーからの書き込み、UF2とZIPのダウンロード、接続ログ |

- 表示言語（初回は端末の言語設定に合わせ、対象外は英語）: 日本語、English、简体中文、한국어、ไทย、Español、Deutsch（日本語以外は機械的に作った翻訳で、母語話者の確認を受けていません）
- ダーク／ライト表示、アクセントカラー4色
- キーマップの一覧表（PDF）の作成。ブラウザー内で生成し、外部へは送信しません

## 使い方

1. PCのChromeまたはEdgeで開きます。
2. **右側**（Central）をUSBかBluetoothで接続します。Bluetoothの一覧に出ないWindowsでは、[Windows BLEブリッジ](windows-ble-bridge/README.md)を使います。
3. 実機の読み取りが終わってから編集します。
4. 「保存」を押し、読み戻した内容が一致することを確認します。

キーは右の一覧（基本、Fキー、修飾キー、レイヤーなど）からドラッグすると、その場で割り当てます。キーをクリックすると、同時押しやタップ／ホールドの詳しい設定が開きます。

USBとBluetoothは同時に接続しないでください。

## ファームウェアの書き込み

1. 書き込む側だけをUSBでつなぎ、リセットボタンを2回押します。
2. 「ファームウェア・接続」タブの「ブラウザから書き込む」で、同じ側のボタンを押します。
3. 「XIAO-BOOT」ドライブを選び、書き込みを許可します。

現在の版は、右が2027-01-03、左が2027-01-02です。うまくいかない場合は、UF2をダウンロードしてドライブへコピーしてください。

## 注意

- **配列の自動判定:** 初回はPCのキーボード配列を読み取って選びます（ChromeとEdge）。違う場合はメニューで選び直してください。
- **日本語配列:** 配列で「Japanese」を選ぶと、記号は日本語配列のPCで入力される文字として保存します。UK、German、Frenchなどを選んでも、記号はUS配列の扱いです。
- **マクロ:** Windows BLEブリッジ接続では、マクロは自動で読み込まれません。読み込まずに書き込むと、実機のマクロが消えるおそれがあります。マクロの編集はUSB接続で行ってください。
- **バックアップ:** 大きな変更の前に、JSONをダウンロードしてください。
- **表示が古い場合:** `Ctrl+Shift+R` で再読み込みします。

## 開発

ビルド不要の静的ファイルです。テストはNode.js 20以上で実行します。

```bash
npm run syntax-check
npm run smoke-test
```

ブラウザーでのBluetooth接続の切り分けには、[診断用Chrome拡張](chrome-extension/README.md)があります。対応範囲は [CAPABILITY_MATRIX.md](CAPABILITY_MATRIX.md) を参照してください。

## ライセンス

独自コードは [Apache-2.0](LICENSE) です。第三者コードの権利表記は [NOTICE](NOTICE) と各ファイルに従います。画面構成は [ZMK Studio](https://github.com/zmkfirmware/zmk-studio) と Keyball Link を参考にしています。Windows版ブリッジの署名状況は [Code signing policy](windows-ble-bridge/CODE_SIGNING.md) を参照してください。
