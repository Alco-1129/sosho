const fs = require('fs');
const vm = require('vm');

const source = fs.readFileSync('ui-enhancements.js', 'utf8');
const found = /\n  function detectKeyboardLayout\([\s\S]*?\r?\n  }/.exec(source);
if (!found) throw new Error('detectKeyboardLayout not found');
const detect = vm.runInNewContext('(' + found[0].trim() + ')');

const us = { KeyQ: 'q', KeyW: 'w', KeyS: 's', KeyD: 'd', KeyY: 'y', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Backslash: '\\' };
const check = (changes, expected) => {
  const actual = detect(new Map(Object.entries({ ...us, ...changes })));
  if (actual !== expected) throw new Error('expected ' + expected + ', got ' + actual);
};

check({}, 'US');
check({ BracketLeft: '@', BracketRight: '[', Quote: ':', Backslash: ']' }, 'Japanese');
check({ Backslash: '#' }, 'UK');
check({ KeyY: 'z', Semicolon: 'ö', Quote: 'ä', BracketLeft: 'ü', Backslash: '#' }, 'German');
check({ KeyQ: 'a', KeyW: 'z', Semicolon: 'm' }, 'French');
check({ KeyS: 'o', KeyD: 'e' }, 'Dvorak');
check({ KeyS: 'r', KeyD: 's' }, 'Colemak');
check({ KeyW: 'd', KeyD: 'h' }, 'Workman');
console.log('layout detection checks passed');
