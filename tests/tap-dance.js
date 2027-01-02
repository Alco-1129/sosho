// The definition sent to the keyboard matches the 24-byte layout the firmware reads.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = { window: {}, Uint8Array, DataView };
vm.runInNewContext(fs.readFileSync('tap-dance.js', 'utf8'), context);
const { encode, decode } = context.window.soshoTapDance;
const actions = [{ kind: 1, param: 0x70004 }, { kind: 1, param: 0x70029 }, { kind: 0, param: 0 }, { kind: 2, param: 3 }];
const bytes = encode(2, 200, actions);
assert.equal(bytes.length, 24);
assert.deepEqual(Array.from(bytes.slice(0, 9)), [0x54, 2, 200, 0, 1, 4, 0, 7, 0]);
assert.deepEqual(JSON.parse(JSON.stringify(decode(bytes))), { term: 200, actions });
assert.equal(decode(new Uint8Array(0)), null);
console.log('tap dance encoding ok');
