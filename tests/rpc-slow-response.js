// A response that is still arriving must not time out; silence still must.
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const window = {}; const context = { window, navigator: {}, setTimeout, clearTimeout, console, Uint8Array, TextEncoder, TextDecoder, Promise, Date, Number, String, Math, Array, Object, Error };
vm.runInNewContext(fs.readFileSync('zmk-studio-transport.js', 'utf8'), context);
const t = new window.ZmkBleTransport({});
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const slow = t._waitForFrame(120);
  t._consume(new Uint8Array([0xAB, 1]));
  for (let i = 0; i < 8; i++) { await sleep(50); t._consume(new Uint8Array([2])); }
  t._consume(new Uint8Array([0xAD]));
  assert.strictEqual((await slow).length, 9);
  await assert.rejects(t._waitForFrame(80), /Timed out/);
  const stalled = t._waitForFrame(80);
  t._consume(new Uint8Array([0xAB, 1]));
  await assert.rejects(stalled, /Timed out/);
  console.log('rpc slow response ok');
})().catch(e => { console.error(e); process.exit(1); });
