const fs = require('fs');
const vm = require('vm');

let layout = 'Japanese';
const context = {
  window: {},
  document: {
    getElementById(id) { return id === 'layout-selector' ? { value: layout } : null; },
    querySelector() { return null; }
  },
  setInterval() {}
};
vm.runInNewContext(fs.readFileSync('sosho-rpc-ui.js', 'utf8'), context);
const { label, keyboardUsage } = context.window.soshoModifierDiagnostics;
const usage = (code, shift) => (((shift ? 2 : 0) << 24) | (7 << 16) | code) >>> 0;
const check = (actual, expected, name) => {
  if (actual !== expected) throw new Error(name + ': expected ' + expected + ', got ' + actual);
};

check(keyboardUsage('@'), usage(0x2f), 'JIS @ is not Shift+2');
check(keyboardUsage('＠'), usage(0x2f), 'full-width @');
check(keyboardUsage('"'), usage(0x1f, true), 'JIS double quote');
check(keyboardUsage('Ctrl+@') >>> 0, (usage(0x2f) | (1 << 24)) >>> 0, 'modified @');
for (const character of '!"#$%&\'()-=^~@`[{]};+:*,<.>/?\\_¥|') {
  check(label(keyboardUsage(character)), character, 'round trip ' + character);
}
check(label(usage(0x1f, true)), '"', 'Shift+2 reads back as the typed character');

layout = 'US';
check(keyboardUsage('@'), usage(0x1f, true), 'US @ stays Shift+2');
check(label(usage(0x2f)), '[', 'US bracket');
console.log('JIS layout checks passed');
