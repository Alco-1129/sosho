# Puente BLE para Windows de SO-SHO

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | Español | [Deutsch](README.de.md)

Aplicación auxiliar que conecta la web con un SO-SHO ya emparejado cuando Chrome en Windows no lo muestra por Bluetooth.

## Instalación

1. Descargue `sosho-windows-ble-bridge-setup.exe` desde la web y ejecútelo. No requiere permisos de administrador ni Python.
2. En la web, pulse conectar con el puente BLE de Windows.

El EXE no está firmado, así que Windows indica un editor desconocido ([Code signing policy](CODE_SIGNING.md)). Se instala en `%LOCALAPPDATA%\SO-SHO\windows-ble-bridge`, arranca al iniciar sesión y solo acepta conexiones de la web de SO-SHO.

## Cerrar y desinstalar

Finalice `sosho_ble_bridge` en el Administrador de tareas. Para desinstalar, ejecute `uninstall-windows.ps1` en la carpeta de instalación.

## Problemas

- Registro de instalación: `%TEMP%\sosho-windows-ble-bridge-install.log`
- Si no conecta, desconecte una vez el teclado en la configuración de Bluetooth de Windows y reintente.
- Edite las macros por USB.

## Para desarrolladores

Con Python 3.10 o posterior:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup-windows.ps1
```

Para regenerar un instalador sin firma, compile primero el puente y ejecute desde la raíz del repositorio:

```powershell
./windows-ble-bridge/build-release.ps1 -Phase installer -BridgePath <sosho_ble_bridge.exe> -AllowUnsigned
```
