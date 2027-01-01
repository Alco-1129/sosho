/* Browser firmware writer for the XIAO nRF52840 UF2 bootloader drive.
 * The released images and their hashes are listed in firmware/manifest.json. */
(function (root) {
  'use strict';

  var BASE = '/sosho/firmware/';
  var TARGET_NAME = 'SO-SHO-UPDATE.UF2';

  /* The flash contents stored in a UF2 image, as one string. */
  function uf2Payload(buffer) {
    if (!buffer.byteLength || buffer.byteLength % 512) throw new Error('uf2');
    var view = new DataView(buffer);
    var bytes = new Uint8Array(buffer);
    var parts = [];
    for (var offset = 0; offset < buffer.byteLength; offset += 512) {
      if (view.getUint32(offset, true) !== 0x0A324655 || view.getUint32(offset + 4, true) !== 0x9E5D5157 || view.getUint32(offset + 508, true) !== 0x0AB16F30) throw new Error('uf2');
      var size = view.getUint32(offset + 16, true);
      if (size > 476) throw new Error('uf2');
      parts.push(String.fromCharCode.apply(null, bytes.subarray(offset + 32, offset + 32 + size)));
    }
    return parts.join('');
  }

  /* Only the right (Central) firmware carries the SO-SHO control behaviour.
   * Returns 'ok', 'block' (certainly the other half) or 'confirm' (unknown). */
  function checkSide(side, currentPayload) {
    if (currentPayload === null) return 'confirm';
    var isRight = currentPayload.indexOf('sosho_controls') >= 0;
    if (side === 'left') return isRight ? 'block' : 'ok';
    return isRight ? 'ok' : 'confirm';
  }

  if (typeof module === 'object' && module.exports) module.exports = { uf2Payload: uf2Payload, checkSide: checkSide };
  if (!root || !root.document) return;

  var copy = {
    ja: {
      title: 'ブラウザから書き込む', intro: '書き込む側だけをUSBでつなぎ、リセットボタンを2回素早く押して「XIAO-BOOT」ドライブを表示させます。ボタンを押したら、そのドライブを選んで「ファイルを編集」を許可してください。左右は片方ずつ書き込みます。',
      right: '右側（トラックボール）に書き込む', left: '左側（トラックパッド）に書き込む', version: '配布中の版: ', download: 'うまくいかない場合は、UF2をダウンロードしてドライブへコピーしてください:', dlRight: '右側のUF2', dlLeft: '左側のUF2',
      unsupported: 'このブラウザは直接書き込みに対応していません。PCのChromeかEdgeを使うか、下のUF2をダウンロードしてください。',
      pick: 'XIAO-BOOTドライブを選んでください…', checking: 'ドライブとファームウェアを確認しています…', writing: '書き込み中です。ケーブルを抜かないでください。', waiting: '再起動を待っています…',
      done: '書き込みが完了し、キーボードが再起動しました。', notBoot: '選んだ場所はXIAOのブートローダードライブではありません。', wrong: '接続されているのは右側です。左側は書き込みませんでした。',
      confirmRight: '今のファームウェアから右側と確認できません。左側をつないでいる可能性があります。右側で間違いなければOKを押してください。', confirmUnknown: '今のファームウェアを読み取れず、左右を確認できません。選んだ側で間違いなければOKを押してください。',
      cancel: '書き込みを中止しました。', badFile: '配布ファイルを確認できないため、書き込みませんでした。', stillThere: '書き込み後もドライブが残っています。書き込めていない可能性があります。UF2をドライブへ直接コピーしてください。', failed: '書き込みに失敗しました: '
    },
    en: {
      title: 'Write from the browser', intro: 'Connect only the half you are updating by USB and press reset twice quickly so the XIAO-BOOT drive appears. Press a button below, pick that drive and allow editing. Update one half at a time.',
      right: 'Write the right half (trackball)', left: 'Write the left half (trackpad)', version: 'Release: ', download: 'If that fails, download the UF2 and copy it to the drive:', dlRight: 'Right UF2', dlLeft: 'Left UF2',
      unsupported: 'This browser cannot write directly. Use desktop Chrome or Edge, or download the UF2 below.',
      pick: 'Select the XIAO-BOOT drive…', checking: 'Checking the drive and firmware…', writing: 'Writing. Do not unplug the cable.', waiting: 'Waiting for the restart…',
      done: 'The firmware was written and the keyboard restarted.', notBoot: 'That is not a XIAO bootloader drive.', wrong: 'The connected half is the right one. Nothing was written to it as the left.',
      confirmRight: 'The current firmware does not identify this as the right half. It may be the left. Press OK only if it is the right half.', confirmUnknown: 'The current firmware cannot be read, so the half cannot be checked. Press OK only if you chose the correct half.',
      cancel: 'Writing was cancelled.', badFile: 'The release file could not be verified, so nothing was written.', stillThere: 'The drive is still present, so the write may have failed. Copy the UF2 to the drive directly.', failed: 'Writing failed: '
    }
  };

  var document = root.document;
  var app = document.querySelector('.app');
  if (!app) return;

  var card = document.createElement('section');
  card.className = 'card fw-flasher';
  card.innerHTML = '<h3 data-fw="title"></h3><p data-fw="intro"></p><p class="fw-version"></p>' +
    '<div class="fw-actions"><button type="button" data-side="right" data-fw="right"></button><button type="button" data-side="left" data-fw="left"></button></div>' +
    '<p class="fw-status" role="status" aria-live="polite" hidden></p>' +
    '<p class="fw-download"><span data-fw="download"></span> <a data-download="right" data-fw="dlRight" download></a> ・ <a data-download="left" data-fw="dlLeft" download></a></p>';
  app.appendChild(card);

  var status = card.querySelector('.fw-status');
  var buttons = Array.prototype.slice.call(card.querySelectorAll('button[data-side]'));
  var language = document.getElementById('language-select');
  var manifest = null;
  var busy = false;

  function text() { return !language || language.value !== 'en' ? copy.ja : copy.en; }
  function show(message, state) { status.hidden = false; status.textContent = message; status.dataset.state = state || ''; }
  function render() {
    var values = text();
    card.querySelectorAll('[data-fw]').forEach(function (node) { node.textContent = values[node.dataset.fw]; });
    card.querySelector('.fw-version').textContent = manifest ? values.version + manifest.version : '';
    var supported = typeof root.showDirectoryPicker === 'function';
    buttons.forEach(function (button) { button.disabled = busy || !manifest || !supported; });
    if (!supported) show(values.unsupported, 'error');
  }

  function loadManifest() {
    return root.fetch(BASE + 'manifest.json', { cache: 'no-store' }).then(function (response) {
      if (!response.ok) throw new Error('manifest ' + response.status);
      return response.json();
    }).then(function (data) {
      manifest = data;
      card.querySelectorAll('[data-download]').forEach(function (link) { link.href = BASE + data.sides[link.dataset.download].file; });
      render();
    }).catch(function () { show(text().badFile, 'error'); });
  }

  async function readFile(directory, name) {
    var handle = await directory.getFileHandle(name);
    return (await handle.getFile()).arrayBuffer();
  }

  async function fetchImage(side) {
    var entry = manifest.sides[side];
    var response = await root.fetch(BASE + entry.file, { cache: 'no-store' });
    if (!response.ok) throw new Error(text().badFile);
    var buffer = await response.arrayBuffer();
    var digest = new Uint8Array(await root.crypto.subtle.digest('SHA-256', buffer));
    var hex = Array.prototype.map.call(digest, function (byte) { return (byte < 16 ? '0' : '') + byte.toString(16); }).join('');
    if (hex !== entry.sha256) throw new Error(text().badFile);
    uf2Payload(buffer);
    return buffer;
  }

  /* The bootloader restarts the board as soon as it has every block, so the
   * drive disappearing is the sign of success. */
  async function driveGone(directory) {
    for (var attempt = 0; attempt < 30; attempt++) {
      await new Promise(function (resolve) { root.setTimeout(resolve, 500); });
      try { await readFile(directory, 'INFO_UF2.TXT'); } catch (error) { return true; }
    }
    return false;
  }

  async function flash(side) {
    var values = text();
    show(values.pick, 'working');
    var directory = await root.showDirectoryPicker({ id: 'sosho-uf2', mode: 'readwrite' });
    show(values.checking, 'working');
    var info;
    try { info = new TextDecoder().decode(await readFile(directory, 'INFO_UF2.TXT')); } catch (error) { info = ''; }
    if (!/nRF52840/i.test(info)) return show(values.notBoot, 'error');

    var current = null;
    try { current = uf2Payload(await readFile(directory, 'CURRENT.UF2')); } catch (error) { current = null; }
    var verdict = checkSide(side, current);
    if (verdict === 'block') return show(values.wrong, 'error');
    if (verdict === 'confirm' && !root.confirm(current === null ? values.confirmUnknown : values.confirmRight)) return show(values.cancel);

    var image = await fetchImage(side);
    show(values.writing, 'working');
    var writeError = null;
    var wroteAll = false;
    try {
      var writable = await (await directory.getFileHandle(TARGET_NAME, { create: true })).createWritable();
      await writable.write(image);
      wroteAll = true;
      await writable.close();
    } catch (error) {
      /* Closing often fails because the board has already restarted. */
      if (!wroteAll) throw error;
      writeError = error;
    }
    show(values.waiting, 'working');
    if (await driveGone(directory)) return show(values.done, 'ok');
    show(writeError ? values.failed + writeError.message : values.stillThere, 'error');
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', async function () {
      if (busy) return;
      busy = true;
      render();
      try {
        await flash(button.dataset.side);
      } catch (error) {
        if (error && error.name === 'AbortError') show(text().cancel);
        else show(text().failed + (error && error.message), 'error');
      }
      busy = false;
      render();
    });
  });

  if (language) language.addEventListener('change', function () { root.setTimeout(render, 0); });
  render();
  loadManifest();
}(typeof window === 'object' ? window : null));
