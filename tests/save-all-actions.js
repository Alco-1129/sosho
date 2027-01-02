// Every action the editor offers must convert to a binding that the firmware accepts.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const enhancements = fs.readFileSync('ui-enhancements.js', 'utf8');
let source = fs.readFileSync('sosho-rpc-ui.js', 'utf8');
const hook = '  function setStatus(text) {';
assert.ok(source.includes(hook));
source = source.replace(hook, '  global.__test = { resolve: resolveBinding, holdTap: resolveHoldTapBinding, label: hidUsageLabel, behaviors: function (value) { behaviorById = value; behaviorIds = Object.keys(value); } };\n' + hook);

const element = { addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, setAttribute() {}, dataset: {} };
const window = { soshoEditor: { getTransport() { return null; }, getLayers() { return []; } }, ZmkStudioRpc() {}, addEventListener() {} };
vm.runInNewContext(source, { window, document: { getElementById() { return element; }, querySelector() { return element; }, querySelectorAll() { return []; } }, setInterval() {}, setTimeout() {}, console });
const api = window.__test;

// Same shape as the metadata the SO-SHO firmware advertises.
const hid = [{ type: 'hid_usage' }];
const layer = [{ type: 'layer_id' }];
const constant = (name, value) => ({ type: 'constant', name, constant: value });
const behaviors = {};
let nextId = 1;
function add(displayName, param1, param2) {
  behaviors[nextId] = { id: nextId, displayName, metadata: param1 ? [{ param1, param2: param2 || [] }] : [] };
  nextId++;
}
// The keyboard lists the mouse behavior before Key Press.
add('Mouse Key Press', [1, 2, 4, 8, 16].map((value, i) => constant('MB' + (i + 1), value)));
add('Key Press', hid);
['Momentary Layer', 'Toggle Layer', 'To Layer', 'Sticky Layer'].forEach((name) => add(name, layer));
add('Mod-Tap', hid, hid);
add('Layer-Tap', layer, hid);
add('Bluetooth', [constant('Clear Selected Profile', 0), constant('Clear All Profiles', 4), constant('Select Profile', 3)]);
add('Output Selection', [constant('BLE Output', 2), constant('Toggle Outputs', 0)]);
add('Transparent');
add('None');
add('Reset');
add('Bootloader');
add('sosho_controls', ['CPI -', 'CPI +', 'Trackpad -', 'Trackpad +', 'Auto Mouse Toggle', 'Scroll -', 'Scroll +'].map(constant).concat([constant('Left Bootloader', 25)]));
add('sosho_runtime_macro', Array.from({ length: 16 }, (_, i) => constant('Macro ' + i, i)));
add('sosho_tap_dance', Array.from({ length: 8 }, (_, i) => constant('Tap Dance ' + i, i)));
add('sosho_wheel', ['Wheel Up', 'Wheel Down', 'Wheel Left', 'Wheel Right'].map(constant));
api.behaviors(behaviors);

// The patched firmware limit: any keyboard usage up to 0xFF with HKRO reports.
function accepted(binding) {
  return !!binding && binding.param1 >= 0 && binding.param2 >= 0;
}

const catalogContext = { window: {} };
vm.runInNewContext(fs.readFileSync('key-catalog.js', 'utf8'), catalogContext);
const groups = {};
catalogContext.window.soshoKeyCatalog.groups(11).forEach(group => { groups[group.tab] = [].concat(...group.sections.map(section => section.keys.map(key => key.action))); });
const japanese = ['LANG1', 'LANG2', 'LANG5', 'INT1', 'INT2', 'INT3', 'INT4', 'INT5'];
// USB output is disabled in this firmware and "No Output" is not advertised.
const unsupported = new Set(['USB Output', 'No Output']);
const failures = [];
for (const action of new Set(Object.values(groups).flat().concat(japanese))) {
  if (!unsupported.has(action) && !accepted(api.resolve(action, null))) failures.push(action);
}
assert.deepEqual(failures, []);

const keys = [...new Set(groups['基本'].concat(groups['記号']))].filter((key) => key !== 'Transparent' && key !== 'None');
for (const modifier of ['Ctrl', 'Shift', 'Alt', 'GUI', 'Right Ctrl', 'Right Shift', 'Right Alt', 'Right GUI', 'RCTRL', 'RGUI']) {
  for (const key of keys) assert.ok(accepted(api.resolve(modifier + '+' + key, null)), modifier + '+' + key);
}
assert.equal(api.resolve('RGUI+A', null).param1, 0x80070004);
assert.equal(api.resolve(api.label(0x80070004), null).param1, 0x80070004);

assert.deepEqual({ ...api.holdTap('A', '1') }, { behaviorId: 8, param1: 1, param2: 0x70004 });
assert.ok(accepted(api.holdTap('A', 'Right GUI')));
assert.ok(accepted(api.holdTap('Right Alt+A', 'Ctrl+Shift')));
assert.equal(api.resolve('BT2', null).param2, 2);
assert.ok(!enhancements.includes("'DF 0'"));

// Plain keys must be key presses, never a mouse button with the same number.
const keyPress = Object.values(behaviors).find((b) => b.displayName === 'Key Press').id;
for (const key of ['A', 'E', 'M', 'F13', 'Escape', '1']) assert.equal(api.resolve(key, null).behaviorId, keyPress, key);
assert.equal(api.resolve('Mouse Middle', null).param1, 4);

console.log('All editor actions convert to valid bindings');
