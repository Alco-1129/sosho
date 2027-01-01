/* Tabbed configurator shell. It only rearranges nodes that the editor scripts
 * already created; IDs, event listeners and RPC behaviour stay untouched. */
(function () {
  'use strict';

  var app = document.querySelector('.app');
  var topbar = document.querySelector('.topbar');
  var workspace = document.querySelector('.workspace');
  var editor = workspace && workspace.querySelector('.editor');
  if (!app || !topbar || !editor || document.body.classList.contains('kl')) return;

  var THEME_KEY = 'sosho-ui-theme';
  var ACCENT_KEY = 'sosho-ui-accent';
  var TAB_KEY = 'sosho-ui-tab';

  var copy = {
    ja: { keymap: 'キーマップ', device: 'トラックボール・パッド設定', macro: 'マクロ', advanced: '詳細設定', firmware: 'ファームウェア・接続', connect: '接続', lead: 'キーボードを接続してください。', note: '※ Chrome / Edge などの対応ブラウザが必要です。右側Centralを接続します。', usb: 'USBで接続', ble: 'Bluetoothで接続', win: 'Windows BLEブリッジで接続', offline: '接続せずに編集画面を開く →', keyConfig: 'キー設定', dark: '☾ ダーク', light: '☀ ライト', macroWait: 'マクロは、実機のキーマップを読み込むと編集できます。' },
    en: { keymap: 'Keymap', device: 'Trackball / Trackpad', macro: 'Macros', advanced: 'Advanced', firmware: 'Firmware / Connection', connect: 'Connect', lead: 'Connect your keyboard to begin.', note: 'Requires Chrome or Edge. Connect the right Central half.', usb: 'Connect by USB', ble: 'Connect by Bluetooth', win: 'Connect via Windows BLE bridge', offline: 'Open the editor without connecting →', keyConfig: 'Key settings', dark: '☾ Dark', light: '☀ Light', macroWait: 'Read the keymap from the device to edit macros.' },
    'zh-CN': { keymap: '键位', device: '轨迹球 / 触摸板', macro: '宏', advanced: '高级设置', firmware: '固件与连接', connect: '连接', lead: '请连接键盘。', note: '需要 Chrome 或 Edge。请连接右侧 Central。', usb: '通过 USB 连接', ble: '通过蓝牙连接', win: '通过 Windows BLE 桥接连接', offline: '不连接直接打开编辑器 →', keyConfig: '按键设置', dark: '☾ 深色', light: '☀ 浅色', macroWait: '读取设备键位后即可编辑宏。' },
    ko: { keymap: '키맵', device: '트랙볼 / 트랙패드', macro: '매크로', advanced: '고급 설정', firmware: '펌웨어 / 연결', connect: '연결', lead: '키보드를 연결하세요.', note: 'Chrome 또는 Edge가 필요합니다. 오른쪽 Central을 연결하세요.', usb: 'USB로 연결', ble: 'Bluetooth로 연결', win: 'Windows BLE 브리지로 연결', offline: '연결하지 않고 편집기 열기 →', keyConfig: '키 설정', dark: '☾ 다크', light: '☀ 라이트', macroWait: '장치의 키맵을 읽으면 매크로를 편집할 수 있습니다.' },
    th: { keymap: 'คีย์แมป', device: 'แทร็กบอล / แทร็กแพด', macro: 'มาโคร', advanced: 'ตั้งค่าขั้นสูง', firmware: 'เฟิร์มแวร์ / การเชื่อมต่อ', connect: 'เชื่อมต่อ', lead: 'เชื่อมต่อคีย์บอร์ดของคุณ', note: 'ต้องใช้ Chrome หรือ Edge และเชื่อมต่อ Central ด้านขวา', usb: 'เชื่อมต่อด้วย USB', ble: 'เชื่อมต่อด้วย Bluetooth', win: 'เชื่อมต่อผ่าน Windows BLE bridge', offline: 'เปิดตัวแก้ไขโดยไม่เชื่อมต่อ →', keyConfig: 'ตั้งค่าปุ่ม', dark: '☾ มืด', light: '☀ สว่าง', macroWait: 'อ่านคีย์แมปจากอุปกรณ์เพื่อแก้ไขมาโคร' },
    es: { keymap: 'Mapa de teclas', device: 'Trackball / Trackpad', macro: 'Macros', advanced: 'Avanzado', firmware: 'Firmware / Conexión', connect: 'Conectar', lead: 'Conecta tu teclado.', note: 'Requiere Chrome o Edge. Conecta la mitad Central derecha.', usb: 'Conectar por USB', ble: 'Conectar por Bluetooth', win: 'Conectar con el puente BLE de Windows', offline: 'Abrir el editor sin conectar →', keyConfig: 'Ajustes de tecla', dark: '☾ Oscuro', light: '☀ Claro', macroWait: 'Lee el mapa del dispositivo para editar macros.' },
    de: { keymap: 'Tastenbelegung', device: 'Trackball / Trackpad', macro: 'Makros', advanced: 'Erweitert', firmware: 'Firmware / Verbindung', connect: 'Verbinden', lead: 'Tastatur verbinden.', note: 'Benötigt Chrome oder Edge. Rechte Central-Hälfte verbinden.', usb: 'Per USB verbinden', ble: 'Per Bluetooth verbinden', win: 'Über Windows-BLE-Brücke verbinden', offline: 'Editor ohne Verbindung öffnen →', keyConfig: 'Tasteneinstellungen', dark: '☾ Dunkel', light: '☀ Hell', macroWait: 'Zum Bearbeiten die Keymap vom Gerät lesen.' }
  };

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html) node.innerHTML = html;
    return node;
  }
  function move(parent, nodes) { nodes.forEach(function (node) { if (node) parent.appendChild(node); }); }
  function $(selector) { return document.querySelector(selector); }
  function read(key) { try { return localStorage.getItem(key); } catch (error) { return null; } }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (error) { /* private mode */ } }

  document.body.classList.add('kl');

  /* ---------- header ---------- */
  var brand = topbar.querySelector('.studio-shell-left');
  if (brand) {
    brand.setAttribute('aria-label', 'SO-SHO Keymap Editor');
    brand.innerHTML = '<span class="kl-brand">SO-SHO</span><span class="kl-brand-sub">WEB CONFIGURATOR<i aria-hidden="true"></i></span>';
  }
  var shellActions = topbar.querySelector('.studio-shell-actions');
  var connectionActions = $('.connection-actions.studio-connection-actions');
  var disconnect = document.getElementById('disconnect');

  var connectMenu = el('details', 'kl-connect-menu', '<summary data-kl="connect"></summary>');
  if (connectionActions) connectMenu.appendChild(connectionActions);
  connectMenu.addEventListener('click', function (event) { if (event.target.closest('button')) connectMenu.open = false; });
  document.addEventListener('click', function (event) { if (!connectMenu.contains(event.target)) connectMenu.open = false; });

  var themeButton = el('button', 'kl-theme');
  themeButton.type = 'button';

  var accents = el('div', 'kl-accents');
  accents.setAttribute('role', 'group');
  accents.setAttribute('aria-label', 'アクセントカラー');
  ['mint', 'amber', 'violet', 'blue'].forEach(function (name) {
    var dot = el('button', 'kl-accent kl-accent-' + name);
    dot.type = 'button';
    dot.dataset.accent = name;
    dot.setAttribute('aria-label', 'アクセントカラー: ' + name);
    dot.addEventListener('click', function () { setAccent(name); });
    accents.appendChild(dot);
  });

  if (shellActions) {
    var picker = shellActions.querySelector('.studio-language-picker');
    if (disconnect) shellActions.insertBefore(disconnect, picker);
    move(shellActions, [connectMenu, themeButton, picker, accents]);
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    write(THEME_KEY, theme);
    applyCopy();
  }
  function setAccent(name) {
    document.documentElement.dataset.accent = name;
    write(ACCENT_KEY, name);
    accents.querySelectorAll('button').forEach(function (dot) { dot.setAttribute('aria-pressed', String(dot.dataset.accent === name)); });
  }
  themeButton.addEventListener('click', function () { setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'); });

  /* ---------- tabs and panels ---------- */
  var names = ['keymap', 'device', 'macro', 'advanced', 'firmware'];
  var tabs = el('nav', 'kl-tabs');
  tabs.setAttribute('role', 'tablist');
  var main = el('div', 'kl-main');
  var panels = {};
  names.forEach(function (name) {
    var tab = el('button', 'kl-tab');
    tab.type = 'button';
    tab.id = 'kl-tab-' + name;
    tab.dataset.kl = name;
    tab.dataset.tab = name;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'kl-panel-' + name);
    tab.addEventListener('click', function () { showTab(name); });
    tabs.appendChild(tab);
    var panel = el('section', 'kl-panel');
    panel.id = 'kl-panel-' + name;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panels[name] = panel;
    main.appendChild(panel);
  });

  /* Keymap: placeholder until connected, then layer bar + keyboard + key panel. */
  var placeholder = el('div', 'kl-placeholder',
    '<p class="kl-lead" data-kl="lead"></p><p class="kl-note" data-kl="note"></p>' +
    '<button type="button" class="kl-primary" data-connect="connect-usb" data-kl="usb"></button>' +
    '<div class="kl-secondary"><button type="button" data-connect="connect-ble" data-kl="ble"></button>' +
    '<button type="button" data-connect="connect-windows-ble" data-kl="win"></button></div>' +
    '<button type="button" class="kl-link" data-kl="offline"></button>');
  placeholder.querySelectorAll('[data-connect]').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = document.getElementById(button.dataset.connect);
      if (target) target.click();
    });
  });

  var layerBar = el('div', 'kl-layerbar');
  move(layerBar, [document.getElementById('layer-panel'), $('.layout-selector'), $('.studio-zoom-control')]);

  var zoomSelect = layerBar.querySelector('.studio-zoom-control select');
  if (zoomSelect) zoomSelect.addEventListener('change', function () {
    var percent = parseInt(zoomSelect.value, 10);
    document.getElementById('keyboard').style.zoom = percent ? String(percent / 100) : '';
  });

  /* Looked up before the palette leaves the document. */
  var runtimeCard = $('.device-runtime-settings');
  var deviceNote = $('.device-setting-note');

  var keyPanel = el('aside', 'kl-keypanel',
    '<div class="kl-keypanel-head"><h2 data-kl="keyConfig"></h2></div>');
  var keyHead = keyPanel.firstChild;
  move(keyHead, [document.getElementById('selected-position'), document.getElementById('selected-action')]);
  move(keyPanel, [editor.querySelector('.palette')]);

  var grid = el('div', 'kl-grid');
  var keyboardSlot = el('div', 'kl-keyboard-slot');
  move(keyboardSlot, [editor]);
  move(grid, [keyboardSlot, keyPanel]);
  var keymapView = el('div', 'kl-keymap-view');
  move(keymapView, [layerBar, grid]);
  move(panels.keymap, [placeholder, keymapView]);

  var keyCheck = editor.querySelector('[data-key-check-result]');
  keyCheck = keyCheck && keyCheck.closest('section');

  /* Device */
  move(panels.device, [runtimeCard, $('.sleep-settings'), deviceNote]);

  /* Macro: the keyboard follows the user here so macros can be dropped on keys. */
  var macroStage = el('div', 'kl-macro-stage');
  var macroWait = el('p', 'kl-note kl-macro-wait');
  macroWait.dataset.kl = 'macroWait';
  var macroPanel = document.getElementById('macro-panel');
  move(panels.macro, [macroStage, macroWait, macroPanel]);

  /* Advanced */
  move(panels.advanced, [$('.inspector'), keyCheck]);
  var inspector = panels.advanced.querySelector('.inspector');
  if (inspector) inspector.querySelectorAll(':scope > .label').forEach(function (label) { label.hidden = true; });

  /* Firmware and connection diagnostics */
  var windowsCard = document.getElementById('windows-ble-install-heading');
  windowsCard = windowsCard && windowsCard.closest('section');
  var diagnostics = $('.studio-diagnostics');
  if (diagnostics) diagnostics.open = true;
  move(panels.firmware, [$('.download-card'), $('.fw-flasher'), windowsCard, document.getElementById('rpc-verification'), diagnostics]);

  var footerNotes = Array.prototype.filter.call(app.children, function (node) { return node.matches('p.footer-note'); });
  var footer = $('.studio-footer');
  var errorBanner = document.getElementById('connection-error');
  var statusLine = el('div', 'kl-statusline');
  statusLine.setAttribute('role', 'status');
  move(main, footerNotes.concat([footer]));
  workspace.remove();
  move(app, [topbar, errorBanner, tabs, statusLine, main]);

  /* The save result lives on the firmware tab; mirror it where the user works. */
  var rpcStatus = document.getElementById('rpc-status');
  function syncStatus() {
    var text = rpcStatus ? rpcStatus.textContent.trim() : '';
    statusLine.textContent = text;
    statusLine.hidden = !text || !topbar.classList.contains('studio-connected');
  }

  var offline = false;
  function syncView() {
    var connected = topbar.classList.contains('studio-connected');
    var open = connected || offline;
    placeholder.hidden = open;
    keymapView.hidden = !open;
    connectMenu.hidden = connected;
    if (disconnect) disconnect.hidden = !connected;
    syncStatus();
  }
  placeholder.querySelector('.kl-link').addEventListener('click', function () { offline = true; syncView(); });
  new MutationObserver(syncView).observe(topbar, { attributes: true, attributeFilter: ['class'] });
  if (rpcStatus) new MutationObserver(syncStatus).observe(rpcStatus, { childList: true, characterData: true, subtree: true });

  function syncMacro() { macroWait.hidden = !macroPanel || !macroPanel.hidden; }
  if (macroPanel) new MutationObserver(syncMacro).observe(macroPanel, { attributes: true, attributeFilter: ['hidden'] });

  function showTab(name) {
    if (names.indexOf(name) < 0) name = 'keymap';
    if (typeof window.soshoCloseKeyPopover === 'function') window.soshoCloseKeyPopover();
    else document.querySelectorAll('.key-popover').forEach(function (popover) { popover.remove(); });
    names.forEach(function (key) {
      var active = key === name;
      panels[key].hidden = !active;
      var tab = document.getElementById('kl-tab-' + key);
      tab.setAttribute('aria-selected', String(active));
    });
    if (name === 'macro') move(macroStage, [layerBar, editor]);
    else {
      keymapView.insertBefore(layerBar, grid);
      keyboardSlot.appendChild(editor);
    }
    write(TAB_KEY, name);
  }

  /* ---------- language ---------- */
  var language = document.getElementById('language-select');
  function applyCopy() {
    var values = copy[language && language.value] || copy.ja;
    document.querySelectorAll('[data-kl]').forEach(function (node) { node.textContent = values[node.dataset.kl] || ''; });
    themeButton.textContent = document.documentElement.dataset.theme === 'light' ? values.dark : values.light;
  }
  if (language) language.addEventListener('change', function () { setTimeout(applyCopy, 0); });

  setAccent(read(ACCENT_KEY) || 'mint');
  setTheme(read(THEME_KEY) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  showTab(read(TAB_KEY) || 'keymap');
  syncMacro();
  syncView();
}());
