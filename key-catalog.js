/* Every assignable action, grouped once. The palette beside the keyboard and the
 * key editor's drop-down are both built from this list, so they always match.
 * A key is [label shown, action saved] or just the action when both are equal. */
(function (root) {
  'use strict';

  function list(text) { return text.split(' '); }
  function range(from, to, make) {
    var out = [];
    for (var i = from; i <= to; i++) out.push(make(i));
    return out;
  }

  var letters = range(0, 25, function (i) { return String.fromCharCode(65 + i); });
  var digits = list('1 2 3 4 5 6 7 8 9 0');

  function layerSections(count) {
    return [
      ['MO', '押している間だけ切り替え (MO)'],
      ['TG', '押すたびに切り替え / 解除 (TG)'],
      ['TO', 'このレイヤーへ移動 (TO)'],
      ['OSL', '次の1キーだけ切り替え (OSL)']
    ].map(function (kind) {
      return { title: kind[1], keys: range(0, count - 1, function (i) { return kind[0] + ' ' + i; }) };
    });
  }

  function groups(layerCount) {
    return [
      { id: 'basic', tab: '基本', help: '文字・数字・記号と、移動や編集のキーです。', sections: [
        { title: '文字', keys: letters },
        { title: '数字', keys: digits },
        { title: '入力・編集', keys: list('Enter Backspace Tab Escape Space Delete Insert CapsLock') },
        { title: '移動', keys: [['←', 'Left'], ['↓', 'Down'], ['↑', 'Up'], ['→', 'Right'], 'Home', 'End', 'Page Up', 'Page Down'] },
        { title: '記号', keys: ['-', '=', '[', ']', '\\', ';', '\'', ',', '.', '/', '`'] },
        { title: '割り当てなし', keys: [['▽ 透過', 'Transparent'], ['✕ 無効', 'None']] }
      ] },
      { id: 'fkeys', tab: 'Fキー', help: 'ファンクションキーと、画面操作のキーです。', sections: [
        { title: 'ファンクションキー', keys: range(1, 12, function (i) { return 'F' + i; }) },
        { title: '拡張ファンクションキー', keys: range(13, 24, function (i) { return 'F' + i; }) },
        { title: 'その他', keys: ['PrintScreen', 'Scroll Lock', 'Num Lock', 'Menu'] }
      ] },
      { id: 'modifiers', tab: '修飾キー', help: '単独で使う修飾キーです。同時押しは、キーをクリックして装飾キーを選びます。', sections: [
        { title: '左側', keys: ['Ctrl', 'Shift', 'Alt', ['Win / Cmd', 'GUI']] },
        { title: '右側', keys: [['右 Ctrl', 'Right Ctrl'], ['右 Shift', 'Right Shift'], ['右 Alt', 'Right Alt'], ['右 Win', 'Right GUI']] }
      ] },
      { id: 'layer', tab: 'レイヤー', help: 'レイヤーを切り替えるキーです。番号は上のLayerと同じです。', sections: layerSections(layerCount) },
      { id: 'macro', tab: 'マクロ', help: 'マクロの中身は「マクロ」タブで作成して実機に保存します。番号が対応します。', sections: [
        { title: 'マクロを実行', keys: range(0, 15, function (i) { return 'Macro ' + i; }) }
      ] },
      { id: 'tapdance', tab: 'タップダンス', help: 'タップの回数と長押しで、別々の動作をします。番号をキーに割り当てます。', sections: [
        { title: 'タップダンスを実行', keys: range(0, 7, function (i) { return 'Tap Dance ' + i; }) }
      ] },
      { id: 'symbols', tab: '記号', help: 'Shiftを使う記号です。選んだ文字がそのまま入力されます。', sections: [
        { title: 'Shiftを使う記号', keys: list('! @ # $ % ^ & * ( ) _ + { } | : " ~ < > ?') }
      ] },
      { id: 'jis', tab: '日本語/JIS', help: 'Windowsの日本語入力で使うLANG/INTキーです。', sections: [
        { title: '日本語入力', keys: [['かな', 'LANG1'], ['英数', 'LANG2'], ['半角/全角', '半角/全角'], ['カナ/かな', 'INT2'], ['変換', 'INT4'], ['無変換', 'INT5'], ['￥', 'INT3'], ['ろ', 'INT1']] }
      ] },
      { id: 'media', tab: 'メディア', help: '標準Consumer HIDのメディア操作です。', sections: [
        { title: '音量', keys: [['音量＋', 'MEDIA_VOLUME_UP'], ['音量−', 'MEDIA_VOLUME_DOWN'], ['スピーカー/音声ミュート', 'MEDIA_MUTE']] },
        { title: '再生', keys: [['再生/一時停止', 'MEDIA_PLAY_PAUSE'], ['次の曲', 'MEDIA_NEXT'], ['前の曲', 'MEDIA_PREV'], ['停止', 'MEDIA_STOP'], ['再生', 'MEDIA_PLAY'], ['一時停止', 'MEDIA_PAUSE'], ['早送り', 'MEDIA_FAST_FORWARD'], ['巻き戻し', 'MEDIA_REWIND']] },
        { title: 'その他', keys: [['音声アシスタント', 'MEDIA_VOICE'], ['マイクキャプチャ切替', 'MEDIA_MIC_CAPTURE']] }
      ] },
      { id: 'device', tab: 'マウス・本体', help: 'マウス操作と、本体の調整・接続先の切り替えです。', sections: [
        { title: 'マウス', keys: ['Mouse Left', 'Mouse Right', 'Mouse Middle', 'Mouse Back', 'Mouse Forward'] },
        { title: 'ホイール・スクロール', keys: ['Wheel Up', 'Wheel Down', 'Wheel Left', 'Wheel Right', '押している間だけスクロール', 'スクロール切替'] },
        { title: '感度', keys: ['CPI −', 'CPI ＋', 'Trackpad −', 'Trackpad ＋', 'Scroll −', 'Scroll ＋'] },
        { title: 'Bluetooth', keys: ['BT0', 'BT1', 'BT2', 'BT3', 'BT4', 'BT CLR', 'BT CLR ALL'] }
      ] },
      { id: 'special', tab: '特殊', help: '再起動と、ファームウェア書き込みモードへの切り替えです。', sections: [
        { title: '本体の操作', keys: ['RESET', 'BOOTLOADER', ['左側ブートローダー', 'BOOTLOADER_LEFT']] }
      ] }
    ];
  }

  /* Spellings the keyboard reports for actions the list names differently. */
  var aliases = {
    LSHIFT: 'SHIFT', LCTRL: 'CTRL', LALT: 'ALT', LGUI: 'GUI', RSHIFT: 'RIGHTSHIFT', RCTRL: 'RIGHTCTRL', RALT: 'RIGHTALT', RGUI: 'RIGHTGUI',
    ESC: 'ESCAPE', RET: 'ENTER', BKSP: 'BACKSPACE', BSPC: 'BACKSPACE', DEL: 'DELETE', SPC: 'SPACE', PGUP: 'PAGEUP', PGDN: 'PAGEDOWN',
    PRTSC: 'PRINTSCREEN', PSCRN: 'PRINTSCREEN', MINUS: '-', EQUAL: '=', COMMA: ',', PERIOD: '.', SLASH: '/', SEMICOLON: ';', QUOTE: '\''
  };
  function normalize(action) {
    var key = String(action || '').toUpperCase().replace(/\s+/g, '');
    return aliases[key] || key;
  }

  function pair(key) { return Array.isArray(key) ? { label: key[0], action: key[1] } : { label: key, action: key }; }

  root.soshoKeyCatalog = {
    groups: function (layerCount) {
      return groups(Math.max(1, layerCount || 11)).map(function (group) {
        group.sections.forEach(function (section) { section.keys = section.keys.map(pair); });
        return group;
      });
    },
    normalize: normalize
  };
}(typeof window !== 'undefined' ? window : globalThis));
