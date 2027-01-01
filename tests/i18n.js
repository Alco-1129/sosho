const fs = require('fs');
const vm = require('vm');

const context = { window: {} };
vm.runInNewContext(fs.readFileSync('i18n.js', 'utf8'), context);
const { soshoKeyDisplay: display, soshoTranslate: translate } = context.window;
const check = (actual, expected, name) => {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(name + ': expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual));
};

check(Array.from(display('sosho_runtime_macro · Macro 3')), ['Macro 3', 'マクロ'], 'macro');
check(Array.from(display('Bluetooth · Select Profile')), ['BT 0', '接続先'], 'first profile');
check(Array.from(display('Bluetooth · Select Profile, 2')), ['BT 2', '接続先'], 'profile');
check(Array.from(display('BT2')), ['BT 2', '接続先'], 'palette and device names match');
check(Array.from(display('Ctrl+Shift+A')), ['A', 'Ctrl + Shift'], 'modified key');
check(Array.from(display('+')), ['+', ''], 'plus key');
check(translate('3件の変更を準備しました。', 'en'), 'Prepared 3 change(s).', 'pattern');
check(translate('Aをキーマップへドラッグ', 'de'), 'A auf die Belegung ziehen', 'palette pattern');
check(translate('接続エラー', 'ja'), '接続エラー', 'Japanese is the source');
for (const language of ['en', 'zh-CN', 'ko', 'th', 'es', 'de']) {
  if (translate('キーを編集', language) === undefined) throw new Error('missing ' + language);
}
const source = fs.readFileSync('i18n.js', 'utf8');
const table = vm.runInNewContext('(' + source.slice(source.indexOf('var rows = [') + 11, source.indexOf('\n  ];', source.indexOf('var rows = [')) + 4) + ')');
for (const row of table) {
  if (row.length !== 7 || row.some(value => !value)) throw new Error('incomplete translation row: ' + row[0]);
}
console.log('i18n checks passed (' + table.length + ' strings, 6 languages)');
