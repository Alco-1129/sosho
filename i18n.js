/* Readable key names, and translation of the Japanese UI strings that the editor
 * scripts write into the page. Each row: ja, en, zh-CN, ko, th, es, de.
 * {0}, {1}… stand for variable parts, which are translated too. */
(function (root) {
  'use strict';

  var LANGUAGES = ['ja', 'en', 'zh-CN', 'ko', 'th', 'es', 'de'];
  var rows = [
    // key list
    ['タップダンス', 'Tap dance', '多击', '탭 댄스', 'แท็ปแดนซ์', 'Tap dance', 'Tap Dance'],
    ['タップの回数と長押しで、別々の動作をします。番号をキーに割り当てます。', 'Different actions for one, two or three taps and hold. Assign the number to a key.', '单击、双击、三击和长按执行不同动作。将编号分配给按键。', '탭 횟수와 길게 누르기에 따라 다른 동작을 합니다. 번호를 키에 할당하세요.', 'ทำงานต่างกันตามจำนวนครั้งที่แตะและการกดค้าง กำหนดหมายเลขให้ปุ่ม', 'Acciones distintas según los toques y la pulsación larga. Asigne el número a una tecla.', 'Je nach Anzahl der Tipps und Halten eine andere Aktion. Die Nummer einer Taste zuweisen.'],
    ['タップダンスを実行', 'Run a tap dance', '执行多击', '탭 댄스 실행', 'เรียกใช้แท็ปแดนซ์', 'Ejecutar tap dance', 'Tap Dance ausführen'],
    ['タップダンスの中身', 'Tap dance contents', '多击内容', '탭 댄스 내용', 'เนื้อหาแท็ปแดนซ์', 'Contenido del tap dance', 'Inhalt des Tap Dance'],
    ['番号', 'Number', '编号', '번호', 'หมายเลข', 'Número', 'Nummer'],
    ['1回タップ', '1 tap', '单击', '1회 탭', 'แตะ 1 ครั้ง', '1 toque', '1× tippen'],
    ['2回タップ', '2 taps', '双击', '2회 탭', 'แตะ 2 ครั้ง', '2 toques', '2× tippen'],
    ['3回タップ', '3 taps', '三击', '3회 탭', 'แตะ 3 ครั้ง', '3 toques', '3× tippen'],
    ['長押し', 'Hold', '长按', '길게 누르기', 'กดค้าง', 'Mantener', 'Halten'],
    ['判定時間（ミリ秒）', 'Tapping term (ms)', '判定时间（毫秒）', '판정 시간(밀리초)', 'เวลาตัดสิน (มิลลิวินาที)', 'Tiempo de decisión (ms)', 'Entscheidungszeit (ms)'],
    ['実機に保存', 'Save to keyboard', '保存到键盘', '키보드에 저장', 'บันทึกลงคีย์บอร์ด', 'Guardar en el teclado', 'Auf Tastatur speichern'],
    ['削除', 'Delete', '删除', '삭제', 'ลบ', 'Eliminar', 'Löschen'],
    ['接続すると、実機の内容を読み書きできます。', 'Connect to read and write the keyboard.', '连接后即可读写键盘内容。', '연결하면 키보드 내용을 읽고 쓸 수 있습니다.', 'เชื่อมต่อเพื่ออ่านและเขียนคีย์บอร์ด', 'Conecte para leer y escribir el teclado.', 'Verbinden, um die Tastatur zu lesen und zu schreiben.'],
    ['読み込み中…', 'Loading…', '读取中…', '읽는 중…', 'กำลังอ่าน…', 'Leyendo…', 'Wird gelesen…'],
    ['実機の内容を表示しています。', 'Showing what the keyboard holds.', '显示键盘中的内容。', '키보드의 내용을 표시합니다.', 'แสดงข้อมูลในคีย์บอร์ด', 'Mostrando el contenido del teclado.', 'Inhalt der Tastatur wird angezeigt.'],
    ['この番号は未設定です。', 'This number is empty.', '该编号尚未设置。', '이 번호는 설정되지 않았습니다.', 'หมายเลขนี้ยังไม่ได้ตั้งค่า', 'Este número está vacío.', 'Diese Nummer ist leer.'],
    ['読み込めません。右側のファームウェアを2027-01-04以降に更新してください。', 'Cannot read. Update the right half to firmware 2027-01-04 or later.', '无法读取。请将右侧固件更新到 2027-01-04 或更新版本。', '읽을 수 없습니다. 오른쪽 펌웨어를 2027-01-04 이상으로 업데이트하세요.', 'อ่านไม่ได้ โปรดอัปเดตเฟิร์มแวร์ด้านขวาเป็น 2027-01-04 ขึ้นไป', 'No se puede leer. Actualice la mitad derecha a 2027-01-04 o posterior.', 'Nicht lesbar. Rechte Hälfte auf Firmware 2027-01-04 oder neuer aktualisieren.'],
    ['この操作はタップダンスに使えません。', 'This action cannot be used in a tap dance.', '该操作无法用于多击。', '이 동작은 탭 댄스에 사용할 수 없습니다.', 'การทำงานนี้ใช้กับแท็ปแดนซ์ไม่ได้', 'Esta acción no se puede usar en un tap dance.', 'Diese Aktion ist im Tap Dance nicht möglich.'],
    ['1回タップを選んでください。', 'Choose the action for 1 tap.', '请选择单击动作。', '1회 탭 동작을 선택하세요.', 'เลือกการทำงานของการแตะ 1 ครั้ง', 'Elija la acción de 1 toque.', 'Bitte die Aktion für 1× tippen wählen.'],
    ['保存しました。キー一覧の Tap Dance をキーに割り当てて、右上の「保存」を押してください。', 'Saved. Assign the Tap Dance from the list to a key, then press Save at the top right.', '已保存。请将列表中的 Tap Dance 分配给按键，然后点击右上角的“保存”。', '저장했습니다. 목록의 Tap Dance를 키에 할당한 뒤 오른쪽 위의 "저장"을 누르세요.', 'บันทึกแล้ว กำหนด Tap Dance จากรายการให้ปุ่ม แล้วกด “บันทึก” มุมขวาบน', 'Guardado. Asigne el Tap Dance de la lista a una tecla y pulse Guardar arriba a la derecha.', 'Gespeichert. Tap Dance aus der Liste einer Taste zuweisen und oben rechts auf Speichern klicken.'],
    ['保存できませんでした。接続とファームウェアを確認してください。', 'Could not save. Check the connection and firmware.', '保存失败。请检查连接和固件。', '저장하지 못했습니다. 연결과 펌웨어를 확인하세요.', 'บันทึกไม่ได้ ตรวจสอบการเชื่อมต่อและเฟิร์มแวร์', 'No se pudo guardar. Revise la conexión y el firmware.', 'Speichern fehlgeschlagen. Verbindung und Firmware prüfen.'],
    ['削除できませんでした。', 'Could not delete.', '删除失败。', '삭제하지 못했습니다.', 'ลบไม่ได้', 'No se pudo eliminar.', 'Löschen fehlgeschlagen.'],
    ['マクロの中身は「マクロ」タブで作成して実機に保存します。番号が対応します。', 'Create each macro on the Macros tab and save it to the keyboard. The numbers match.', '宏内容在“宏”页创建并保存到键盘，编号一一对应。', '매크로 내용은 "매크로" 탭에서 만들어 키보드에 저장합니다. 번호가 대응합니다.', 'สร้างเนื้อหามาโครในแท็บ “มาโคร” แล้วบันทึกลงคีย์บอร์ด หมายเลขตรงกัน', 'Cree cada macro en la pestaña Macros y guárdela en el teclado. Los números coinciden.', 'Makros im Reiter „Makros“ erstellen und auf der Tastatur speichern. Die Nummern entsprechen sich.'],
    ['マクロを実行', 'Run a macro', '执行宏', '매크로 실행', 'เรียกใช้มาโคร', 'Ejecutar macro', 'Makro ausführen'],
    ['選択中の位置: {0}', 'Selected position: {0}', '所选位置：{0}', '선택 위치: {0}', 'ตำแหน่งที่เลือก: {0}', 'Posición seleccionada: {0}', 'Ausgewählte Position: {0}'],
    ['レイヤー', 'Layers', '层', '레이어', 'เลเยอร์', 'Capas', 'Ebenen'],
    ['基本', 'Basic', '基本', '기본', 'พื้นฐาน', 'Básicas', 'Basis'],
    ['文字・数字・記号と、移動や編集のキーです。', 'Letters, numbers, punctuation, navigation and editing keys.', '字母、数字、符号以及移动和编辑键。', '문자, 숫자, 기호와 이동·편집 키입니다.', 'ตัวอักษร ตัวเลข สัญลักษณ์ และปุ่มเลื่อนและแก้ไข', 'Letras, números, signos, navegación y edición.', 'Buchstaben, Ziffern, Zeichen, Navigation und Bearbeitung.'],
    ['文字', 'Letters', '字母', '문자', 'ตัวอักษร', 'Letras', 'Buchstaben'],
    ['数字', 'Numbers', '数字', '숫자', 'ตัวเลข', 'Números', 'Ziffern'],
    ['入力・編集', 'Typing and editing', '输入与编辑', '입력·편집', 'พิมพ์และแก้ไข', 'Escritura y edición', 'Eingabe und Bearbeitung'],
    ['移動', 'Navigation', '移动', '이동', 'การเลื่อน', 'Navegación', 'Navigation'],
    ['記号', 'Symbols', '符号', '기호', 'สัญลักษณ์', 'Símbolos', 'Zeichen'],
    ['割り当てなし', 'No key', '不分配', '할당 없음', 'ไม่กำหนดปุ่ม', 'Sin tecla', 'Keine Taste'],
    ['▽ 透過', '▽ Transparent', '▽ 透传', '▽ 투과', '▽ โปร่งใส', '▽ Transparente', '▽ Transparent'],
    ['✕ 無効', '✕ Disabled', '✕ 无效', '✕ 비활성', '✕ ปิดใช้งาน', '✕ Desactivada', '✕ Deaktiviert'],
    ['Fキー', 'F keys', 'F 键', 'F 키', 'ปุ่ม F', 'Teclas F', 'F-Tasten'],
    ['ファンクションキーと、画面操作のキーです。', 'Function keys and screen-related keys.', '功能键和屏幕操作键。', '기능 키와 화면 조작 키입니다.', 'ปุ่มฟังก์ชันและปุ่มควบคุมหน้าจอ', 'Teclas de función y de pantalla.', 'Funktions- und Bildschirmtasten.'],
    ['ファンクションキー', 'Function keys', '功能键', '기능 키', 'ปุ่มฟังก์ชัน', 'Teclas de función', 'Funktionstasten'],
    ['拡張ファンクションキー', 'Extended function keys', '扩展功能键', '확장 기능 키', 'ปุ่มฟังก์ชันเสริม', 'Teclas de función ampliadas', 'Erweiterte Funktionstasten'],
    ['その他', 'Other', '其他', '기타', 'อื่นๆ', 'Otras', 'Sonstige'],
    ['修飾キー', 'Modifiers', '修饰键', '수정자 키', 'ปุ่มร่วม', 'Modificadores', 'Modifikatoren'],
    ['単独で使う修飾キーです。同時押しは、キーをクリックして装飾キーを選びます。', 'Modifiers on their own. For combinations, click a key and tick the modifiers.', '单独使用的修饰键。组合键请点击按键后勾选修饰键。', '단독으로 쓰는 수정자 키입니다. 조합은 키를 클릭해 수정자를 선택하세요.', 'ปุ่มร่วมแบบเดี่ยว หากต้องการกดร่วม ให้คลิกปุ่มแล้วเลือกปุ่มร่วม', 'Modificadores solos. Para combinaciones, haga clic en una tecla y márquelos.', 'Einzelne Modifikatoren. Für Kombinationen eine Taste anklicken und Modifikatoren wählen.'],
    ['右 Ctrl', 'Right Ctrl', '右 Ctrl', '오른쪽 Ctrl', 'Ctrl ขวา', 'Ctrl derecho', 'Strg rechts'],
    ['右 Shift', 'Right Shift', '右 Shift', '오른쪽 Shift', 'Shift ขวา', 'Shift derecho', 'Umschalt rechts'],
    ['右 Alt', 'Right Alt', '右 Alt', '오른쪽 Alt', 'Alt ขวา', 'Alt derecho', 'Alt rechts'],
    ['右 Win', 'Right Win', '右 Win', '오른쪽 Win', 'Win ขวา', 'Win derecho', 'Win rechts'],
    ['レイヤーを切り替えるキーです。番号は上のLayerと同じです。', 'Layer switching keys. The numbers match the Layer buttons above.', '切换层的按键。编号与上方的 Layer 一致。', '레이어 전환 키입니다. 번호는 위의 Layer와 같습니다.', 'ปุ่มสลับเลเยอร์ หมายเลขตรงกับ Layer ด้านบน', 'Teclas de capa. Los números coinciden con los botones Layer.', 'Ebenentasten. Die Nummern entsprechen den Layer-Schaltflächen oben.'],
    ['押している間だけ切り替え (MO)', 'While held (MO)', '按住时切换 (MO)', '누르는 동안 전환 (MO)', 'สลับขณะกดค้าง (MO)', 'Mientras se mantiene (MO)', 'Während gehalten (MO)'],
    ['押すたびに切り替え / 解除 (TG)', 'Toggle on / off (TG)', '按一次开启／关闭 (TG)', '누를 때마다 켜기/끄기 (TG)', 'กดเพื่อเปิด/ปิด (TG)', 'Activar / desactivar (TG)', 'Ein-/Ausschalten (TG)'],
    ['このレイヤーへ移動 (TO)', 'Move to layer (TO)', '切换到该层 (TO)', '해당 레이어로 이동 (TO)', 'ย้ายไปเลเยอร์ (TO)', 'Ir a la capa (TO)', 'Zur Ebene wechseln (TO)'],
    ['次の1キーだけ切り替え (OSL)', 'For the next key only (OSL)', '仅下一个按键 (OSL)', '다음 한 키만 전환 (OSL)', 'เฉพาะปุ่มถัดไป (OSL)', 'Solo la siguiente tecla (OSL)', 'Nur für die nächste Taste (OSL)'],
    ['Shiftを使う記号です。選んだ文字がそのまま入力されます。', 'Symbols typed with Shift. The chosen character is typed as shown.', '需要 Shift 的符号。按所选字符原样输入。', 'Shift를 쓰는 기호입니다. 선택한 문자가 그대로 입력됩니다.', 'สัญลักษณ์ที่ใช้ Shift จะพิมพ์ตามอักขระที่เลือก', 'Símbolos con Shift. Se escribe el carácter elegido.', 'Zeichen mit Umschalttaste. Es wird das gewählte Zeichen getippt.'],
    ['Shiftを使う記号', 'Shift symbols', 'Shift 符号', 'Shift 기호', 'สัญลักษณ์ Shift', 'Símbolos con Shift', 'Umschalt-Zeichen'],
    ['Windowsの日本語入力で使うLANG/INTキーです。', 'LANG/INT keys used by Japanese input on Windows.', 'Windows 日语输入使用的 LANG/INT 键。', 'Windows 일본어 입력에 쓰는 LANG/INT 키입니다.', 'ปุ่ม LANG/INT สำหรับป้อนภาษาญี่ปุ่นบน Windows', 'Teclas LANG/INT para la entrada japonesa en Windows.', 'LANG/INT-Tasten für die japanische Eingabe unter Windows.'],
    ['日本語入力', 'Japanese input', '日语输入', '일본어 입력', 'ป้อนภาษาญี่ปุ่น', 'Entrada japonesa', 'Japanische Eingabe'],
    ['標準Consumer HIDのメディア操作です。', 'Standard Consumer HID media controls.', '标准 Consumer HID 媒体控制。', '표준 Consumer HID 미디어 조작입니다.', 'การควบคุมสื่อแบบ Consumer HID มาตรฐาน', 'Controles multimedia Consumer HID estándar.', 'Standard-Mediensteuerung (Consumer HID).'],
    ['マウス・本体', 'Mouse & device', '鼠标与设备', '마우스·본체', 'เมาส์และอุปกรณ์', 'Ratón y dispositivo', 'Maus & Gerät'],
    ['マウス操作と、本体の調整・接続先の切り替えです。', 'Mouse actions, device adjustments and Bluetooth profiles.', '鼠标操作、设备调节和蓝牙连接目标切换。', '마우스 조작과 본체 조정·연결 대상 전환입니다.', 'การใช้เมาส์ การปรับอุปกรณ์ และสลับโปรไฟล์ Bluetooth', 'Acciones de ratón, ajustes y perfiles Bluetooth.', 'Mausaktionen, Geräteeinstellungen und Bluetooth-Profile.'],
    ['ホイール・スクロール', 'Wheel and scrolling', '滚轮与滚动', '휠·스크롤', 'ล้อและการเลื่อน', 'Rueda y desplazamiento', 'Rad und Scrollen'],
    ['感度', 'Sensitivity', '灵敏度', '감도', 'ความไว', 'Sensibilidad', 'Empfindlichkeit'],
    ['特殊', 'Special', '特殊', '특수', 'พิเศษ', 'Especiales', 'Spezial'],
    ['再起動と、ファームウェア書き込みモードへの切り替えです。', 'Restart and firmware flashing mode.', '重启和固件写入模式。', '재시작과 펌웨어 쓰기 모드 전환입니다.', 'รีสตาร์ตและโหมดเขียนเฟิร์มแวร์', 'Reinicio y modo de grabación de firmware.', 'Neustart und Firmware-Flashmodus.'],
    ['本体の操作', 'Device actions', '设备操作', '본체 조작', 'การทำงานของอุปกรณ์', 'Acciones del dispositivo', 'Geräteaktionen'],
    ['左側ブートローダー', 'Left bootloader', '左侧引导程序', '왼쪽 부트로더', 'บูตโหลดเดอร์ซ้าย', 'Bootloader izquierdo', 'Linker Bootloader'],
    // header, tabs, common
    ['未接続', 'Not connected', '未连接', '연결 안 됨', 'ไม่ได้เชื่อมต่อ', 'Sin conexión', 'Nicht verbunden'],
    ['接続エラー', 'Connection error', '连接错误', '연결 오류', 'เชื่อมต่อผิดพลาด', 'Error de conexión', 'Verbindungsfehler'],
    ['接続済み', 'Connected', '已连接', '연결됨', 'เชื่อมต่อแล้ว', 'Conectado', 'Verbunden'],
    ['{0}接続済み', '{0} connected', '{0} 已连接', '{0} 연결됨', 'เชื่อมต่อ {0} แล้ว', '{0} conectado', '{0} verbunden'],
    ['未接続 / USB・BLE RPC未接続', 'Not connected (USB / BLE RPC)', '未连接（USB / BLE RPC）', '연결 안 됨 (USB / BLE RPC)', 'ไม่ได้เชื่อมต่อ (USB / BLE RPC)', 'Sin conexión (RPC USB / BLE)', 'Nicht verbunden (USB / BLE RPC)'],
    ['閉じる', 'Close', '关闭', '닫기', 'ปิด', 'Cerrar', 'Schließen'],
    ['未設定', 'Unassigned', '未设置', '미설정', 'ยังไม่กำหนด', 'Sin asignar', 'Nicht belegt'],
    ['検索', 'Search', '搜索', '검색', 'ค้นหา', 'Buscar', 'Suchen'],
    ['名前', 'Name', '名称', '이름', 'ชื่อ', 'Nombre', 'Name'],
    ['{0}回', '{0} taps', '{0} 次', '{0}회', '{0} ครั้ง', '{0} toques', '{0}× tippen'],
    ['アクセントカラー', 'Accent colour', '强调色', '강조 색상', 'สีเน้น', 'Color de acento', 'Akzentfarbe'],
    ['アクセントカラー: {0}', 'Accent colour: {0}', '强调色：{0}', '강조 색상: {0}', 'สีเน้น: {0}', 'Color de acento: {0}', 'Akzentfarbe: {0}'],
    // keymap view
    ['左側 · ロータリーエンコーダー', 'Left · rotary encoder', '左侧 · 旋转编码器', '왼쪽 · 로터리 인코더', 'ซ้าย · โรตารีเอนโค้ดเดอร์', 'Izquierda · encoder', 'Links · Drehgeber'],
    ['右側 · ロータリーエンコーダー', 'Right · rotary encoder', '右侧 · 旋转编码器', '오른쪽 · 로터리 인코더', 'ขวา · โรตารีเอนโค้ดเดอร์', 'Derecha · encoder', 'Rechts · Drehgeber'],
    ['割り当て（回転方向を選択）', 'Assign (choose a direction)', '分配（选择旋转方向）', '할당 (회전 방향 선택)', 'กำหนด (เลือกทิศหมุน)', 'Asignar (elige el giro)', 'Belegen (Drehrichtung wählen)'],
    ['Assignment（回転方向を選択）', 'Assign (choose a direction)', '分配（选择旋转方向）', '할당 (회전 방향 선택)', 'กำหนด (เลือกทิศหมุน)', 'Asignar (elige el giro)', 'Belegen (Drehrichtung wählen)'],
    ['↺ 左回転', '↺ Turn left', '↺ 左旋', '↺ 왼쪽 회전', '↺ หมุนซ้าย', '↺ Giro izquierdo', '↺ Linksdrehung'],
    ['↻ 右回転', '↻ Turn right', '↻ 右旋', '↻ 오른쪽 회전', '↻ หมุนขวา', '↻ Giro derecho', '↻ Rechtsdrehung'],
    ['左側 ↺ 左回転 割り当て', 'Left encoder, turn left', '左编码器左旋', '왼쪽 인코더 왼쪽 회전', 'เอนโค้ดเดอร์ซ้าย หมุนซ้าย', 'Encoder izquierdo, giro izquierdo', 'Linker Drehgeber, links'],
    ['左側 ↻ 右回転 割り当て', 'Left encoder, turn right', '左编码器右旋', '왼쪽 인코더 오른쪽 회전', 'เอนโค้ดเดอร์ซ้าย หมุนขวา', 'Encoder izquierdo, giro derecho', 'Linker Drehgeber, rechts'],
    ['右側 ↺ 左回転 割り当て', 'Right encoder, turn left', '右编码器左旋', '오른쪽 인코더 왼쪽 회전', 'เอนโค้ดเดอร์ขวา หมุนซ้าย', 'Encoder derecho, giro izquierdo', 'Rechter Drehgeber, links'],
    ['右側 ↻ 右回転 割り当て', 'Right encoder, turn right', '右编码器右旋', '오른쪽 인코더 오른쪽 회전', 'เอนโค้ดเดอร์ขวา หมุนขวา', 'Encoder derecho, giro derecho', 'Rechter Drehgeber, rechts'],
    ['キーを選択してください', 'Select a key', '请选择按键', '키를 선택하세요', 'เลือกปุ่ม', 'Selecciona una tecla', 'Taste wählen'],
    ['レイヤー選択', 'Layer selection', '选择层', '레이어 선택', 'เลือกเลเยอร์', 'Selección de capa', 'Ebenenwahl'],
    ['キーボード配列', 'Keyboard layout', '键盘布局', '키보드 배열', 'ผังแป้นพิมพ์', 'Distribución del teclado', 'Tastaturlayout'],
    ['キーボード表示倍率', 'Keyboard zoom', '键盘缩放', '키보드 확대', 'ขยายแป้นพิมพ์', 'Zoom del teclado', 'Tastatur-Zoom'],
    ['キーマップ読み込み前', 'Keymap not loaded yet', '尚未读取键位', '키맵을 아직 읽지 않음', 'ยังไม่ได้อ่านคีย์แมป', 'Mapa aún no leído', 'Keymap noch nicht gelesen'],
    ['左手側 行 {0} / 列 {1} 読み込み前', 'Left, row {0}, column {1}, not loaded', '左手 第{0}行第{1}列，未读取', '왼손 {0}행 {1}열, 읽기 전', 'ซ้าย แถว {0} คอลัมน์ {1} ยังไม่ได้อ่าน', 'Izquierda, fila {0}, columna {1}, sin leer', 'Links, Zeile {0}, Spalte {1}, nicht gelesen'],
    ['右手側 行 {0} / 列 {1} 読み込み前', 'Right, row {0}, column {1}, not loaded', '右手 第{0}行第{1}列，未读取', '오른손 {0}행 {1}열, 읽기 전', 'ขวา แถว {0} คอลัมน์ {1} ยังไม่ได้อ่าน', 'Derecha, fila {0}, columna {1}, sin leer', 'Rechts, Zeile {0}, Spalte {1}, nicht gelesen'],
    ['左手側 行 {0} / 列 {1} {2}', 'Left, row {0}, column {1}: {2}', '左手 第{0}行第{1}列：{2}', '왼손 {0}행 {1}열: {2}', 'ซ้าย แถว {0} คอลัมน์ {1}: {2}', 'Izquierda, fila {0}, columna {1}: {2}', 'Links, Zeile {0}, Spalte {1}: {2}'],
    ['右手側 行 {0} / 列 {1} {2}', 'Right, row {0}, column {1}: {2}', '右手 第{0}行第{1}列：{2}', '오른손 {0}행 {1}열: {2}', 'ขวา แถว {0} คอลัมน์ {1}: {2}', 'Derecha, fila {0}, columna {1}: {2}', 'Rechts, Zeile {0}, Spalte {1}: {2}'],
    ['通常入力。右手親指のMO {0}を押してLayer {1}へ切り替えます。', 'Normal typing. Hold MO {0} under the right thumb for layer {1}.', '常规输入。按住右手拇指的 MO {0} 切换到层 {1}。', '일반 입력. 오른손 엄지의 MO {0}를 누르면 레이어 {1}.', 'พิมพ์ปกติ กด MO {0} ที่นิ้วโป้งขวาเพื่อไปเลเยอร์ {1}', 'Escritura normal. Mantén MO {0} (pulgar derecho) para la capa {1}.', 'Normale Eingabe. MO {0} am rechten Daumen halten für Ebene {1}.'],
    // palette
    ['キーコードを検索', 'Search keycodes', '搜索键码', '키코드 검색', 'ค้นหาคีย์โค้ด', 'Buscar códigos', 'Keycodes suchen'],
    ['アクション一覧', 'Actions', '动作列表', '동작 목록', 'รายการแอ็กชัน', 'Acciones', 'Aktionen'],
    ['{0}をキーマップへドラッグ', 'Drag {0} onto the keymap', '将 {0} 拖到键位上', '{0}을(를) 키맵으로 드래그', 'ลาก {0} ไปที่คีย์แมป', 'Arrastra {0} al mapa', '{0} auf die Belegung ziehen'],
    ['{0}をキーマップへ割り当て', 'Assign {0} to the keymap', '将 {0} 分配到键位', '{0}을(를) 키맵에 할당', 'กำหนด {0} ลงคีย์แมป', 'Asignar {0} al mapa', '{0} belegen'],
    ['{0}をドラッグして割り当て', 'Drag {0} to assign', '拖动 {0} 进行分配', '{0}을(를) 드래그해 할당', 'ลาก {0} เพื่อกำหนด', 'Arrastra {0} para asignar', '{0} zum Belegen ziehen'],
    ['{0}をマクロへ追加', 'Add {0} to the macro', '将 {0} 添加到宏', '{0}을(를) 매크로에 추가', 'เพิ่ม {0} ลงมาโคร', 'Añadir {0} a la macro', '{0} zum Makro hinzufügen'],
    ['{0}をキーへドラッグ', 'Drag {0} onto a key', '将 {0} 拖到按键上', '{0}을(를) 키로 드래그', 'ลาก {0} ไปที่ปุ่ม', 'Arrastra {0} a una tecla', '{0} auf eine Taste ziehen'],
    ['通常キー', 'Basic keys', '常规按键', '일반 키', 'ปุ่มปกติ', 'Teclas básicas', 'Normale Tasten'],
    ['修飾キー / 機能', 'Modifiers / functions', '修饰键 / 功能', '수정자 / 기능', 'ปุ่มร่วม / ฟังก์ชัน', 'Modificadores / funciones', 'Modifikatoren / Funktionen'],
    ['修飾キー / レイヤー', 'Modifiers / layers', '修饰键 / 层', '수정자 / 레이어', 'ปุ่มร่วม / เลเยอร์', 'Modificadores / capas', 'Modifikatoren / Ebenen'],
    ['ファンクション', 'Function keys', '功能键', '기능 키', 'ปุ่มฟังก์ชัน', 'Teclas de función', 'Funktionstasten'],
    ['レイヤー操作', 'Layer actions', '层操作', '레이어 동작', 'การทำงานเลเยอร์', 'Capas', 'Ebenenaktionen'],
    ['マウス / デバイス', 'Mouse / device', '鼠标 / 设备', '마우스 / 장치', 'เมาส์ / อุปกรณ์', 'Ratón / dispositivo', 'Maus / Gerät'],
    ['特殊キー', 'Special keys', '特殊键', '특수 키', 'ปุ่มพิเศษ', 'Teclas especiales', 'Sondertasten'],
    ['ASCII文字', 'ASCII characters', 'ASCII 字符', 'ASCII 문자', 'อักขระ ASCII', 'Caracteres ASCII', 'ASCII-Zeichen'],
    ['日本語 / JIS', 'Japanese / JIS', '日语 / JIS', '일본어 / JIS', 'ญี่ปุ่น / JIS', 'Japonés / JIS', 'Japanisch / JIS'],
    ['日本語/JIS', 'Japanese/JIS', '日语/JIS', '일본어/JIS', 'ญี่ปุ่น/JIS', 'Japonés/JIS', 'Japanisch/JIS'],
    ['デバイスアクション', 'Device actions', '设备动作', '장치 동작', 'แอ็กชันอุปกรณ์', 'Acciones del dispositivo', 'Geräteaktionen'],
    ['マウスボタン、ホイール、CPI、スクロールモードをキーへ割り当てます。音量・再生・ミュートはMEDIAタブから選択します。', 'Assign mouse buttons, wheel, CPI and scroll mode to keys. Volume, playback and mute are on the MEDIA tab.', '将鼠标键、滚轮、CPI 和滚动模式分配给按键。音量、播放和静音在 MEDIA 标签页。', '마우스 버튼, 휠, CPI, 스크롤 모드를 키에 할당합니다. 음량·재생·음소거는 MEDIA 탭에 있습니다.', 'กำหนดปุ่มเมาส์ ล้อ CPI และโหมดเลื่อนให้ปุ่ม เสียงและการเล่นอยู่ที่แท็บ MEDIA', 'Asigna botones de ratón, rueda, CPI y desplazamiento. Volumen y reproducción están en MEDIA.', 'Maustasten, Rad, CPI und Scrollmodus belegen. Lautstärke und Wiedergabe stehen unter MEDIA.'],
    // key names
    ['かな', 'Kana', '假名', '가나', 'คานะ', 'Kana', 'Kana'],
    ['英数', 'Eisu', '英数', '영숫자', 'เอสึ', 'Eisu', 'Eisu'],
    ['カタカナ', 'Katakana', '片假名', '가타카나', 'คาตาคานะ', 'Katakana', 'Katakana'],
    ['ひらがな', 'Hiragana', '平假名', '히라가나', 'ฮิรางานะ', 'Hiragana', 'Hiragana'],
    ['半角/全角', 'Half/Full', '半角/全角', '반각/전각', 'ครึ่ง/เต็มตัว', 'Medio/ancho', 'Halb/Voll'],
    ['カナ/かな', 'Kana', '假名切换', '가나 전환', 'สลับคานะ', 'Kana', 'Kana'],
    ['変換', 'Henkan', '变换', '변환', 'เฮนคัง', 'Henkan', 'Henkan'],
    ['無変換', 'Muhenkan', '无变换', '무변환', 'มุเฮนคัง', 'Muhenkan', 'Muhenkan'],
    ['円記号', 'Yen sign', '日元符号', '엔 기호', 'เครื่องหมายเยน', 'Signo yen', 'Yen-Zeichen'],
    ['ろ', 'Ro', 'Ro', '로', 'โระ', 'Ro', 'Ro'],
    ['音量＋', 'Volume +', '音量＋', '음량 ＋', 'เพิ่มเสียง', 'Volumen +', 'Lauter'],
    ['音量−', 'Volume −', '音量−', '음량 −', 'ลดเสียง', 'Volumen −', 'Leiser'],
    ['音量', 'Volume', '音量', '음량', 'ระดับเสียง', 'Volumen', 'Lautstärke'],
    ['スピーカー/音声ミュート', 'Mute', '静音', '음소거', 'ปิดเสียง', 'Silenciar', 'Stumm'],
    ['再生/一時停止', 'Play/Pause', '播放/暂停', '재생/일시정지', 'เล่น/หยุด', 'Reproducir/Pausa', 'Wiedergabe/Pause'],
    ['次の曲', 'Next track', '下一曲', '다음 곡', 'เพลงถัดไป', 'Siguiente', 'Nächster Titel'],
    ['前の曲', 'Previous track', '上一曲', '이전 곡', 'เพลงก่อนหน้า', 'Anterior', 'Vorheriger Titel'],
    ['停止', 'Stop', '停止', '정지', 'หยุด', 'Detener', 'Stopp'],
    ['再生', 'Play', '播放', '재생', 'เล่น', 'Reproducir', 'Wiedergabe'],
    ['一時停止', 'Pause', '暂停', '일시정지', 'หยุดชั่วคราว', 'Pausa', 'Pause'],
    ['録音', 'Record', '录音', '녹음', 'บันทึกเสียง', 'Grabar', 'Aufnahme'],
    ['取り出し', 'Eject', '弹出', '꺼내기', 'ดีดออก', 'Expulsar', 'Auswerfen'],
    ['早送り', 'Fast forward', '快进', '빨리 감기', 'กรอไปข้างหน้า', 'Avanzar', 'Vorspulen'],
    ['巻き戻し', 'Rewind', '快退', '되감기', 'กรอกลับ', 'Rebobinar', 'Zurückspulen'],
    ['音声アシスタント', 'Voice assistant', '语音助手', '음성 비서', 'ผู้ช่วยเสียง', 'Asistente de voz', 'Sprachassistent'],
    ['マイクキャプチャ切替', 'Mic on/off', '麦克风开关', '마이크 전환', 'เปิด/ปิดไมค์', 'Micrófono sí/no', 'Mikrofon an/aus'],
    ['押下中スクロール', 'Scroll while held', '按住时滚动', '누르는 동안 스크롤', 'เลื่อนขณะกดค้าง', 'Desplazar al mantener', 'Scrollen beim Halten'],
    ['押している間だけスクロール', 'Scroll while held', '按住时滚动', '누르는 동안 스크롤', 'เลื่อนขณะกดค้าง', 'Desplazar al mantener', 'Scrollen beim Halten'],
    ['スクロール切替', 'Toggle scroll', '滚动开关', '스크롤 전환', 'สลับโหมดเลื่อน', 'Alternar desplazamiento', 'Scrollen umschalten'],
    ['パッド倍率 −', 'Pad speed −', '触摸板倍率 −', '패드 배율 −', 'ความเร็วแพด −', 'Panel −', 'Pad-Tempo −'],
    ['パッド倍率 ＋', 'Pad speed ＋', '触摸板倍率 ＋', '패드 배율 ＋', 'ความเร็วแพด ＋', 'Panel ＋', 'Pad-Tempo ＋'],
    ['スクロール量 −', 'Scroll amount −', '滚动量 −', '스크롤 양 −', 'ระยะเลื่อน −', 'Desplazamiento −', 'Scrollweite −'],
    ['スクロール量 ＋', 'Scroll amount ＋', '滚动量 ＋', '스크롤 양 ＋', 'ระยะเลื่อน ＋', 'Desplazamiento ＋', 'Scrollweite ＋'],
    ['USB出力', 'USB output', 'USB 输出', 'USB 출력', 'เอาต์พุต USB', 'Salida USB', 'USB-Ausgabe'],
    // key captions
    ['接続先', 'Profile', '配对槽', '프로필', 'โปรไฟล์', 'Perfil', 'Profil'],
    ['ペアリング解除', 'Unpair', '解除配对', '페어링 해제', 'ยกเลิกการจับคู่', 'Desvincular', 'Entkoppeln'],
    ['全ペアリング解除', 'Unpair all', '全部解除配对', '전체 페어링 해제', 'ยกเลิกคู่ทั้งหมด', 'Desvincular todo', 'Alle entkoppeln'],
    ['次の接続先', 'Next profile', '下一个槽', '다음 프로필', 'โปรไฟล์ถัดไป', 'Perfil siguiente', 'Nächstes Profil'],
    ['前の接続先', 'Previous profile', '上一个槽', '이전 프로필', 'โปรไฟล์ก่อนหน้า', 'Perfil anterior', 'Voriges Profil'],
    ['切断', 'Disconnect', '断开', '연결 해제', 'ตัดการเชื่อมต่อ', 'Desconectar', 'Trennen'],
    ['出力', 'Output', '输出', '출력', 'เอาต์พุต', 'Salida', 'Ausgabe'],
    ['出力切替', 'Switch output', '切换输出', '출력 전환', 'สลับเอาต์พุต', 'Cambiar salida', 'Ausgabe wechseln'],
    ['ロック解除', 'Unlock', '解锁', '잠금 해제', 'ปลดล็อก', 'Desbloquear', 'Entsperren'],
    ['マクロ', 'Macro', '宏', '매크로', 'มาโคร', 'Macro', 'Makro'],
    ['カーソル速度', 'Pointer speed', '指针速度', '포인터 속도', 'ความเร็วเคอร์เซอร์', 'Velocidad', 'Zeigertempo'],
    ['トラックボール', 'Trackball', '轨迹球', '트랙볼', 'แทร็กบอล', 'Trackball', 'Trackball'],
    ['スクロール量', 'Scroll amount', '滚动量', '스크롤 양', 'ระยะเลื่อน', 'Desplazamiento', 'Scrollweite'],
    ['押す間', 'While held', '按住时', '누르는 동안', 'ขณะกดค้าง', 'Al mantener', 'Beim Halten'],
    ['切替', 'Toggle', '开关', '전환', 'สลับ', 'Alternar', 'Umschalten'],
    ['自動マウス', 'Auto mouse', '自动鼠标层', '자동 마우스', 'เมาส์อัตโนมัติ', 'Ratón auto', 'Auto-Maus'],
    ['左クリック', 'Left click', '左键', '왼쪽 클릭', 'คลิกซ้าย', 'Clic izq.', 'Linksklick'],
    ['右クリック', 'Right click', '右键', '오른쪽 클릭', 'คลิกขวา', 'Clic der.', 'Rechtsklick'],
    ['中クリック', 'Middle click', '中键', '가운데 클릭', 'คลิกกลาง', 'Clic central', 'Mittelklick'],
    ['戻る', 'Back', '后退', '뒤로', 'ย้อนกลับ', 'Atrás', 'Zurück'],
    ['進む', 'Forward', '前进', '앞으로', 'ไปข้างหน้า', 'Adelante', 'Vor'],
    ['マウス', 'Mouse', '鼠标', '마우스', 'เมาส์', 'Ratón', 'Maus'],
    ['メディア', 'Media', '媒体', '미디어', 'มีเดีย', 'Multimedia', 'Medien'],
    ['書き込みモード', 'Bootloader', '刷写模式', '쓰기 모드', 'โหมดเขียน', 'Modo de escritura', 'Flash-Modus'],
    ['右側', 'Right half', '右侧', '오른쪽', 'ฝั่งขวา', 'Mitad derecha', 'Rechte Hälfte'],
    ['左側', 'Left half', '左侧', '왼쪽', 'ฝั่งซ้าย', 'Mitad izquierda', 'Linke Hälfte'],
    ['再起動', 'Restart', '重启', '재시작', 'รีสตาร์ต', 'Reiniciar', 'Neustart'],
    ['下のレイヤー', 'Pass through', '透传', '아래 레이어', 'เลเยอร์ล่าง', 'Capa inferior', 'Untere Ebene'],
    ['無効', 'Disabled', '无效', '비활성', 'ปิดใช้งาน', 'Desactivada', 'Deaktiviert'],
    // key editor
    ['キー編集', 'Key editor', '按键编辑', '키 편집', 'แก้ไขปุ่ม', 'Editor de tecla', 'Tasteneditor'],
    ['キーを編集', 'Edit key', '编辑按键', '키 편집', 'แก้ไขปุ่ม', 'Editar tecla', 'Taste bearbeiten'],
    ['タップ / ホールド', 'Tap / hold', '点按 / 长按', '탭 / 홀드', 'แตะ / ค้าง', 'Toque / mantener', 'Tippen / Halten'],
    ['ホールド', 'Hold', '长按', '홀드', 'กดค้าง', 'Mantener', 'Halten'],
    ['通常キー（押したとき）', 'Basic key (on press)', '常规按键（按下时）', '일반 키 (눌렀을 때)', 'ปุ่มปกติ (เมื่อกด)', 'Tecla normal (al pulsar)', 'Normale Taste (beim Drücken)'],
    ['現在の通常割り当て:', 'Current assignment:', '当前分配：', '현재 할당:', 'การกำหนดปัจจุบัน:', 'Asignación actual:', 'Aktuelle Belegung:'],
    ['キーを通常どおり押したときに実行する動作です。タップ/ホールドを使わない場合は、この設定だけが使われます。', 'What a normal press does. Without tap/hold, only this setting is used.', '正常按下时执行的动作。不使用点按/长按时只用此设置。', '일반적으로 눌렀을 때의 동작입니다. 탭/홀드를 쓰지 않으면 이 설정만 사용합니다.', 'การทำงานเมื่อกดปกติ หากไม่ใช้แตะ/ค้างจะใช้ค่านี้เท่านั้น', 'Acción al pulsar normalmente. Sin toque/mantener solo se usa esto.', 'Aktion beim normalen Drücken. Ohne Tippen/Halten gilt nur diese.'],
    ['割り当てるキー / アクション', 'Key / action to assign', '要分配的按键 / 动作', '할당할 키 / 동작', 'ปุ่ม / แอ็กชันที่จะกำหนด', 'Tecla / acción', 'Taste / Aktion'],
    ['装飾キー（同時押し）', 'Modifiers (held together)', '修饰键（同时按）', '수정자 (동시 입력)', 'ปุ่มร่วม (กดพร้อมกัน)', 'Modificadores (a la vez)', 'Modifikatoren (gleichzeitig)'],
    ['選んだキーと同時に押します。', 'Pressed together with the chosen key.', '与所选按键同时按下。', '선택한 키와 함께 누릅니다.', 'กดพร้อมกับปุ่มที่เลือก', 'Se pulsan con la tecla elegida.', 'Werden mit der Taste gedrückt.'],
    ['通常キーを保存', 'Save key', '保存按键', '키 저장', 'บันทึกปุ่ม', 'Guardar tecla', 'Taste speichern'],
    ['タップ / ホールド（別の動作）', 'Tap / hold (separate actions)', '点按 / 长按（不同动作）', '탭 / 홀드 (다른 동작)', 'แตะ / ค้าง (แยกการทำงาน)', 'Toque / mantener (acciones distintas)', 'Tippen / Halten (getrennt)'],
    ['タップと長押しに通常キーとは異なる動作を設定する場合だけ、ここを使います。未設定の項目は通常キーの動作になります。', 'Use this only when tap and hold should differ from the basic key. Empty items use the basic key.', '仅当点按和长按需要不同动作时使用。未设置项沿用常规按键。', '탭과 길게 누르기를 다르게 할 때만 사용합니다. 미설정 항목은 일반 키를 따릅니다.', 'ใช้เมื่อแตะและค้างต้องต่างจากปุ่มปกติ ช่องว่างใช้ค่าปุ่มปกติ', 'Solo si toque y mantener difieren de la tecla normal. Lo vacío usa la tecla normal.', 'Nur wenn Tippen und Halten abweichen sollen. Leeres nutzt die normale Taste.'],
    ['短くタップしたとき', 'On short tap', '短按时', '짧게 탭할 때', 'เมื่อแตะสั้น', 'Al tocar', 'Beim Antippen'],
    ['長押ししたとき', 'On long press', '长按时', '길게 누를 때', 'เมื่อกดค้าง', 'Al mantener', 'Beim Gedrückthalten'],
    ['タップと長押しの判定時間 (ms)', 'Tap/hold threshold (ms)', '点按/长按判定时间 (ms)', '탭/홀드 판정 시간 (ms)', 'เวลาตัดสินแตะ/ค้าง (ms)', 'Umbral toque/mantener (ms)', 'Tipp-/Haltezeit (ms)'],
    ['判定時間(ms)', 'Threshold (ms)', '判定时间 (ms)', '판정 시간 (ms)', 'เวลาตัดสิน (ms)', 'Umbral (ms)', 'Schwelle (ms)'],
    ['タップ / ホールドを保存', 'Save tap / hold', '保存点按 / 长按', '탭 / 홀드 저장', 'บันทึกแตะ / ค้าง', 'Guardar toque / mantener', 'Tippen / Halten speichern'],
    ['通常キーの割り当て', 'Basic key assignment', '常规按键分配', '일반 키 할당', 'การกำหนดปุ่มปกติ', 'Asignación normal', 'Normale Belegung'],
    ['タップ時の割り当て', 'Tap assignment', '点按分配', '탭 할당', 'การกำหนดเมื่อแตะ', 'Asignación al tocar', 'Belegung beim Tippen'],
    ['ホールド時の割り当て', 'Hold assignment', '长按分配', '홀드 할당', 'การกำหนดเมื่อค้าง', 'Asignación al mantener', 'Belegung beim Halten'],
    ['エンコーダーを編集', 'Edit encoder', '编辑编码器', '인코더 편집', 'แก้ไขเอนโค้ดเดอร์', 'Editar encoder', 'Drehgeber bearbeiten'],
    ['回転アクション', 'Rotation action', '旋转动作', '회전 동작', 'การทำงานเมื่อหมุน', 'Acción al girar', 'Drehaktion'],
    ['エンコーダーは押下できないため、回転方向だけを設定します。', 'The encoder cannot be pressed, so only the directions are set.', '编码器无法按下，只设置旋转方向。', '인코더는 누를 수 없으므로 회전 방향만 설정합니다.', 'เอนโค้ดเดอร์กดไม่ได้ จึงตั้งเฉพาะทิศหมุน', 'El encoder no se pulsa; solo se ajustan los giros.', 'Der Drehgeber ist nicht drückbar; nur Drehrichtungen.'],
    ['タップダンスを作成', 'Create tap dance', '创建多击动作', '탭 댄스 만들기', 'สร้าง Tap Dance', 'Crear tap dance', 'Tap Dance erstellen'],
    // macros
    ['実機接続後に読み込めます。', 'Available after connecting the keyboard.', '连接键盘后可读取。', '키보드 연결 후 읽을 수 있습니다.', 'อ่านได้หลังเชื่อมต่อคีย์บอร์ด', 'Disponible tras conectar el teclado.', 'Nach dem Verbinden verfügbar.'],
    ['作成したマクロをキーへドラッグして割り当てます。鉛筆ボタンで編集し、保存時にUSBまたはBLEのStudio RPCへ書き込みます。', 'Drag a macro onto a key to assign it. Edit with the pencil; saving writes it over USB or BLE Studio RPC.', '将宏拖到按键上进行分配。用铅笔按钮编辑，保存时通过 USB 或 BLE 的 Studio RPC 写入。', '매크로를 키로 드래그해 할당합니다. 연필 버튼으로 편집하고 저장 시 USB/BLE Studio RPC로 기록합니다.', 'ลากมาโครไปที่ปุ่มเพื่อกำหนด แก้ไขด้วยปุ่มดินสอ เมื่อบันทึกจะเขียนผ่าน USB หรือ BLE', 'Arrastra una macro a una tecla. Edítala con el lápiz; al guardar se escribe por USB o BLE.', 'Makro auf eine Taste ziehen. Mit dem Stift bearbeiten; beim Speichern per USB oder BLE schreiben.'],
    ['現在のアクション', 'Current action', '当前动作', '현재 동작', 'แอ็กชันปัจจุบัน', 'Acción actual', 'Aktuelle Aktion'],
    ['Macro {0}を作成', 'Create macro {0}', '创建宏 {0}', '매크로 {0} 만들기', 'สร้างมาโคร {0}', 'Crear macro {0}', 'Makro {0} erstellen'],
    ['マクロキーコード検索', 'Search macro keycodes', '搜索宏键码', '매크로 키코드 검색', 'ค้นหาคีย์โค้ดมาโคร', 'Buscar códigos de macro', 'Makro-Keycodes suchen'],
    ['マクロ保存失敗: {0}', 'Saving macros failed: {0}', '宏保存失败：{0}', '매크로 저장 실패: {0}', 'บันทึกมาโครไม่สำเร็จ: {0}', 'Error al guardar macros: {0}', 'Makros nicht gespeichert: {0}'],
    ['ファームウェアのMacro RPC応答を確認してください。', 'Check the firmware Macro RPC response.', '请检查固件的 Macro RPC 响应。', '펌웨어의 Macro RPC 응답을 확인하세요.', 'ตรวจสอบการตอบกลับ Macro RPC', 'Comprueba la respuesta Macro RPC.', 'Macro-RPC-Antwort prüfen.'],
    // advanced tab
    ['カンニングペーパー PDF', 'Cheat sheet PDF', '速查表 PDF', '치트시트 PDF', 'ชีตสรุป PDF', 'Chuleta en PDF', 'Spickzettel als PDF'],
    ['現在の画面のキー配置・タップ／ホールド・エンコーダーを、A{0}縦・{1}ページ{2}レイヤーのPDFにします。未保存の編集も含みます。ログインやトークン入力は不要です。', 'Makes an A{0} portrait PDF of the keys, tap/hold and encoders ({2} layers per {1} page), including unsaved edits. No sign-in needed.', '将当前按键、点按/长按和编码器生成 A{0} 纵向 PDF（每 {1} 页 {2} 层），包含未保存的修改。无需登录。', '현재 키·탭/홀드·인코더를 A{0} 세로 PDF로 만듭니다({1}페이지에 {2}레이어). 저장 전 편집도 포함, 로그인 불필요.', 'สร้าง PDF A{0} แนวตั้งของปุ่มและเอนโค้ดเดอร์ ({2} เลเยอร์ต่อ {1} หน้า) รวมการแก้ไขที่ยังไม่บันทึก', 'Crea un PDF A{0} vertical con teclas y encoders ({2} capas por {1} página), incluidos los cambios sin guardar.', 'Erstellt ein A{0}-Hochformat-PDF der Belegung ({2} Ebenen je {1} Seite), inklusive ungespeicherter Änderungen.'],
    ['PDFはこのブラウザー内で生成します。キーマップを外部へ送信しません。', 'The PDF is made in this browser; your keymap is not sent anywhere.', 'PDF 在本浏览器内生成，键位不会外传。', 'PDF는 이 브라우저에서 생성되며 키맵은 전송되지 않습니다.', 'สร้าง PDF ในเบราว์เซอร์นี้ ไม่ส่งคีย์แมปออกไป', 'El PDF se genera en este navegador; no se envía nada.', 'Das PDF entsteht im Browser; nichts wird gesendet.'],
    ['PDFを生成してダウンロード', 'Create and download PDF', '生成并下载 PDF', 'PDF 생성 및 다운로드', 'สร้างและดาวน์โหลด PDF', 'Crear y descargar PDF', 'PDF erstellen und laden'],
    ['PDFをダウンロード', 'Download PDF', '下载 PDF', 'PDF 다운로드', 'ดาวน์โหลด PDF', 'Descargar PDF', 'PDF herunterladen'],
    ['実機のキーマップを読み込んでから押してください。', 'Read the keymap from the keyboard first.', '请先读取键盘的键位。', '먼저 키보드의 키맵을 읽으세요.', 'อ่านคีย์แมปจากคีย์บอร์ดก่อน', 'Lee primero el mapa del teclado.', 'Zuerst die Keymap vom Gerät lesen.'],
    ['キー入力の確認', 'Key input test', '按键输入测试', '키 입력 확인', 'ทดสอบการพิมพ์', 'Prueba de teclas', 'Tasteneingabe prüfen'],
    ['実機キー入力テスト', 'Keyboard input test', '实机按键测试', '실기 키 입력 테스트', 'ทดสอบปุ่มคีย์บอร์ด', 'Prueba del teclado', 'Tastaturtest'],
    ['この欄を選んで実機のキーを押してください。', 'Click here and press keys on the keyboard.', '点击此处并按键盘上的键。', '이 칸을 선택하고 키를 누르세요.', 'คลิกช่องนี้แล้วกดปุ่มบนคีย์บอร์ด', 'Haz clic aquí y pulsa teclas.', 'Hier klicken und Tasten drücken.'],
    ['未入力', 'No input yet', '尚无输入', '입력 없음', 'ยังไม่มีการป้อน', 'Sin entrada', 'Noch keine Eingabe'],
    // connection / firmware tab
    ['Windows BLE接続の準備', 'Windows BLE setup', 'Windows BLE 连接准备', 'Windows BLE 연결 준비', 'เตรียมเชื่อมต่อ Windows BLE', 'Preparar BLE en Windows', 'Windows-BLE einrichten'],
    ['ChromeのBLE一覧にSO-SHOが出ない場合は、セットアップファイルを実行してください。ユーザー用フォルダーへ導入し、管理者権限なしでWindows起動時に自動起動します。', 'If SO-SHO is not in Chrome’s BLE list, run the setup file. It installs into your user folder and starts with Windows without admin rights.', '如果 Chrome 的 BLE 列表中没有 SO-SHO，请运行安装文件。安装到用户文件夹，无需管理员权限，开机自启。', 'Chrome BLE 목록에 SO-SHO가 없으면 설치 파일을 실행하세요. 사용자 폴더에 설치되며 관리자 권한 없이 자동 실행됩니다.', 'หาก SO-SHO ไม่อยู่ในรายการ BLE ให้รันไฟล์ติดตั้ง ติดตั้งในโฟลเดอร์ผู้ใช้ ไม่ต้องใช้สิทธิ์ผู้ดูแล', 'Si SO-SHO no aparece en la lista BLE de Chrome, ejecuta el instalador. Se instala en tu carpeta de usuario sin permisos de administrador.', 'Fehlt SO-SHO in Chromes BLE-Liste, Setup ausführen. Installation im Benutzerordner ohne Adminrechte, Autostart.'],
    ['Windows BLEブリッジをセットアップ', 'Set up the Windows BLE bridge', '安装 Windows BLE 桥接', 'Windows BLE 브리지 설치', 'ติดตั้ง Windows BLE bridge', 'Instalar el puente BLE', 'Windows-BLE-Brücke einrichten'],
    ['導入手順を見る', 'Setup instructions', '查看安装步骤', '설치 방법 보기', 'ดูวิธีติดตั้ง', 'Ver instrucciones', 'Anleitung ansehen'],
    ['Windows BLE EXE: 未署名 / Unsigned.', 'Windows BLE EXE: unsigned.', 'Windows BLE EXE：未签名。', 'Windows BLE EXE: 미서명.', 'Windows BLE EXE: ไม่ได้ลงนาม', 'EXE BLE de Windows: sin firmar.', 'Windows-BLE-EXE: unsigniert.'],
    ['接続デバイス', 'Connected device', '连接的设备', '연결 장치', 'อุปกรณ์ที่เชื่อมต่อ', 'Dispositivo', 'Gerät'],
    ['デバイス: —', 'Device: —', '设备：—', '장치: —', 'อุปกรณ์: —', 'Dispositivo: —', 'Gerät: —'],
    ['Studio操作', 'Studio actions', 'Studio 操作', 'Studio 작업', 'การทำงาน Studio', 'Acciones de Studio', 'Studio-Aktionen'],
    ['受信フレーム: {0} · bytes: {1}', 'Frames received: {0} · bytes: {1}', '接收帧：{0} · 字节：{1}', '수신 프레임: {0} · 바이트: {1}', 'เฟรมที่รับ: {0} · ไบต์: {1}', 'Tramas: {0} · bytes: {1}', 'Frames: {0} · Bytes: {1}'],
    ['まだログはありません', 'No log entries yet', '暂无日志', '아직 로그 없음', 'ยังไม่มีบันทึก', 'Sin registros', 'Noch keine Einträge'],
    // save / read status
    ['USB接続と読み取りが必要です。', 'Connect and read the keyboard first.', '需要先连接并读取。', '연결 후 읽어야 합니다.', 'ต้องเชื่อมต่อและอ่านก่อน', 'Conecta y lee primero.', 'Erst verbinden und lesen.'],
    ['保存を押すと開始します。', 'Starts when you press Save.', '点击保存后开始。', '저장을 누르면 시작합니다.', 'เริ่มเมื่อกดบันทึก', 'Empieza al pulsar Guardar.', 'Startet mit Speichern.'],
    ['ファームウェアの保存応答を待ちます。', 'Waiting for the firmware to confirm the save.', '等待固件的保存响应。', '펌웨어의 저장 응답을 기다립니다.', 'รอการตอบกลับจากเฟิร์มแวร์', 'Esperando la respuesta del firmware.', 'Warten auf Antwort der Firmware.'],
    ['実機の現在値と照合します。', 'Compares with the values on the keyboard.', '与键盘当前值比对。', '키보드의 현재 값과 비교합니다.', 'เทียบกับค่าบนคีย์บอร์ด', 'Se compara con el teclado.', 'Vergleich mit dem Gerät.'],
    ['まだ実機への書き込み確認は実行されていません。', 'Nothing has been verified on the keyboard yet.', '尚未进行写入验证。', '아직 쓰기 확인을 하지 않았습니다.', 'ยังไม่ได้ตรวจสอบการเขียน', 'Aún no se ha verificado.', 'Noch nichts geprüft.'],
    ['待機中', 'Waiting', '等待中', '대기 중', 'รอ', 'En espera', 'Wartet'],
    ['実行中', 'Running', '执行中', '실행 중', 'กำลังทำงาน', 'En curso', 'Läuft'],
    ['成功', 'Done', '成功', '성공', 'สำเร็จ', 'Correcto', 'Erfolgreich'],
    ['失敗', 'Failed', '失败', '실패', 'ล้มเหลว', 'Error', 'Fehlgeschlagen'],
    ['未実行', 'Not run', '未执行', '미실행', 'ยังไม่ทำ', 'Sin ejecutar', 'Nicht ausgeführt'],
    ['確認中', 'Checking', '确认中', '확인 중', 'กำลังตรวจสอบ', 'Comprobando', 'Prüfung läuft'],
    ['実機反映成功', 'Saved to the keyboard', '已写入键盘', '키보드에 반영됨', 'บันทึกลงคีย์บอร์ดแล้ว', 'Guardado en el teclado', 'Im Gerät gespeichert'],
    ['実機反映を確認できません', 'Could not confirm the save', '无法确认写入结果', '반영을 확인할 수 없음', 'ยืนยันการบันทึกไม่ได้', 'No se pudo confirmar', 'Speichern nicht bestätigt'],
    ['ローカル編集はlocalStorageに保存されます。USB接続中に保存を押すと、現在の実機キーマップを自動読み取りしてから書き込み・再読み取り確認まで実行します。', 'Edits are kept in this browser. Pressing Save while connected reads the keyboard, writes and verifies.', '编辑内容保存在本浏览器。连接时点击保存会读取、写入并复核。', '편집 내용은 브라우저에 보관됩니다. 연결 중 저장하면 읽기·쓰기·확인을 수행합니다.', 'การแก้ไขเก็บในเบราว์เซอร์ เมื่อกดบันทึกจะอ่าน เขียน และตรวจสอบ', 'Los cambios se guardan en el navegador. Al guardar se lee, escribe y verifica.', 'Änderungen bleiben im Browser. Speichern liest, schreibt und prüft.'],
    ['キーマップ操作に失敗しました。', 'The keymap operation failed.', '键位操作失败。', '키맵 작업에 실패했습니다.', 'ดำเนินการคีย์แมปไม่สำเร็จ', 'Falló la operación del mapa.', 'Keymap-Vorgang fehlgeschlagen.'],
    ['実機からエンコーダー設定を読み取れませんでした', 'Could not read the encoder settings', '无法读取编码器设置', '인코더 설정을 읽지 못했습니다', 'อ่านค่าเอนโค้ดเดอร์ไม่ได้', 'No se leyeron los ajustes del encoder', 'Drehgeber-Einstellungen nicht lesbar'],
    ['先に公式ZMK Studioサービスへ接続してください', 'Connect to the ZMK Studio service first', '请先连接 ZMK Studio 服务', '먼저 ZMK Studio 서비스에 연결하세요', 'เชื่อมต่อบริการ ZMK Studio ก่อน', 'Conecta primero con ZMK Studio', 'Zuerst mit ZMK Studio verbinden'],
    ['接続済みですが、公式ZMK Studio GATTサービスが見つかりません', 'Connected, but the ZMK Studio GATT service was not found', '已连接，但未找到 ZMK Studio GATT 服务', '연결됐지만 ZMK Studio GATT 서비스가 없습니다', 'เชื่อมต่อแล้วแต่ไม่พบบริการ ZMK Studio', 'Conectado, sin servicio ZMK Studio', 'Verbunden, aber kein ZMK-Studio-Dienst'],
    ['実機の現在のキーマップを読み取っています。', 'Reading the current keymap.', '正在读取当前键位。', '현재 키맵을 읽는 중입니다.', 'กำลังอ่านคีย์แมป', 'Leyendo el mapa actual.', 'Keymap wird gelesen.'],
    ['実機の現在値を確認しています。', 'Checking the values on the keyboard.', '正在确认键盘当前值。', '키보드의 값을 확인 중입니다.', 'กำลังตรวจสอบค่าบนคีย์บอร์ด', 'Comprobando el teclado.', 'Gerätewerte werden geprüft.'],
    ['公式RPCでキーマップを読み取り中…', 'Reading the keymap…', '正在读取键位…', '키맵 읽는 중…', 'กำลังอ่านคีย์แมป…', 'Leyendo el mapa…', 'Keymap wird gelesen…'],
    ['エンコーダー設定取得失敗（通常キーは編集可能）: {0}', 'Encoder settings unavailable (keys can still be edited): {0}', '编码器设置读取失败（按键仍可编辑）：{0}', '인코더 설정 읽기 실패 (키는 편집 가능): {0}', 'อ่านค่าเอนโค้ดเดอร์ไม่ได้ (ยังแก้ปุ่มได้): {0}', 'Sin ajustes del encoder (las teclas sí): {0}', 'Drehgeber nicht lesbar (Tasten editierbar): {0}'],
    ['Studioロック解除済み', 'Studio unlocked', 'Studio 已解锁', 'Studio 잠금 해제됨', 'Studio ปลดล็อกแล้ว', 'Studio desbloqueado', 'Studio entsperrt'],
    ['Studioロック中', 'Studio locked', 'Studio 已锁定', 'Studio 잠김', 'Studio ล็อกอยู่', 'Studio bloqueado', 'Studio gesperrt'],
    ['Studioロック中（キーボードの&studio_unlockを押すと保存可能）', 'Studio locked (press &studio_unlock on the keyboard to save)', 'Studio 已锁定（按键盘上的 &studio_unlock 后可保存）', 'Studio 잠김 (&studio_unlock을 누르면 저장 가능)', 'Studio ล็อก (กด &studio_unlock เพื่อบันทึก)', 'Studio bloqueado (pulsa &studio_unlock para guardar)', 'Studio gesperrt (&studio_unlock drücken)'],
    ['{0}レイヤーを読み取りました。{1}', 'Read {0} layers. {1}', '已读取 {0} 层。{1}', '{0}개 레이어를 읽었습니다. {1}', 'อ่านแล้ว {0} เลเยอร์ {1}', 'Leídas {0} capas. {1}', '{0} Ebenen gelesen. {1}'],
    ['読み取り済みです。変更後に保存すると、実機を再読み取りして一致確認します。', 'Loaded. Saving re-reads the keyboard to verify.', '已读取。保存时会重新读取以核对。', '읽기 완료. 저장 시 다시 읽어 확인합니다.', 'อ่านแล้ว เมื่อบันทึกจะตรวจสอบซ้ำ', 'Leído. Al guardar se vuelve a verificar.', 'Gelesen. Beim Speichern wird geprüft.'],
    ['読み取り成功: {0} / {1} layers / {2}', 'Read OK: {0} / {1} layers / {2}', '读取成功：{0} / {1} 层 / {2}', '읽기 성공: {0} / {1} 레이어 / {2}', 'อ่านสำเร็จ: {0} / {1} เลเยอร์ / {2}', 'Lectura correcta: {0} / {1} capas / {2}', 'Gelesen: {0} / {1} Ebenen / {2}'],
    ['実機の現在値を読み取れなかったため、保存結果を確認できません。', 'The keyboard could not be read, so the save cannot be verified.', '无法读取键盘，不能确认保存结果。', '키보드를 읽지 못해 결과를 확인할 수 없습니다.', 'อ่านคีย์บอร์ดไม่ได้ จึงตรวจสอบไม่ได้', 'No se pudo leer el teclado para verificar.', 'Gerät nicht lesbar, Prüfung unmöglich.'],
    ['公式RPC読み取り失敗: {0}', 'Read failed: {0}', '读取失败：{0}', '읽기 실패: {0}', 'อ่านไม่สำเร็จ: {0}', 'Error de lectura: {0}', 'Lesen fehlgeschlagen: {0}'],
    ['書き込み送信は実行されませんでした。', 'Nothing was sent.', '未发送写入。', '쓰기를 전송하지 않았습니다.', 'ไม่ได้ส่งการเขียน', 'No se envió nada.', 'Nichts gesendet.'],
    ['書き込み送信前のため未実行です。', 'Not run: nothing was sent.', '尚未发送，未执行。', '전송 전이라 미실행.', 'ยังไม่ส่ง จึงไม่ทำ', 'Sin ejecutar: no se envió.', 'Nicht ausgeführt: nichts gesendet.'],
    ['保存後の再読み取りは未実行です。', 'The keyboard was not re-read.', '未执行保存后的读取。', '저장 후 다시 읽지 않았습니다.', 'ยังไม่ได้อ่านซ้ำ', 'No se volvió a leer.', 'Nicht erneut gelesen.'],
    ['書き込み送信まで到達できませんでした。', 'The write could not be sent.', '未能发送写入。', '쓰기를 보내지 못했습니다.', 'ส่งการเขียนไม่ได้', 'No se pudo enviar.', 'Senden nicht möglich.'],
    ['USB接続または公式RPC接続を確認できません。保存処理は実行されませんでした。', 'No connection. Nothing was saved.', '未连接，未执行保存。', '연결이 없어 저장하지 않았습니다.', 'ไม่มีการเชื่อมต่อ ไม่ได้บันทึก', 'Sin conexión; no se guardó.', 'Keine Verbindung; nicht gespeichert.'],
    ['保存を押したため、実機の現在キーマップを自動読み取りしています。', 'Reading the keyboard before saving.', '保存前正在读取键盘。', '저장 전에 키보드를 읽는 중입니다.', 'กำลังอ่านก่อนบันทึก', 'Leyendo antes de guardar.', 'Vor dem Speichern wird gelesen.'],
    ['実機の現在キーマップを自動読み取りできません。書き込み送信は実行されませんでした。', 'The keyboard could not be read. Nothing was sent.', '无法读取键盘，未发送写入。', '키보드를 읽지 못해 전송하지 않았습니다.', 'อ่านไม่ได้ จึงไม่ได้ส่ง', 'No se pudo leer; no se envió nada.', 'Nicht lesbar; nichts gesendet.'],
    ['Studioロック中です。キーボードのLayer 3にある&studio_unlockを押してから、もう一度保存してください。', 'Studio is locked. Press &studio_unlock on layer 3, then save again.', 'Studio 已锁定。按层 3 的 &studio_unlock 后再保存。', 'Studio가 잠겨 있습니다. 레이어 3의 &studio_unlock을 누르고 다시 저장하세요.', 'Studio ล็อกอยู่ กด &studio_unlock ในเลเยอร์ 3 แล้วบันทึกใหม่', 'Studio bloqueado. Pulsa &studio_unlock en la capa 3 y guarda otra vez.', 'Studio gesperrt. &studio_unlock auf Ebene 3 drücken und erneut speichern.'],
    ['画面の変更内容を実機へ送る準備をしています。', 'Preparing your changes.', '正在准备更改。', '변경 사항을 준비 중입니다.', 'กำลังเตรียมการเปลี่ยนแปลง', 'Preparando los cambios.', 'Änderungen werden vorbereitet.'],
    ['書き込み送信を待っています。', 'Waiting to send.', '等待发送。', '전송 대기 중.', 'รอส่ง', 'Esperando el envío.', 'Warten auf Senden.'],
    ['保存後に実機を再読み取りします。', 'The keyboard is re-read after saving.', '保存后将重新读取。', '저장 후 다시 읽습니다.', 'จะอ่านซ้ำหลังบันทึก', 'Se leerá de nuevo al guardar.', 'Nach dem Speichern erneut lesen.'],
    ['書き込み処理を開始しました。', 'Writing started.', '开始写入。', '쓰기를 시작했습니다.', 'เริ่มเขียนแล้ว', 'Escritura iniciada.', 'Schreiben gestartet.'],
    ['{0}件の変更を準備しました。', 'Prepared {0} change(s).', '已准备 {0} 项更改。', '{0}건의 변경을 준비했습니다.', 'เตรียม {0} รายการแล้ว', '{0} cambio(s) preparados.', '{0} Änderung(en) vorbereitet.'],
    ['変更はありません。保存状態を再確認します。', 'No changes. Checking the saved state.', '没有更改，正在复核。', '변경 없음. 저장 상태를 확인합니다.', 'ไม่มีการเปลี่ยนแปลง กำลังตรวจสอบ', 'Sin cambios. Comprobando.', 'Keine Änderungen. Prüfung.'],
    ['{0}件を公式RPCへ送信中です。', 'Sending {0} change(s).', '正在发送 {0} 项。', '{0}건 전송 중.', 'กำลังส่ง {0} รายการ', 'Enviando {0}.', '{0} werden gesendet.'],
    ['保存状態を公式RPCへ確認中です。', 'Checking the saved state.', '正在确认保存状态。', '저장 상태 확인 중.', 'กำลังตรวจสอบสถานะบันทึก', 'Comprobando el estado.', 'Speicherstand wird geprüft.'],
    ['{0}件を公式RPCで保存中…', 'Saving {0} change(s)…', '正在保存 {0} 项…', '{0}건 저장 중…', 'กำลังบันทึก {0} รายการ…', 'Guardando {0}…', '{0} werden gespeichert…'],
    ['変更なし。保存後の再読み取りを行います…', 'No changes. Re-reading…', '无更改，重新读取…', '변경 없음. 다시 읽는 중…', 'ไม่มีการเปลี่ยนแปลง อ่านซ้ำ…', 'Sin cambios. Releyendo…', 'Keine Änderungen. Erneutes Lesen…'],
    ['{0}件の書き込み要求を送信しました。', 'Sent {0} write request(s).', '已发送 {0} 项写入。', '{0}건의 쓰기를 전송했습니다.', 'ส่งแล้ว {0} รายการ', '{0} escritura(s) enviadas.', '{0} Schreibvorgänge gesendet.'],
    ['書き込み対象はありませんでした。', 'There was nothing to write.', '没有需要写入的内容。', '기록할 항목이 없었습니다.', 'ไม่มีอะไรต้องเขียน', 'Nada que escribir.', 'Nichts zu schreiben.'],
    ['キーマップとエンコーダー設定の保存応答を受信しました。', 'Keymap and encoder save confirmed.', '已收到键位和编码器的保存响应。', '키맵과 인코더 저장 응답 수신.', 'ยืนยันบันทึกคีย์แมปและเอนโค้ดเดอร์', 'Confirmado mapa y encoder.', 'Keymap und Drehgeber bestätigt.'],
    ['ファームウェアから保存応答を受信しました。', 'The firmware confirmed the save.', '已收到固件的保存响应。', '펌웨어의 저장 응답을 받았습니다.', 'เฟิร์มแวร์ยืนยันการบันทึก', 'El firmware confirmó.', 'Firmware hat bestätigt.'],
    ['変更がないため保存要求は送信していません。', 'No changes, so no save was requested.', '无更改，未发送保存。', '변경이 없어 저장 요청을 보내지 않았습니다.', 'ไม่มีการเปลี่ยนแปลง จึงไม่ส่ง', 'Sin cambios; no se pidió guardar.', 'Keine Änderungen; nicht gespeichert.'],
    ['保存後の実機キーマップを再読み取りしています。', 'Re-reading the keyboard after saving.', '正在重新读取键位。', '저장 후 다시 읽는 중입니다.', 'กำลังอ่านซ้ำหลังบันทึก', 'Releyendo tras guardar.', 'Erneutes Lesen nach dem Speichern.'],
    ['保存応答を受信しました。実機を再読み取り中…', 'Save confirmed. Re-reading…', '已收到保存响应，重新读取中…', '저장 응답 수신. 다시 읽는 중…', 'ยืนยันแล้ว กำลังอ่านซ้ำ…', 'Confirmado. Releyendo…', 'Bestätigt. Erneutes Lesen…'],
    ['再読み取りで {0}件の差分が残っています', '{0} difference(s) remain after re-reading', '重新读取后仍有 {0} 处差异', '다시 읽은 결과 {0}건의 차이가 남았습니다', 'ยังต่างกัน {0} รายการ', 'Quedan {0} diferencias', '{0} Abweichungen bleiben'],
    ['再読み取りした実機の値が送信内容と一致しました。', 'The keyboard matches what was sent.', '读取值与发送内容一致。', '읽은 값이 전송 내용과 일치합니다.', 'ค่าตรงกับที่ส่ง', 'El teclado coincide con lo enviado.', 'Gerät stimmt mit Gesendetem überein.'],
    ['実機反映成功：保存応答と再読み取りの一致を確認しました。', 'Saved: confirmed and verified on the keyboard.', '写入成功：已确认响应并核对一致。', '반영 성공: 응답과 값이 일치합니다.', 'บันทึกสำเร็จและตรวจสอบแล้ว', 'Guardado y verificado.', 'Gespeichert und geprüft.'],
    ['変更なし：実機の再読み取りを確認しました。保存要求は送信していません。', 'No changes: the keyboard was re-read; nothing was saved.', '无更改：已重新读取，未发送保存。', '변경 없음: 다시 읽었고 저장 요청은 없습니다.', 'ไม่มีการเปลี่ยนแปลง อ่านซ้ำแล้ว ไม่ได้บันทึก', 'Sin cambios: releído, sin guardar.', 'Keine Änderungen: nur erneut gelesen.'],
    ['保存・再読み取り成功: {0}件 / {1}', 'Saved and verified: {0} / {1}', '保存并核对成功：{0} 项 / {1}', '저장 및 확인 성공: {0}건 / {1}', 'บันทึกและตรวจสอบสำเร็จ: {0} / {1}', 'Guardado y verificado: {0} / {1}', 'Gespeichert und geprüft: {0} / {1}'],
    ['保存応答を受信できなかったため未確認です。', 'Unverified: no save confirmation arrived.', '未收到保存响应，无法确认。', '저장 응답이 없어 미확인.', 'ไม่ได้รับการตอบกลับ', 'Sin confirmar: no hubo respuesta.', 'Unbestätigt: keine Antwort.'],
    ['保存応答は受信しましたが、再読み取りの値が一致しません。', 'Save confirmed, but the re-read values differ.', '已收到响应，但读取值不一致。', '응답은 받았지만 값이 다릅니다.', 'ตอบกลับแล้วแต่ค่าไม่ตรง', 'Confirmado, pero los valores difieren.', 'Bestätigt, aber Werte weichen ab.'],
    ['書き込み処理に失敗したため、実機反映を確認できません。', 'Writing failed, so the result cannot be confirmed.', '写入失败，无法确认。', '쓰기에 실패해 확인할 수 없습니다.', 'เขียนไม่สำเร็จ', 'La escritura falló.', 'Schreiben fehlgeschlagen.'],
    ['公式RPC書き込み失敗: {0}', 'Write failed: {0}', '写入失败：{0}', '쓰기 실패: {0}', 'เขียนไม่สำเร็จ: {0}', 'Error de escritura: {0}', 'Schreiben fehlgeschlagen: {0}'],
    ['このファームウェアはエンコーダー設定RPCに対応していません。対応版ファームウェアへ更新してください。', 'This firmware cannot save encoder settings. Update the firmware.', '此固件不支持编码器设置，请更新固件。', '이 펌웨어는 인코더 설정을 지원하지 않습니다. 업데이트하세요.', 'เฟิร์มแวร์นี้บันทึกเอนโค้ดเดอร์ไม่ได้ โปรดอัปเดต', 'Este firmware no guarda el encoder. Actualízalo.', 'Firmware kann Drehgeber nicht speichern. Bitte aktualisieren.'],
    ["Undo（この版では未実装）", "Undo (not available)", "撤销（暂不支持）", "실행 취소 (미지원)", "เลิกทำ (ยังไม่รองรับ)", "Deshacer (no disponible)", "Rückgängig (nicht verfügbar)"],
    ["Redo（この版では未実装）", "Redo (not available)", "重做（暂不支持）", "다시 실행 (미지원)", "ทำซ้ำ (ยังไม่รองรับ)", "Rehacer (no disponible)", "Wiederholen (nicht verfügbar)"],
    ["{0} (LANG{1}) ", "{0} (LANG{1}) ", "{0} (LANG{1}) ", "{0} (LANG{1}) ", "{0} (LANG{1}) ", "{0} (LANG{1}) ", "{0} (LANG{1}) "],
    ["{0} (INT{1}) ", "{0} (INT{1}) ", "{0} (INT{1}) ", "{0} (INT{1}) ", "{0} (INT{1}) ", "{0} (INT{1}) ", "{0} (INT{1}) "],
    // browser firmware writer
    ['ブラウザから書き込む', 'Write from the browser', '从浏览器刷写', '브라우저에서 쓰기', 'เขียนจากเบราว์เซอร์', 'Grabar desde el navegador', 'Im Browser flashen'],
    ['書き込む側だけをUSBでつなぎ、リセットボタンを2回素早く押して「XIAO-BOOT」ドライブを表示させます。ボタンを押したら、そのドライブを選んで「ファイルを編集」を許可してください。左右は片方ずつ書き込みます。', 'Connect only the half you are updating by USB and press reset twice quickly so the XIAO-BOOT drive appears. Press a button below, pick that drive and allow editing. Update one half at a time.', '只用 USB 连接要刷写的一侧，快速按两次复位键使 XIAO-BOOT 盘出现。点击下方按钮，选择该盘并允许编辑。左右分别刷写。', '쓸 쪽만 USB로 연결하고 리셋을 두 번 빠르게 눌러 XIAO-BOOT 드라이브를 띄우세요. 버튼을 누른 뒤 드라이브를 선택하고 편집을 허용하세요. 한쪽씩 씁니다.', 'ต่อ USB เฉพาะฝั่งที่จะเขียน กดรีเซ็ตสองครั้งให้ไดรฟ์ XIAO-BOOT ปรากฏ กดปุ่ม เลือกไดรฟ์ และอนุญาตการแก้ไข เขียนทีละฝั่ง', 'Conecta solo la mitad a actualizar y pulsa reset dos veces para ver XIAO-BOOT. Pulsa un botón, elige la unidad y permite editar. Una mitad cada vez.', 'Nur die zu flashende Hälfte per USB anschließen, Reset zweimal drücken bis XIAO-BOOT erscheint. Knopf drücken, Laufwerk wählen, Bearbeiten erlauben. Eine Hälfte nach der anderen.'],
    ['右側（トラックボール）に書き込む', 'Write the right half (trackball)', '刷写右侧（轨迹球）', '오른쪽(트랙볼)에 쓰기', 'เขียนฝั่งขวา (แทร็กบอล)', 'Grabar mitad derecha (trackball)', 'Rechte Hälfte flashen (Trackball)'],
    ['左側（トラックパッド）に書き込む', 'Write the left half (trackpad)', '刷写左侧（触摸板）', '왼쪽(트랙패드)에 쓰기', 'เขียนฝั่งซ้าย (แทร็กแพด)', 'Grabar mitad izquierda (trackpad)', 'Linke Hälfte flashen (Trackpad)'],
    ['配布中の版: {0}', 'Release: {0}', '当前版本：{0}', '배포 버전: {0}', 'เวอร์ชัน: {0}', 'Versión: {0}', 'Version: {0}'],
    ['うまくいかない場合は、UF2をダウンロードしてドライブへコピーしてください:', 'If that fails, download the UF2 and copy it to the drive:', '如果失败，请下载 UF2 并复制到该盘：', '실패하면 UF2를 받아 드라이브에 복사하세요:', 'หากไม่สำเร็จ ดาวน์โหลด UF2 แล้วคัดลอกไปไดรฟ์:', 'Si falla, descarga el UF2 y cópialo a la unidad:', 'Falls das scheitert, UF2 laden und aufs Laufwerk kopieren:'],
    ['右側のUF2', 'Right UF2', '右侧 UF2', '오른쪽 UF2', 'UF2 ฝั่งขวา', 'UF2 derecho', 'UF2 rechts'],
    ['左側のUF2', 'Left UF2', '左侧 UF2', '왼쪽 UF2', 'UF2 ฝั่งซ้าย', 'UF2 izquierdo', 'UF2 links'],
    ['このブラウザは直接書き込みに対応していません。PCのChromeかEdgeを使うか、下のUF2をダウンロードしてください。', 'This browser cannot write directly. Use desktop Chrome or Edge, or download the UF2 below.', '此浏览器不支持直接刷写。请用电脑版 Chrome/Edge，或下载下方 UF2。', '이 브라우저는 직접 쓰기를 지원하지 않습니다. PC Chrome/Edge를 쓰거나 UF2를 받으세요.', 'เบราว์เซอร์นี้เขียนโดยตรงไม่ได้ ใช้ Chrome/Edge หรือดาวน์โหลด UF2', 'Este navegador no puede grabar. Usa Chrome o Edge, o descarga el UF2.', 'Dieser Browser kann nicht direkt flashen. Chrome/Edge nutzen oder UF2 laden.'],
    ['XIAO-BOOTドライブを選んでください…', 'Select the XIAO-BOOT drive…', '请选择 XIAO-BOOT 盘…', 'XIAO-BOOT 드라이브를 선택하세요…', 'เลือกไดรฟ์ XIAO-BOOT…', 'Selecciona XIAO-BOOT…', 'XIAO-BOOT wählen…'],
    ['ドライブとファームウェアを確認しています…', 'Checking the drive and firmware…', '正在检查盘和固件…', '드라이브와 펌웨어 확인 중…', 'กำลังตรวจไดรฟ์และเฟิร์มแวร์…', 'Comprobando unidad y firmware…', 'Laufwerk und Firmware prüfen…'],
    ['書き込み中です。ケーブルを抜かないでください。', 'Writing. Do not unplug the cable.', '正在写入，请勿拔线。', '쓰는 중입니다. 케이블을 뽑지 마세요.', 'กำลังเขียน ห้ามถอดสาย', 'Grabando. No desconectes.', 'Schreiben. Kabel nicht ziehen.'],
    ['再起動を待っています…', 'Waiting for the restart…', '等待重启…', '재시작 대기 중…', 'รอรีสตาร์ต…', 'Esperando el reinicio…', 'Warten auf Neustart…'],
    ['書き込みが完了し、キーボードが再起動しました。', 'The firmware was written and the keyboard restarted.', '刷写完成，键盘已重启。', '쓰기가 끝나고 키보드가 재시작했습니다.', 'เขียนเสร็จและรีสตาร์ตแล้ว', 'Firmware grabado y reiniciado.', 'Geflasht und neu gestartet.'],
    ['選んだ場所はXIAOのブートローダードライブではありません。', 'That is not a XIAO bootloader drive.', '所选位置不是 XIAO 引导盘。', 'XIAO 부트로더 드라이브가 아닙니다.', 'ไม่ใช่ไดรฟ์บูตโหลดเดอร์ XIAO', 'No es la unidad XIAO.', 'Kein XIAO-Bootloader-Laufwerk.'],
    ['接続されているのは右側です。左側は書き込みませんでした。', 'The connected half is the right one. Nothing was written.', '连接的是右侧，未写入左侧固件。', '연결된 것은 오른쪽입니다. 쓰지 않았습니다.', 'ที่ต่ออยู่คือฝั่งขวา ไม่ได้เขียน', 'Está conectada la derecha; no se grabó.', 'Rechte Hälfte angeschlossen; nichts geschrieben.'],
    ['今のファームウェアから右側と確認できません。左側をつないでいる可能性があります。右側で間違いなければOKを押してください。', 'The current firmware does not identify this as the right half. Press OK only if it is the right half.', '无法从现有固件确认是右侧。确为右侧才点确定。', '현재 펌웨어로 오른쪽인지 확인할 수 없습니다. 오른쪽이 맞을 때만 확인을 누르세요.', 'ยืนยันไม่ได้ว่าเป็นฝั่งขวา กดตกลงเมื่อแน่ใจ', 'No se confirma que sea la derecha. Acepta solo si lo es.', 'Rechte Hälfte nicht erkennbar. Nur OK, wenn sicher.'],
    ['今のファームウェアを読み取れず、左右を確認できません。選んだ側で間違いなければOKを押してください。', 'The half cannot be checked. Press OK only if you chose the correct half.', '无法确认左右。确认所选无误后点确定。', '좌우를 확인할 수 없습니다. 맞을 때만 확인을 누르세요.', 'ตรวจฝั่งไม่ได้ กดตกลงเมื่อแน่ใจ', 'No se puede comprobar el lado. Acepta solo si es correcto.', 'Seite nicht prüfbar. Nur OK, wenn richtig.'],
    ['書き込みを中止しました。', 'Writing was cancelled.', '已取消刷写。', '쓰기를 취소했습니다.', 'ยกเลิกการเขียน', 'Grabación cancelada.', 'Abgebrochen.'],
    ['配布ファイルを確認できないため、書き込みませんでした。', 'The release file could not be verified; nothing was written.', '无法校验固件文件，未写入。', '배포 파일을 확인할 수 없어 쓰지 않았습니다.', 'ตรวจสอบไฟล์ไม่ได้ ไม่ได้เขียน', 'Archivo no verificado; no se grabó.', 'Datei nicht prüfbar; nichts geschrieben.'],
    ['書き込み後もドライブが残っています。書き込めていない可能性があります。UF2をドライブへ直接コピーしてください。', 'The drive is still present, so the write may have failed. Copy the UF2 to it directly.', '盘仍存在，可能未写入。请直接复制 UF2。', '드라이브가 남아 있어 실패했을 수 있습니다. UF2를 직접 복사하세요.', 'ไดรฟ์ยังอยู่ อาจเขียนไม่สำเร็จ ให้คัดลอก UF2 เอง', 'La unidad sigue; copia el UF2 manualmente.', 'Laufwerk noch da; UF2 direkt kopieren.'],
    ['書き込みに失敗しました: {0}', 'Writing failed: {0}', '刷写失败：{0}', '쓰기 실패: {0}', 'เขียนไม่สำเร็จ: {0}', 'Error al grabar: {0}', 'Flashen fehlgeschlagen: {0}']
  ];

  var exact = Object.create(null);
  var patterns = [];
  rows.forEach(function (row) {
    if (row[0].indexOf('{0}') < 0) { exact[row[0]] = row; return; }
    var order = [];
    var source = row[0].split(/\{(\d)\}/).map(function (part, index) {
      if (index % 2) { order.push(Number(part)); return '([\\s\\S]*?)'; }
      return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('');
    patterns.push({ regex: new RegExp('^' + source + '$'), order: order, row: row, weight: row[0].replace(/\{\d\}/g, '').length });
  });
  // The most specific pattern wins.
  patterns.sort(function (a, b) { return b.weight - a.weight; });

  function translate(text, language, depth) {
    var index = LANGUAGES.indexOf(language);
    if (index <= 0) return text;
    var match = /^(\s*)([\s\S]*?)(\s*)$/.exec(String(text));
    var core = match[2];
    if (!core) return text;
    if (exact[core]) return match[1] + exact[core][index] + match[3];
    if ((depth || 0) > 2) return text;
    for (var i = 0; i < patterns.length; i++) {
      var found = patterns[i].regex.exec(core);
      if (!found) continue;
      var values = [];
      patterns[i].order.forEach(function (slot, position) { values[slot] = translate(found[position + 1], language, (depth || 0) + 1); });
      return match[1] + patterns[i].row[index].replace(/\{(\d)\}/g, function (_, slot) { return values[Number(slot)]; }) + match[3];
    }
    return text;
  }

  /* ---------- readable key names ---------- */
  var shortNames = {
    'BACKSPACE': 'Bksp', 'DELETE': 'Del', 'INSERT': 'Ins', 'ESCAPE': 'Esc', 'ESC': 'Esc', 'ENTER': 'Enter', 'SPACE': 'Space', 'TAB': 'Tab',
    'PAGE UP': 'PgUp', 'PAGE DOWN': 'PgDn', 'HOME': 'Home', 'END': 'End', 'CAPS LOCK': 'Caps', 'CAPSLOCK': 'Caps',
    'PRINT SCREEN': 'PrtSc', 'PRINTSCREEN': 'PrtSc', 'SCROLL LOCK': 'ScrLk', 'NUM LOCK': 'Num', 'PAUSE': 'Pause',
    'LEFT': '←', 'RIGHT': '→', 'UP': '↑', 'DOWN': '↓',
    'LCTRL': 'Ctrl', 'LSHIFT': 'Shift', 'LALT': 'Alt', 'LGUI': 'Win', 'GUI': 'Win',
    'RCTRL': 'R Ctrl', 'RSHIFT': 'R Shift', 'RALT': 'R Alt', 'RGUI': 'R Win',
    'LANG1': 'かな', 'LANG2': '英数', 'LANG3': 'カタカナ', 'LANG4': 'ひらがな', 'LANG5': '半角/全角',
    'INT1': 'ろ', 'INT2': 'カナ/かな', 'INT3': '¥', 'INT4': '変換', 'INT5': '無変換'
  };
  var modifierNames = { LCTRL: 'Ctrl', CTRL: 'Ctrl', RCTRL: 'R Ctrl', 'RIGHT CTRL': 'R Ctrl', LSHIFT: 'Shift', LSHFT: 'Shift', SHIFT: 'Shift', RSHIFT: 'R Shift', RSHFT: 'R Shift', 'RIGHT SHIFT': 'R Shift', LALT: 'Alt', ALT: 'Alt', RALT: 'R Alt', 'RIGHT ALT': 'R Alt', LGUI: 'Win', GUI: 'Win', WIN: 'Win', RGUI: 'R Win', 'RIGHT GUI': 'R Win', 'WIN / CMD': 'Win', 'RIGHT WIN / CMD': 'R Win' };
  var actions = {
    'MOUSE LEFT': ['左クリック', 'マウス'], 'MOUSE RIGHT': ['右クリック', 'マウス'], 'MOUSE MIDDLE': ['中クリック', 'マウス'],
    'MOUSE BACK': ['戻る', 'マウス'], 'MOUSE FORWARD': ['進む', 'マウス'],
    'WHEEL UP': ['Wheel ↑', 'マウス'], 'WHEEL DOWN': ['Wheel ↓', 'マウス'], 'WHEEL LEFT': ['Wheel ←', 'マウス'], 'WHEEL RIGHT': ['Wheel →', 'マウス'],
    'CPI -': ['CPI −', 'トラックボール'], 'CPI +': ['CPI ＋', 'トラックボール'],
    'TRACKPAD -': ['Pad −', 'カーソル速度'], 'TRACKPAD +': ['Pad ＋', 'カーソル速度'],
    'SCROLL -': ['Scroll −', 'スクロール量'], 'SCROLL +': ['Scroll ＋', 'スクロール量'],
    'AUTO MOUSE ON/OFF': ['自動マウス', '切替'], 'AUTO MOUSE TOGGLE': ['自動マウス', '切替'],
    'SCROLL HOLD': ['Scroll', '押す間'], '押している間だけスクロール': ['Scroll', '押す間'], 'SCROLL TOGGLE': ['Scroll', '切替'], 'スクロール切替': ['Scroll', '切替'],
    'STUDIO UNLOCK': ['Studio', 'ロック解除'],
    'BOOTLOADER': ['Boot', '書き込みモード'], 'BOOTLOADER_LEFT': ['Boot', '左側'], 'LEFT BOOTLOADER': ['Boot', '左側'], 'SO-SHO RIGHT BOOTLOADER': ['Boot', '右側'],
    'RESET': ['Reset', '再起動'], 'TRANSPARENT': ['▽', '下のレイヤー'], 'NONE': ['✕', '無効'],
    'USB OUTPUT': ['USB', '出力'], 'BLE OUTPUT': ['BLE', '出力'],
    'MEDIA_VOLUME_UP': ['音量＋', 'メディア'], 'MEDIA_VOLUME_DOWN': ['音量−', 'メディア'], 'MEDIA_MUTE': ['スピーカー/音声ミュート', 'メディア'],
    'MEDIA_PLAY_PAUSE': ['再生/一時停止', 'メディア'], 'MEDIA_NEXT': ['次の曲', 'メディア'], 'MEDIA_PREV': ['前の曲', 'メディア'], 'MEDIA_STOP': ['停止', 'メディア']
  };

  function bluetooth(action) {
    var text = action.trim();
    var profile = /(?:,|·)\s*(\d+)$/.exec(text);
    var number = profile ? profile[1] : '0';
    if (/clear\s*all|clr\s*all/i.test(text)) return ['BT CLR ALL', '全ペアリング解除'];
    if (/clear|clr/i.test(text)) return ['BT CLR', 'ペアリング解除'];
    if (/next/i.test(text)) return ['BT →', '次の接続先'];
    if (/prev/i.test(text)) return ['BT ←', '前の接続先'];
    if (/disconnect/i.test(text)) return ['BT ' + number, '切断'];
    return ['BT ' + number, '接続先'];
  }

  /* Returns [main, caption] for one stored action label. The label itself is
   * never changed: saving still compares and converts the original text. */
  function keyDisplay(label) {
    var text = String(label == null ? '' : label).trim();
    if (!text) return ['', ''];
    var upper = text.toUpperCase();
    var found;
    if ((found = /^(?:sosho_runtime_macro\s*·\s*)?Macro\s*(\d+)$/i.exec(text))) return ['Macro ' + found[1], 'マクロ'];
    if (/^sosho_runtime_macro/i.test(text)) return ['Macro 0', 'マクロ'];
    if ((found = /^(?:sosho_tap_dance\s*·\s*)?Tap Dance\s*(\d+)$/i.exec(text))) return ['Tap Dance ' + found[1], 'タップダンス'];
    if (/^sosho_tap_dance/i.test(text)) return ['Tap Dance 0', 'タップダンス'];
    if ((found = /^sosho_controls\s*·\s*(.+)$/i.exec(text))) return keyDisplay(found[1]);
    if ((found = /^BT\s*([0-4])$/i.exec(text))) return ['BT ' + found[1], '接続先'];
    if (/^BT[\s_]*(CLR|NEXT|PREV)/i.test(text)) return bluetooth(text.replace(/_/g, ' '));
    if ((found = /^Bluetooth\s*·\s*(.+)$/i.exec(text))) return bluetooth(found[1]);
    if ((found = /^Output Selection\s*·\s*(.+)$/i.exec(text))) {
      if (/toggle/i.test(found[1])) return ['USB/BLE', '出力切替'];
      return [/usb/i.test(found[1]) ? 'USB' : /ble|bluetooth/i.test(found[1]) ? 'BLE' : '✕', '出力'];
    }
    if (upper === 'TOGGLE OUTPUTS') return ['USB/BLE', '出力切替'];
    if ((found = /^Mouse Key Press\s*·\s*(?:MB)?(\d+)$/i.exec(text))) {
      var button = { 1: 'MOUSE LEFT', 2: 'MOUSE RIGHT', 3: 'MOUSE MIDDLE', 4: 'MOUSE BACK', 5: 'MOUSE FORWARD', 8: 'MOUSE BACK', 16: 'MOUSE FORWARD' }[found[1]];
      // "4" is both MB4 and the middle button's bit value.
      if (found[1] === '4' && !/MB4/i.test(text)) button = 'MOUSE MIDDLE';
      if (button) return actions[button].slice();
    }
    var normalized = upper.replace(/[−–－]/g, '-').replace(/＋/g, '+');
    if (actions[normalized]) return actions[normalized].slice();
    if ((found = /^TAPDANCE\[(.+)\]$/i.exec(text))) return [found[1], 'Tap Dance'];
    var parts = text.replace(/\+\+$/, '+＋').split(/\s*\+\s*/);
    if (parts.length > 1 && parts.slice(0, -1).every(function (part) { return modifierNames[part.toUpperCase()]; })) {
      var base = parts[parts.length - 1] === '＋' ? '+' : parts[parts.length - 1];
      return [keyDisplay(base)[0], parts.slice(0, -1).map(function (part) { return modifierNames[part.toUpperCase()]; }).join(' + ')];
    }
    if (shortNames[upper]) return [shortNames[upper], ''];
    // Any other firmware behaviour: lead with what it does, caption with its name.
    if ((found = /^([^·]+?)\s*·\s*(.+)$/.exec(text))) return [found[2], found[1].replace(/^sosho_(?:runtime_)?/i, '').replace(/_/g, ' ')];
    return [text, ''];
  }

  function currentLanguage() {
    var lang = root.document && root.document.documentElement.lang;
    return LANGUAGES.indexOf(lang) >= 0 ? lang : 'ja';
  }

  root.soshoKeyDisplay = keyDisplay;
  root.soshoKeyText = function (label) {
    var parts = keyDisplay(label);
    var language = currentLanguage();
    var main = translate(parts[0], language);
    return parts[1] ? main + '（' + translate(parts[1], language) + '）' : main;
  };
  root.soshoTranslate = function (text, language) { return translate(text, language || currentLanguage()); };

  /* ---------- page translation ---------- */
  var document = root.document;
  if (!document || typeof root.MutationObserver !== 'function') return;

  var ATTRIBUTES = ['title', 'placeholder', 'aria-label', 'label'];
  // The editor scripts read this node back to decide the connection state.
  var SKIP = 'script,style,textarea,#connection-status,#layout-selector,#language-select';

  function apply(holder, key, current, write) {
    var records = holder.__i18n || (holder.__i18n = {});
    var record = records[key];
    var source = record && record.out === current ? record.source : current;
    var out = translate(source, currentLanguage());
    records[key] = { source: source, out: out };
    if (out !== current) write(out);
  }

  function visit(node) {
    if (node.nodeType === 3) {
      var parent = node.parentElement;
      if (parent && !parent.closest(SKIP)) apply(node, 'data', node.data, function (value) { node.data = value; });
      return;
    }
    if (node.nodeType !== 1 || node.matches('script,style')) return;
    if (!node.closest(SKIP)) {
      ATTRIBUTES.forEach(function (name) {
        if (node.hasAttribute(name)) apply(node, name, node.getAttribute(name), function (value) { node.setAttribute(name, value); });
      });
    }
    for (var child = node.firstChild; child; child = child.nextSibling) visit(child);
  }

  function start() {
    new root.MutationObserver(function (changes) {
      changes.forEach(function (change) {
        if (change.type === 'childList') Array.prototype.forEach.call(change.addedNodes, visit);
        else if (change.type === 'characterData') visit(change.target);
        else if (ATTRIBUTES.indexOf(change.attributeName) >= 0 && !change.target.closest(SKIP)) {
          var element = change.target;
          var name = change.attributeName;
          if (element.hasAttribute(name)) apply(element, name, element.getAttribute(name), function (value) { element.setAttribute(name, value); });
        }
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
    new root.MutationObserver(function () { visit(document.body); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    visit(document.body);
  }

  // Confirm dialogs are not part of the page, so translate them on the way out.
  ['confirm', 'alert'].forEach(function (name) {
    var original = root[name];
    if (typeof original === 'function') root[name] = function (message) { return original.call(root, translate(message, currentLanguage())); };
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}(typeof window !== 'undefined' ? window : globalThis));
