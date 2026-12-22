/* Icongen v2: every call to the server. Uses the same session as generate.html
   (localStorage acko_session_token), so someone signed in there is signed in here. */
(function () {
  'use strict';
  var TOKEN_KEY = 'acko_session_token';
  var EMAIL_KEY = 'acko_session_email';
  var MODEL = { path: '/api/openai/v1/images/generations', editPath: '/api/openai/v1/images/edits',
                modelId: 'gpt-image-2.5-sunburst', name: 'GPT Image 2.5', key: 'openai-gpt-image-2-5' };

  function token() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }

  /* Sign-ins last 12 hours. The token carries its end time, so we can tell it has run out
     before sending anything: the server turns an expired upload down mid-send, which the
     browser only reports as "Failed to fetch". */
  var onExpired = null;
  function expired() {
    var t = token();
    if (!t) return false;
    try {
      var b = t.split('.')[0].replace(/-/g, '+').replace(/_/g, '/');
      var exp = JSON.parse(atob(b + '==='.slice((b.length + 3) % 4))).exp || 0;
      return exp * 1000 < Date.now() + 60000;
    } catch (e) { return false; }
  }
  function signInAgain() {
    var e = new Error('Sign in again.');
    e.status = 401; e.expired = true;
    if (onExpired) onExpired();
    return e;
  }

  function timeout(ms) {
    var c = new AbortController();
    setTimeout(function () { c.abort(); }, ms);
    return c.signal;
  }

  /* fetch, with the browser's raw network errors turned into plain words:
     a timeout says "signal is aborted without reason", a dropped connection
     "Failed to fetch". */
  async function go(url, opts) {
    try { return await fetch(url, opts); }
    catch (e) {
      var C = (window.IcongenCopy || {}).errors || {};
      if (e && e.name === 'AbortError') throw new Error(C.slow || 'The server took too long to answer. Try again.');
      if (e && e.name === 'TypeError') throw new Error(C.offline || 'Couldn’t reach the server. Check your connection and try again.');
      throw e;
    }
  }

  async function errorText(res) {
    var raw = await res.text();
    try {
      var d = JSON.parse(raw);
      if (d.error && typeof d.error === 'object') return d.error.message || ('Error ' + res.status);
      if (d.error) return d.error;
    } catch (e) { /* not JSON */ }
    return 'Error ' + res.status;
  }

  async function call(method, url, body, ms) {
    var isAuth = url.indexOf('/auth/') === 0;
    if (!isAuth && expired()) throw signInAgain();
    var opts = { method: method, headers: { 'x-session-token': token() }, signal: timeout(ms || 30000) };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    var res = await go(url, opts);
    if (res.status === 401 && !isAuth) throw signInAgain();
    if (!res.ok) {
      var err = new Error(await errorText(res));
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function login(email) {
    var d = await call('POST', '/auth/login', { email: email });
    localStorage.setItem(TOKEN_KEY, d.token);
    localStorage.setItem(EMAIL_KEY, d.email);
    return d;
  }

  async function session() {
    if (!token()) return null;
    try {
      var d = await call('GET', '/auth/session');
      return d.valid ? d : null;
    } catch (e) { return null; }
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
  }

  async function json(url) {
    var res = await go(url, { signal: timeout(20000) });
    if (!res.ok) throw new Error(url + ' ' + res.status);
    return res.json();
  }

  /* History: every user's rows (the server returns all); pages of 300. */
  async function allIconHistory() {
    var out = [], before = '';
    for (var page = 0; page < 10; page++) {
      var d = await call('GET', '/api/history?limit=300' + (before ? '&before_ts=' + before : ''));
      var items = d.items || [];
      items.forEach(function (it) { if (it.kind === 'icon') out.push(it); });
      if (items.length < 300) break;
      before = items[items.length - 1].ts;
    }
    return out;
  }

  /* Reference images go to OpenAI as file parts, with a note per image. */
  async function refsToBlobs(refs) {
    // Fetched side by side; order (and so the IMAGE n numbering) is kept.
    var blobs = await Promise.all(refs.map(async function (r) {
      var res = await go(r.image, { signal: timeout(30000) });
      if (!res.ok) throw new Error('Could not read a reference image (' + res.status + ').');
      return res.blob();
    }));
    var notes = [];
    refs.forEach(function (r, i) { if (r.text) notes.push('IMAGE ' + (i + 1) + ' (reference-' + (i + 1) + '.png): ' + r.text); });
    return { blobs: blobs, notes: notes };
  }

  /* One Style 03 image. With references → edits endpoint, else generations.
     Same model and settings as v1: 1024 square, high quality, transparent. */
  async function generateImage(prompt, refs, onStage) {
    var res;
    if (expired()) throw signInAgain();
    if (refs && refs.length) {
      var rb = await refsToBlobs(refs);
      var fd = new FormData();
      fd.append('model', MODEL.modelId);
      fd.append('prompt', rb.notes.length ? prompt + ' ' + rb.notes.join(' ') : prompt);
      fd.append('n', '1');
      fd.append('size', '1024x1024');
      fd.append('quality', 'high');
      fd.append('background', 'transparent');
      fd.append('output_format', 'png');
      rb.blobs.forEach(function (b, i) { fd.append('image[]', b, 'reference-' + (i + 1) + '.png'); });
      if (onStage) onStage('draw');
      res = await go(MODEL.editPath, { method: 'POST', headers: { 'x-session-token': token() }, body: fd, signal: timeout(330000) });
    } else {
      if (onStage) onStage('draw');
      res = await go(MODEL.path, {
        method: 'POST', signal: timeout(330000),
        headers: { 'Content-Type': 'application/json', 'x-session-token': token() },
        body: JSON.stringify({ model: MODEL.modelId, prompt: prompt, n: 1, size: '1024x1024',
                               quality: 'high', background: 'transparent', output_format: 'png' }),
      });
    }
    if (res.status === 401) throw signInAgain();
    if (!res.ok) throw new Error(await errorText(res));
    var d = await res.json();
    var img = (d.data || [])[0];
    if (!img || !img.b64_json) throw new Error('No image came back.');
    return img.b64_json;
  }

  /* Saves the image (Supabase + thumbnail) and its history row. */
  function saveIcon(b64, meta) {
    return call('POST', '/api/generated/save', {
      kind: 'icon', mime: 'image/png', image_b64: 'data:image/png;base64,' + b64,
      prompt: meta.prompt, full_prompt: meta.fullPrompt, model: MODEL.name, model_id: MODEL.key,
      ratio: '1:1', resolution: '1024x1024', variant_of: meta.variantOf || '', batch_id: meta.batchId || '',
    }, 60000);
  }

  // Same as v1: shrink to `px` on the longest edge, halving first so thin
  // strokes survive, and keep the transparency (PNG). Never upscales.
  async function resizePng(blob, px, type) {
    var img = await createImageBitmap(blob);
    var w = img.width, h = img.height;
    if (!w || !h) throw new Error('Could not read the image size.');
    if (Math.max(w, h) <= px) return blob;
    var scale = px / Math.max(w, h), tw = Math.round(w * scale), th = Math.round(h * scale);
    function draw(src, cw, ch) {
      var c = document.createElement('canvas'); c.width = cw; c.height = ch;
      var x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      x.drawImage(src, 0, 0, cw, ch); return c;
    }
    var cur = draw(img, w, h);
    while (w > tw * 2) { w = Math.max(tw, Math.round(w / 2)); h = Math.max(th, Math.round(h / 2)); cur = draw(cur, w, h); }
    cur = draw(cur, tw, th);
    return new Promise(function (ok, bad) { cur.toBlob(function (b) { b ? ok(b) : bad(new Error('Could not resize the image.')); }, type || 'image/png', 0.85); });
  }

  // Resized and losslessly optimised on the server (~40% smaller, same pixels).
  // If that fails, fall back to resizing here so the download still works.
  async function optimised(url, px, fmt) {
    if (expired()) throw signInAgain();
    var res = await go('/api/icongen/download', { method: 'POST', signal: timeout(60000),
      headers: { 'Content-Type': 'application/json', 'x-session-token': token() },
      body: JSON.stringify({ url: url, px: px, format: fmt || 'png' }) });
    if (res.status === 401) throw signInAgain();
    if (!res.ok) throw new Error(await errorText(res));
    return res.blob();
  }

  /* Copy as a PNG (browsers can't put WebP on the clipboard). The clipboard
     write starts straight away, inside the click, with the image to follow;
     Safari refuses it otherwise. */
  function copyImage(url, px) {
    if (!navigator.clipboard || !navigator.clipboard.write || !window.ClipboardItem) {
      return Promise.reject(new Error('unsupported'));
    }
    var png = (async function () {
      var blob = null;
      try { blob = await optimised(url, px, 'png'); } catch (e) { if (e && e.expired) throw e; blob = null; }
      if (!blob || blob.type !== 'image/png') {
        var res = await go(url, { signal: timeout(30000) });
        if (!res.ok) throw new Error('Copy failed (' + res.status + ').');
        blob = await resizePng(await res.blob(), px, 'image/png');
        // Never upscaled: a small source comes back as is, so make sure it's PNG.
        if (blob.type !== 'image/png') blob = await toPng(blob);
      }
      return blob;
    })();
    return navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
  }
  async function toPng(blob) {
    var img = await createImageBitmap(blob), c = document.createElement('canvas');
    c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
    return new Promise(function (ok, bad) { c.toBlob(function (b) { b ? ok(b) : bad(new Error('Could not read the image.')); }, 'image/png'); });
  }

  async function download(url, name, px, fmt) {
    var blob = null;
    if (px) { try { blob = await optimised(url, px, fmt); } catch (e) { if (e && e.expired) throw e; blob = null; } }
    if (!blob) {
      var res = await go(url, { signal: timeout(30000) });
      if (!res.ok) throw new Error('Download failed (' + res.status + ').');
      blob = await res.blob();
      if (px) blob = await resizePng(blob, px, fmt === 'webp' ? 'image/webp' : 'image/png');
    }
    // Name it by what actually came back (a browser without WebP gives PNG).
    var ext = /webp/.test(blob.type) ? '.webp' : '.png';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (name || 'icongen').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() + (px ? '-' + px + 'px' : '') + ext;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  window.IcongenApi = {
    login: login, session: session, logout: logout,
    expired: expired, setOnExpired: function (fn) { onExpired = fn; },
    manifest: function () { return json('/style03_asset_manifest.json'); },
    libraryFile: function () { return json('/icongen/library.json'); },
    libraryEdits: function () { return call('GET', '/api/icongen/library').then(function (d) { return d.items || {}; }); },
    saveLibraryEdit: function (key, name, category, words) { return call('POST', '/admin/icongen/library', { key: key, name: name, category: category, words: words }); },
    iconHistory: allIconHistory,
    collections: function () { return call('GET', '/api/collections').then(function (d) { return d.items || []; }); },
    setSaved: function (id, saved, title) { return call('POST', '/api/collections/toggle', { id: id, saved: saved, cachedTitle: title || '', cachedTs: Date.now() }); },
    markUsed: function (id, how) { return call('POST', '/api/icongen/used', { id: id, how: how }); },
    reviewState: function () { return call('GET', '/api/icongen/state').then(function (d) { return d.items || {}; }); },
    approve: function (id, approved, title) {
      var body = { id: id, approved: approved };
      if (title !== undefined) body.title = title;
      return call('POST', '/admin/history/approve', body);
    },
    reject: function (id, rejected) { return call('POST', '/admin/icongen/reject', { id: id, rejected: rejected }); },
    remove: function (id) { return call('POST', '/api/history/delete', { id: id }); },
    usage: function () { return call('GET', '/api/usage/today'); },
    generateImage: generateImage, saveIcon: saveIcon, download: download, copyImage: copyImage,
  };
})();
