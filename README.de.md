# SO-SHO Web-Editor für die Tastenbelegung

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | Deutsch

Browser-App zum Bearbeiten der Tastenbelegung der kabellosen Split-Tastatur SO-SHO von ELEKIT. Keine Installation nötig.

- https://robo1129-ops.github.io/sosho/
- https://alco-1129.github.io/sosho/

Die Firmware liegt in [sosho-firmware](https://github.com/robo1129-ops/sosho-firmware).

## Funktionen

| Reiter | Inhalt |
|---|---|
| Tastenbelegung | Tasten je Ebene, Tippen/Halten, beide Drehgeber |
| Trackball / Trackpad | Tasten zum Ändern von CPI, Trackpad-Bewegung und Scrolltempo zuweisen; automatischer Ruhezustand (aus oder 1–1440 Minuten) |
| Makros | Bis zu 16 (je 64 Schritte und 512 Byte), auf eine Taste ziehen |
| Erweitert | JSON exportieren/importieren |
| Firmware / Verbindung | Aus dem Browser schreiben, UF2/ZIP herunterladen, Verbindungsprotokoll |

- Sprachen (anfangs die Systemsprache, sonst Englisch): 日本語, English, 简体中文, 한국어, ไทย, Español, Deutsch (Übersetzungen außer Japanisch sind maschinell erstellt und nicht muttersprachlich geprüft)
- Dunkles/helles Design und vier Akzentfarben
- PDF der Belegung, im Browser erzeugt und nirgendwohin gesendet

## Verwendung

1. Seite in Chrome oder Edge am PC öffnen.
2. Die **rechte** Hälfte (Central) per USB oder Bluetooth verbinden. Zeigt Windows sie per Bluetooth nicht an, die [Windows-BLE-Brücke](windows-ble-bridge/README.de.md) verwenden.
3. Erst bearbeiten, wenn die Tastatur ausgelesen ist.
4. Speichern drücken und prüfen, dass das Rücklesen übereinstimmt.

Ziehen Sie eine Taste aus der Liste rechts (Basis, F-Tasten, Modifikatoren, Ebenen usw.), um sie direkt zuzuweisen. Ein Klick auf eine Taste der Tastatur öffnet die Detaileinstellungen für Kombinationen und Tippen / Halten.

USB und Bluetooth nicht gleichzeitig verbinden.

## Firmware schreiben

1. Nur die zu beschreibende Hälfte anschließen und zweimal Reset drücken.
2. Im Reiter Firmware / Verbindung beim Schreiben aus dem Browser die Taste für diese Hälfte drücken.
3. Laufwerk `XIAO-BOOT` wählen und Schreiben erlauben.

Aktuelle Versionen: rechts 2027-01-04, links 2027-01-02. Schlägt es fehl, die UF2 herunterladen und auf das Laufwerk kopieren.

## Hinweise

- **Layout-Erkennung:** Anfangs wird das Tastaturlayout des PCs gelesen und gewählt (Chrome und Edge). Stimmt es nicht, im Menü ändern.
- **Japanisches Layout:** Bei „Japanese“ werden Symbole so gespeichert, wie ein PC mit japanischem Layout sie schreibt. Bei UK, German, French usw. werden Symbole weiterhin wie US behandelt.
- **Makros:** Über die Windows-BLE-Brücke werden sie nicht automatisch gelesen. Schreiben ohne Lesen kann die Makros der Tastatur löschen, daher per USB bearbeiten.
- **Sicherung:** Vor größeren Änderungen die JSON-Datei herunterladen.
- **Alte Seite sichtbar:** mit `Ctrl+Shift+R` neu laden.

## Entwicklung

Statische Dateien ohne Build-Schritt. Tests benötigen Node.js 20 oder neuer.

```bash
npm run syntax-check
npm run smoke-test
```

Zur Eingrenzung von Bluetooth-Problemen gibt es eine [Chrome-Diagnoseerweiterung](chrome-extension/README.de.md). Was auf der Tastatur gespeichert werden kann, steht in [CAPABILITY_MATRIX.md](CAPABILITY_MATRIX.md) (Japanisch).

## Lizenz

Eigener Code steht unter [Apache-2.0](LICENSE). Hinweise Dritter in [NOTICE](NOTICE) und den Dateien. Der Aufbau orientiert sich an [ZMK Studio](https://github.com/zmkfirmware/zmk-studio) und Keyball Link. Zur Signierung der Brücke siehe [Code signing policy](windows-ble-bridge/CODE_SIGNING.md).
