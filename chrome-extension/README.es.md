# Extensión de diagnóstico BLE de SO-SHO

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | Español | [Deutsch](README.de.md)

Extensión de Chrome (Manifest V3) que comprueba Web Bluetooth y la conexión GATT de ZMK Studio al margen de la página pública. No cambia ajustes de Windows, emparejamientos ni firmware.

## Carga

1. Abra `chrome://extensions` y active el modo de desarrollador.
2. Elija **Cargar descomprimida** y seleccione esta carpeta.
3. En la ventana emergente ejecute el diagnóstico, pulse conectar y elija su SO-SHO.

## Qué comprueba

Contexto seguro y compatibilidad con Web Bluetooth, detección del servicio y la característica de ZMK Studio, notificaciones y desconexiones.

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy` es exclusivo de ChromeOS, así que no sustituye al Bluetooth de Windows.
