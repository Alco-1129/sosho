# SO-SHO Windows-BLE-Brücke

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | [Español](README.es.md) | Deutsch

Hilfsprogramm, das die Web-App mit einer bereits gekoppelten SO-SHO verbindet, wenn Chrome unter Windows sie per Bluetooth nicht anzeigt.

## Einrichtung

1. `sosho-windows-ble-bridge-setup.exe` aus der Web-App herunterladen und starten. Weder Administratorrechte noch Python nötig.
2. In der Web-App die Verbindung über die Windows-BLE-Brücke wählen.

Die EXE ist nicht signiert, Windows meldet daher einen unbekannten Herausgeber ([Code signing policy](CODE_SIGNING.md)). Sie wird nach `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge` installiert, startet bei der Anmeldung und nimmt nur Verbindungen der SO-SHO Web-App an.

## Beenden und entfernen

`sosho_ble_bridge` im Task-Manager beenden. Zum Entfernen `uninstall-windows.ps1` im Installationsordner ausführen.

## Fehlersuche

- Installationsprotokoll: `%TEMP%\sosho-windows-ble-bridge-install.log`
- Klappt die Verbindung nicht, die Tastatur in den Windows-Bluetooth-Einstellungen einmal trennen und erneut versuchen.
- Makros per USB bearbeiten.

## Für Entwickler

Mit Python 3.10 oder neuer:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

Für einen neuen unsignierten Installer zuerst die Brücke bauen, dann im Wurzelverzeichnis des Repositorys ausführen:

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
