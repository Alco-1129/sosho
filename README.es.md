# Editor web de mapas de teclas SO-SHO

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [ไทย](README.th.md) | Español | [Deutsch](README.de.md)

Aplicación de navegador para editar las teclas del teclado dividido inalámbrico SO-SHO de ELEKIT. No hay que instalar nada.

- https://robo1129-ops.github.io/sosho/
- https://alco-1129.github.io/sosho/

El firmware está en [sosho-firmware](https://github.com/robo1129-ops/sosho-firmware).

## Funciones

| Pestaña | Contenido |
|---|---|
| Mapa de teclas | Teclas por capa, toque/mantener, ambos codificadores |
| Trackball / Trackpad | Asignar teclas que suben o bajan los CPI, el movimiento del trackpad y el desplazamiento; suspensión automática (desactivada o 1–1440 minutos) |
| Macros | Hasta 16 (64 pasos y 512 bytes cada una); se arrastran a una tecla |
| Avanzado | Exportar/importar JSON |
| Firmware / Conexión | Escribir desde el navegador, descargar UF2/ZIP, registro de conexión |

- Idiomas (al principio sigue el idioma del sistema; inglés si no está disponible): 日本語, English, 简体中文, 한국어, ไทย, Español, Deutsch (las traducciones distintas del japonés se generaron automáticamente y no las han revisado hablantes nativos)
- Tema oscuro/claro y cuatro colores de acento
- PDF del mapa de teclas generado en el navegador, sin enviar nada fuera

## Uso

1. Abra la página con Chrome o Edge de escritorio.
2. Conecte la mitad **derecha** (Central) por USB o Bluetooth. Si Windows no la muestra por Bluetooth, use el [puente BLE para Windows](windows-ble-bridge/README.es.md).
3. Edite cuando se haya leído el teclado.
4. Pulse Guardar y compruebe que la lectura coincide.

Arrastre una tecla desde la lista de la derecha (Básicas, Teclas F, Modificadores, Capas, etc.) para asignarla directamente. Haga clic en una tecla del teclado para abrir el editor detallado de combinaciones y toque / mantener.

No conecte USB y Bluetooth a la vez.

## Escribir el firmware

1. Conecte solo la mitad que va a escribir y pulse dos veces el botón de reinicio.
2. En la pestaña Firmware / Conexión, en la escritura desde el navegador, pulse el botón de esa mitad.
3. Elija la unidad `XIAO-BOOT` y permita la escritura.

Versiones actuales: derecha 2027-01-04, izquierda 2027-01-02. Si falla, descargue el UF2 y cópielo en la unidad.

## Avisos

- **Detección de la distribución:** al principio se lee la del PC y se selecciona (Chrome y Edge). Si no es correcta, elija otra en el menú.
- **Distribución japonesa:** con "Japanese", los símbolos se guardan como los caracteres que escribirá un PC con distribución japonesa. En UK, German, French y otras, los símbolos se tratan como US.
- **Macros:** con el puente BLE de Windows no se leen automáticamente. Escribir sin leer puede borrar las macros del teclado; edítelas por USB.
- **Copia de seguridad:** descargue el JSON antes de cambios grandes.
- **Aparece la página antigua:** recargue con `Ctrl+Shift+R`.

## Desarrollo

Archivos estáticos sin compilación. Las pruebas requieren Node.js 20 o posterior.

```bash
npm run syntax-check
npm run smoke-test
```

Hay una [extensión de Chrome de diagnóstico](chrome-extension/README.es.md) para aislar problemas de Bluetooth. Lo que puede guardarse en el teclado está en [CAPABILITY_MATRIX.md](CAPABILITY_MATRIX.md) (en japonés).

## Licencia

El código propio es [Apache-2.0](LICENSE). Los avisos de terceros están en [NOTICE](NOTICE) y en cada archivo. La disposición se inspira en [ZMK Studio](https://github.com/zmkfirmware/zmk-studio) y Keyball Link. Sobre la firma del puente, vea la [Code signing policy](windows-ble-bridge/CODE_SIGNING.md).
