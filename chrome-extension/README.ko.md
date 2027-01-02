# SO-SHO BLE 진단 확장

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | 한국어 | [ไทย](README.th.md) | [Español](README.es.md) | [Deutsch](README.de.md)

공개 페이지와 별도로 Web Bluetooth와 ZMK Studio GATT 연결을 확인하는 Chrome 확장(Manifest V3)입니다. Windows 설정, 페어링, 펌웨어는 변경하지 않습니다.

## 불러오기

1. `chrome://extensions`를 열고 개발자 모드를 켭니다.
2. ‘압축해제된 확장 프로그램을 로드합니다’에서 이 폴더를 선택합니다.
3. 팝업에서 브라우저 진단을 실행한 뒤 연결을 눌러 SO-SHO를 선택합니다.

## 확인 항목

보안 컨텍스트와 Web Bluetooth 지원, ZMK Studio 서비스와 특성 검색, 알림과 연결 해제 이벤트.

- Service: `00000000-0196-6107-c967-c5cfb1c2482a`
- Characteristic: `00000001-0196-6107-c967-c5cfb1c2482a`

`chrome.bluetoothLowEnergy`는 ChromeOS 전용이므로 이 확장은 Windows Bluetooth를 대체하지 않습니다.
