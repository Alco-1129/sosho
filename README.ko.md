# SO-SHO 웹 키맵 편집기

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | 한국어 | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

ELEKIT의 무선 분할 키보드 SO-SHO의 키 배치를 브라우저에서 편집하는 앱입니다. 설치가 필요 없습니다.

- https://robo1129-ops.github.io/sosho/
- https://alco-1129.github.io/sosho/

펌웨어는 [sosho-firmware](https://github.com/robo1129-ops/sosho-firmware)에 있습니다.

## 기능

| 탭 | 내용 |
|---|---|
| 키맵 | 레이어별 키, 탭/홀드, 좌우 로터리 인코더 |
| 트랙볼 / 트랙패드 | CPI, 트랙패드 이동량, 스크롤 양을 조절하는 키 할당, 자동 절전(끔 또는 1~1440분) |
| 매크로 | 최대 16개(각 64단계, 512바이트), 키로 끌어서 할당 |
| 고급 설정 | JSON 내보내기/가져오기 |
| 펌웨어 / 연결 | 브라우저에서 쓰기, UF2/ZIP 다운로드, 연결 로그 |

- 표시 언어(처음에는 시스템 언어를 따르며, 지원하지 않으면 영어): 日本語, English, 简体中文, 한국어, ไทย, Español, Deutsch (일본어 외 번역은 기계적으로 작성되었으며 원어민 검수를 받지 않았습니다)
- 다크/라이트 테마, 강조색 4가지
- 키맵 PDF 생성(브라우저 안에서 생성하며 외부로 전송하지 않습니다)

## 사용법

1. PC의 Chrome 또는 Edge로 엽니다.
2. **오른쪽**(Central)을 USB 또는 Bluetooth로 연결합니다. Windows의 Bluetooth 목록에 나오지 않으면 [Windows BLE 브리지](windows-ble-bridge/README.ko.md)를 사용합니다.
3. 장치를 읽은 뒤 편집합니다.
4. 저장을 누르고 다시 읽은 내용이 일치하는지 확인합니다.

오른쪽 목록(기본, F 키, 수정자 키, 레이어 등)에서 끌어다 놓으면 바로 할당됩니다. 키보드의 키를 클릭하면 조합과 탭/홀드 상세 설정이 열립니다.

USB와 Bluetooth를 동시에 연결하지 마세요.

## 펌웨어 쓰기

1. 쓸 쪽만 USB로 연결하고 리셋 버튼을 두 번 누릅니다.
2. ‘펌웨어 / 연결’ 탭의 브라우저 쓰기에서 해당 쪽 버튼을 누릅니다.
3. `XIAO-BOOT` 드라이브를 선택하고 쓰기를 허용합니다.

현재 버전: 오른쪽 2027-01-03, 왼쪽 2027-01-02. 실패하면 UF2를 내려받아 드라이브에 복사하세요.

## 주의

- **배열 자동 감지:** 처음에는 PC의 키보드 배열을 읽어 선택합니다(Chrome, Edge). 다르면 메뉴에서 바꾸세요.
- **일본어 배열:** 배열을 ‘Japanese’로 선택하면 기호는 일본어 배열 PC에서 실제로 입력되는 문자로 저장됩니다. UK, German, French 등은 기호를 US로 처리합니다.
- **매크로:** Windows BLE 브리지 연결에서는 자동으로 읽지 않습니다. 읽지 않고 쓰면 키보드의 매크로가 지워질 수 있으므로 USB로 편집하세요.
- **백업:** 크게 바꾸기 전에 JSON을 내려받으세요.
- **이전 화면이 보일 때:** `Ctrl+Shift+R`로 다시 불러옵니다.

## 개발

빌드가 필요 없는 정적 파일입니다. 테스트에는 Node.js 20 이상이 필요합니다.

```bash
npm run syntax-check
npm run smoke-test
```

Bluetooth 문제 확인에는 [진단용 Chrome 확장](chrome-extension/README.ko.md)을 사용할 수 있습니다. 저장 가능한 범위는 [CAPABILITY_MATRIX.md](CAPABILITY_MATRIX.md)(일본어)를 참조하세요.

## 라이선스

자체 코드는 [Apache-2.0](LICENSE)입니다. 제삼자 고지는 [NOTICE](NOTICE)와 각 파일을 따릅니다. 화면 구성은 [ZMK Studio](https://github.com/zmkfirmware/zmk-studio)와 Keyball Link를 참고했습니다. Windows 브리지의 서명 상태는 [Code signing policy](windows-ble-bridge/CODE_SIGNING.md)를 참조하세요.
