const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
// The page script is a classic script, so evaluate it with a stand-in module.
const exported = { exports: {} };
new Function('module', 'window', fs.readFileSync('firmware-flasher.js', 'utf8'))(exported, undefined);
const { uf2Payload, checkSide } = exported.exports;

const manifest = JSON.parse(fs.readFileSync('firmware/manifest.json', 'utf8'));
const payload = {};
for (const side of ['right', 'left']) {
  const { file, sha256 } = manifest.sides[side];
  const data = fs.readFileSync('firmware/' + file);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'), sha256, file);
  payload[side] = uf2Payload(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
}

assert.equal(checkSide('right', payload.right), 'ok');
assert.equal(checkSide('left', payload.left), 'ok');
assert.equal(checkSide('left', payload.right), 'block');
assert.equal(checkSide('right', payload.left), 'confirm');
assert.equal(checkSide('left', null), 'confirm');
assert.throws(() => uf2Payload(new ArrayBuffer(512)));

assert.match(fs.readFileSync('index.html', 'utf8'), /firmware-flasher\.js/);

console.log('SO-SHO browser firmware writer test passed');
