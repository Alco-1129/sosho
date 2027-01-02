/* Tap dance editor, shown in the "タップダンス" tab of the key settings.
 * Definitions live in the keyboard and travel over the macro RPC (ids 100-107). */
(function (global) {
  'use strict';
  var BASE = 100, COUNT = 8, SIZE = 24;
  var KINDS = { 'Key Press': 1, 'Momentary Layer': 2, 'Toggle Layer': 3 };
  var SLOTS = ['1回タップ', '2回タップ', '3回タップ', '長押し'];

  function encode(index, term, actions) {
    var bytes = new Uint8Array(SIZE), view = new DataView(bytes.buffer);
    bytes[0] = 0x54;
    bytes[1] = index;
    view.setUint16(2, term, true);
    actions.forEach(function (action, i) {
      bytes[4 + i * 5] = action.kind;
      view.setUint32(5 + i * 5, action.param >>> 0, true);
    });
    return bytes;
  }

  function decode(bytes) {
    if (!bytes || bytes.length !== SIZE || bytes[0] !== 0x54) return null;
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    return {
      term: view.getUint16(2, true),
      actions: SLOTS.map(function (_, i) { return { kind: bytes[4 + i * 5], param: view.getUint32(5 + i * 5, true) }; })
    };
  }

  global.soshoTapDance = { encode: encode, decode: decode };
  var doc = global.document;
  if (!doc) return;

  function state() { return global.soshoStudioState; }
  function connected() { return !!(state() && state().rpc && state().deviceState); }

  /* An action the selects offer, as the keyboard stores it. */
  function toStored(action) {
    if (!action) return { kind: 0, param: 0 };
    var binding = global.soshoResolveBinding(action);
    var behavior = binding && (state().deviceState.behaviors || []).filter(function (b) { return Number(b.id) === Number(binding.behaviorId); })[0];
    var kind = behavior && KINDS[behavior.displayName];
    return kind ? { kind: kind, param: binding.param1 } : null;
  }

  function fromStored(action) {
    if (action.kind === 2) return 'MO ' + action.param;
    if (action.kind === 3) return 'TG ' + action.param;
    return action.kind === 1 ? global.soshoUsageLabel(action.param) : '';
  }

  /* Keys, modifiers and layer switches: what a tap or hold can do. */
  function fillSelect(select, slot) {
    var catalog = global.soshoKeyCatalog;
    var layers = doc.querySelectorAll('.layer-button').length || 11;
    select.innerHTML = '';
    select.appendChild(new Option('未設定', ''));
    catalog.groups(layers).forEach(function (group) {
      if (['basic', 'fkeys', 'modifiers', 'symbols', 'jis', 'media', 'layer'].indexOf(group.id) < 0) return;
      var optgroup = doc.createElement('optgroup');
      optgroup.label = group.tab;
      group.sections.forEach(function (section) {
        section.keys.forEach(function (key) {
          if (key.action === 'Transparent' || key.action === 'None') return;
          if (/^TO |^OSL /.test(key.action) || (/^MO /.test(key.action) && slot !== 3) || (/^TG /.test(key.action) && slot === 3)) return;
          optgroup.appendChild(new Option(key.label, key.action));
        });
      });
      if (optgroup.children.length) select.appendChild(optgroup);
    });
  }

  function choose(select, action) {
    var normalize = global.soshoKeyCatalog.normalize;
    var found = Array.prototype.filter.call(select.options, function (option) { return option.value === action; })[0]
      || Array.prototype.filter.call(select.options, function (option) { return action && action.length > 1 && normalize(option.value) === normalize(action); })[0];
    if (!found && action) { found = new Option(action, action); select.appendChild(found); }
    select.value = found ? found.value : '';
  }

  function build(panel) {
    var form = doc.createElement('div');
    form.className = 'tap-dance-editor';
    form.innerHTML = '<h5>タップダンスの中身</h5>' +
      '<label><span>番号</span><select data-td-index></select></label>' +
      SLOTS.map(function (name, i) { return '<label><span>' + name + '</span><select data-td-slot="' + i + '"></select></label>'; }).join('') +
      '<label><span>判定時間（ミリ秒）</span><input data-td-term type="number" min="50" max="1000" step="10" value="200"></label>' +
      '<div class="tap-dance-actions"><button type="button" data-td-save>実機に保存</button><button type="button" data-td-delete>削除</button></div>' +
      '<p class="palette-help" data-td-status></p>';
    panel.appendChild(form);

    var index = form.querySelector('[data-td-index]');
    for (var i = 0; i < COUNT; i++) index.appendChild(new Option('Tap Dance ' + i, String(i)));
    var selects = Array.prototype.slice.call(form.querySelectorAll('[data-td-slot]'));
    selects.forEach(fillSelect);
    var term = form.querySelector('[data-td-term]');
    var status = form.querySelector('[data-td-status]');
    var buttons = Array.prototype.slice.call(form.querySelectorAll('button'));

    function say(text) { status.textContent = text; }
    function busy(value) { buttons.forEach(function (button) { button.disabled = value || !connected(); }); }

    function load() {
      if (!connected()) { busy(true); say('接続すると、実機の内容を読み書きできます。'); return; }
      busy(true);
      say('読み込み中…');
      var wanted = Number(index.value);
      state().rpc.getMacro(BASE + wanted).then(function (data) {
        if (wanted !== Number(index.value)) return;
        var saved = decode(data.data);
        selects.forEach(function (select, slot) { fillSelect(select, slot); choose(select, saved ? fromStored(saved.actions[slot]) : ''); });
        term.value = saved ? saved.term : 200;
        say(saved ? '実機の内容を表示しています。' : 'この番号は未設定です。');
        busy(false);
      }).catch(function () {
        say('読み込めません。右側のファームウェアを2027-01-04以降に更新してください。');
        busy(false);
      });
    }

    index.addEventListener('change', load);
    form.querySelector('[data-td-save]').addEventListener('click', function () {
      if (!connected()) return load();
      var actions = selects.map(function (select) { return toStored(select.value); });
      if (actions.some(function (action) { return !action; })) return say('この操作はタップダンスに使えません。');
      if (!actions[0].kind) return say('1回タップを選んでください。');
      var time = Math.max(50, Math.min(1000, Math.round(Number(term.value) || 200)));
      var id = Number(index.value);
      busy(true);
      state().rpc.setMacro(BASE + id, encode(id, time, actions))
        .then(function () { return state().rpc.getMacro(BASE + id); })
        .then(function (data) {
          if (!decode(data.data)) throw new Error('read back failed');
          term.value = time;
          say('保存しました。キー一覧の Tap Dance をキーに割り当てて、右上の「保存」を押してください。');
        })
        .catch(function () { say('保存できませんでした。接続とファームウェアを確認してください。'); })
        .then(function () { busy(false); });
    });
    form.querySelector('[data-td-delete]').addEventListener('click', function () {
      if (!connected()) return load();
      busy(true);
      state().rpc.deleteMacro(BASE + Number(index.value)).then(load).catch(function () { say('削除できませんでした。'); busy(false); });
    });
    /* A click on a Tap Dance key in the list shows its contents. */
    panel.addEventListener('click', function (event) {
      var match = /^Tap Dance (\d)$/.exec(event.target.dataset && event.target.dataset.keymapAction || '');
      if (match) { index.value = match[1]; load(); }
    });
    return load;
  }

  var tries = 0;
  var wait = global.setInterval(function () {
    var panel = doc.querySelector('[data-palette-category="tapdance"]');
    var tab = doc.querySelector('[data-palette-tab="tapdance"]');
    if (!panel || !tab) { if (++tries > 40) global.clearInterval(wait); return; }
    global.clearInterval(wait);
    var load = build(panel);
    tab.addEventListener('click', load);
    load();
  }, 250);
}(typeof window !== 'undefined' ? window : globalThis));
