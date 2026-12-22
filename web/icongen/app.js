/* Icongen v2: the whole app. React 18 + htm (no build step) on the ACKO DS
   components. Screens: Sign in · Library (home) · Create · My work · Review. */
(function () {
  'use strict';
  var R = React, h = R.createElement, html = htm.bind(h);
  var useState = R.useState, useEffect = R.useEffect, useMemo = R.useMemo, useRef = R.useRef, useCallback = R.useCallback;
  var DS = window.ACKODesignSystem_cdd7cc;
  var Button = DS.Button, Chip = DS.Chip, Badge = DS.Badge, Card = DS.Card, Drawer = DS.Drawer, Dialog = DS.Dialog,
      Tabs = DS.Tabs, TextInput = DS.TextInput, Textarea = DS.Textarea, Toast = DS.Toast, Skeleton = DS.Skeleton,
      Alert = DS.Alert, Avatar = DS.Avatar, CounterBadge = DS.CounterBadge, Dropdown = DS.Dropdown, Progress = DS.Progress,
      ToggleGroup = DS.ToggleGroup, ToggleGroupItem = DS.ToggleGroupItem;
  var C = window.IcongenCopy, API = window.IcongenApi, E = window.IcongenEngine;

  /* ---------- small helpers ---------- */
  function fill(s, vars) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] != null ? vars[k] : ''; }); }
  function ago(ts) {
    var m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return 'Just now';
    if (m < 60) return m + ' min ago';
    var hr = Math.round(m / 60);
    if (hr < 24) return hr + 'h ago';
    var d = Math.round(hr / 24);
    return d === 1 ? 'Yesterday' : d + ' days ago';
  }
  function person(email) { var n = String(email || '').split('@')[0].split(/[._]/)[0]; return n ? n[0].toUpperCase() + n.slice(1) : 'Someone'; }
  function route() { var r = location.hash.replace(/^#\/?/, '').split('?')[0]; return ['create', 'mywork', 'review'].indexOf(r) >= 0 ? r : 'home'; }
  function go(r) { location.hash = r === 'home' ? '#/' : '#/' + r; window.scrollTo(0, 0); }

  /* An image that tries the 400px thumbnail first and falls back to the original. */
  function Img(p) {
    var thumb = p.thumb || (p.full ? E.thumbUrl(p.src) : p.src);
    var _s = useState(thumb), src = _s[0], setSrc = _s[1];
    useEffect(function () {
      setSrc(thumb);
      if (!p.full || thumb === p.src) return;
      // Large preview: show the thumbnail now, swap in the original once it's here.
      var big = new Image(), live = true;
      big.onload = function () { if (live) setSrc(p.src); };
      big.src = p.src;
      return function () { live = false; };
    }, [thumb, p.src, p.full]);
    return html`<img src=${src} alt=${p.alt || ''} loading="lazy" decoding="async"
      onError=${function () { if (src !== p.src) setSrc(p.src); }} />`;
  }

  /* Combine takes at most this many visuals, everywhere parts can be picked. */
  var MAX_PARTS = 3;
  /* Library parts for what the text names but the picked parts don't cover. */
  function libraryFill(refs, text, items) {
    var stemT = function (t) { return t.length > 3 ? t.replace(/(es|s)$/, '') : t; };
    var have = {}, urls = {};
    refs.forEach(function (r) {
      urls[r.url] = true;
      E.labelTerms(r.label || r.name || '').forEach(function (t) { have[stemT(String(t).toLowerCase())] = true; });
    });
    var room = MAX_PARTS - refs.length;
    if (room <= 0) return [];
    items = items || [];
    var out = [], covered = {};
    function add(it, terms) {
      if (urls[it.url]) return;
      urls[it.url] = true; out.push(it);
      terms.forEach(function (t) { covered[t] = true; });
    }
    E.autoPicks(text || '').forEach(function (pk) {
      var hit = (pk.hit || []).map(function (t) { return stemT(String(t).toLowerCase()); });
      if (!hit.some(function (t) { return !have[t] && !covered[t]; })) return;
      var it = items.find(function (x) { return x.url === pk.url; }) ||
        { id: 'auto:' + pk.url, url: pk.url, name: pk.label, label: pk.label, group: pk.group, category: '' };
      // One word: the plainest library visual for it, as search shows it
      // ("shield" → Shield, not Health Shield).
      if (hit.length === 1) { var b = bestFor(pk.hit[0], items, true); if (b) it = b; }
      add(it, hit);
    });
    // Words the engine has no visual for use the library's own names and
    // search words ("bike" → Scooter, whose search words say bike).
    queryWords(text).forEach(function (w) {
      var s = stem(w);
      // "acko" means the logo, which the engine handles, never a visual that has ACKO in its name.
      if (have[s] || covered[s] || GENERIC.has(w) || w === 'acko') return;
      var b = bestFor(w, items, false);
      if (b) add(b, [s]);
    });
    return out.slice(0, room);
  }
  /* The best library visual for one word, in search order: its name says the
     word, then core subjects, then the plainest (shortest) name. With named,
     only visuals whose name says the word; otherwise its name or search words
     must say it outright. Logos and badges are left to the engine. */
  function bestFor(w, items, named) {
    var s = stem(String(w).toLowerCase());
    var says = function (str) { return String(str || '').toLowerCase().split(/[^a-z0-9]+/).map(stem).indexOf(s) >= 0; };
    return items.filter(function (it) {
      if (it.group === 'logo' || it.group === 'semantic') return false;
      return named ? says(it.name) : (says(it.name) || says(it.words));
    }).sort(function (a, b) {
      return (says(a.name) ? 0 : 1) - (says(b.name) ? 0 : 1) || a.rank - b.rank || a.name.length - b.name.length;
    })[0] || null;
  }
  /* Words typed together ("CarCar", "carshield") are split when every piece is
     a library word, so the library still finds them. "scar" stays as it is. */
  var vocabCache = { items: null, set: null };
  function libVocab(items) {
    if (vocabCache.items === items) return vocabCache.set;
    var v = new Set();
    (items || []).forEach(function (it) {
      (it.name + ' ' + (it.words || '')).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).forEach(function (t) {
        if (t.length >= 3 && !/^\d+$/.test(t)) { v.add(t); v.add(t.length > 3 ? t.replace(/(es|s)$/, '') : t); }
      });
    });
    vocabCache = { items: items, set: v };
    return v;
  }
  function splitJoined(text, items) {
    var v = libVocab(items);
    return String(text || '').replace(/[a-z0-9]+/gi, function (word) {
      var w = word.toLowerCase();
      if (w.length < 6 || v.has(w)) return word;
      // Fewest pieces, each a library word of 3+ letters.
      var best = [[]];
      for (var i = 1; i <= w.length; i++) {
        best[i] = null;
        for (var j = Math.max(0, i - 20); j <= i - 3; j++) {
          if (best[j] && v.has(w.slice(j, i)) && (!best[i] || best[j].length + 1 < best[i].length)) best[i] = best[j].concat([w.slice(j, i)]);
        }
      }
      return best[w.length] && best[w.length].length > 1 ? best[w.length].join(' ') : word;
    });
  }
  /* What a Generate press will send: the picked parts plus library fill. */
  function planRefs(w, items) {
    var refs = w.refs.slice(), text = splitJoined(w.text, items);
    var recreating = !!w.recreate && refs.some(function (r) { return r.upload; });
    var added = [];
    // Recreating: the uploaded image says what to draw, so the library doesn't add parts.
    if (w.useLib && !recreating) added = libraryFill(refs, text, items);
    return { refs: refs.concat(added), added: added, text: text, recreating: recreating };
  }
  /* An uploaded image becomes a part. It stays in the browser (a data URL) and
     goes straight to the model, so nothing is stored. Scaled to fit 1024 px and
     sent as WebP (keeps transparency) so the request stays small. */
  function readUpload(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\/(png|jpe?g|webp)$/i.test(file.type || '')) return reject(new Error(C.create.uploadBad));
      if (file.size > 12 * 1024 * 1024) return reject(new Error(C.create.uploadBig));
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var s = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * s)); c.height = Math.max(1, Math.round(img.naturalHeight * s));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        var data = c.toDataURL('image/webp', 0.9);
        if (data.indexOf('data:image/webp') !== 0) data = c.toDataURL('image/png');
        resolve({ id: 'upload:' + Date.now(), url: data, name: (file.name || 'Image').replace(/\.[a-z0-9]+$/i, ''),
          group: 'upload', category: '', upload: true });
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error(C.create.uploadFail)); };
      img.src = url;
    });
  }
  /* The same visual never goes in twice (matched by its file). */
  function uniqRefs(refs) {
    var seen = {};
    return (refs || []).filter(function (r) { var k = r.url || r.id; if (seen[k]) return false; seen[k] = true; return true; });
  }

  /* ---------- search ---------- */
  var FORMAT_WORDS = ['icon', 'icons', 'illustration', 'illustrations', 'visual', 'visuals', 'image', 'images',
    '3d', 'style', 'style3', 'style03', 's3', '03', '3', 'acko', 'picture', 'graphic'];
  var STOP = new Set(['a', 'an', 'the', 'with', 'and', 'for', 'of', 'on', 'in', 'to', 'my', 'some', 'me', 'i', 'need', 'want', 'please', 'show'].concat(FORMAT_WORDS));
  // "acko" is usually filler ("acko shield icon"), but joined to another part
  // ("acko and shield", "shield with acko logo") it means the ACKO logo.
  var BRAND_JOIN = /\b(and|with|plus|logo)\b|[&+]/;
  function queryWords(q) {
    var raw = String(q || '').toLowerCase();
    var keepBrand = BRAND_JOIN.test(raw);
    return raw.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(function (w) {
      return w && (!STOP.has(w) || (keepBrand && w === 'acko'));
    });
  }
  function stem(w) { return w.length > 3 ? w.replace(/(es|s)$/, '') : w; }
  function itemTerms(it) {
    var t = (it.name + ' ' + it.words + ' ' + it.category + ' ' + (it.label || '')).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    return t.map(stem);
  }
  function hits(it, w) {
    var s = stem(w);
    return it.terms.some(function (t) { return t === s || (s.length >= 4 && t.indexOf(s) === 0); });
  }
  // Library parts the description doesn't name. Each picked part must be
  // mentioned by its name or one of its search words, or the parts and the
  // description probably don't belong together. Empty text and uploads are exempt.
  var GENERIC = new Set(['badge', 'icon', 'visual', 'logo', '3d']);
  function unmentioned(refs, text, items) {
    var ws = String(text || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    if (!ws.length) return [];
    return refs.filter(function (r) {
      if (r.upload) return false;
      var it = items.find(function (x) { return x.id === r.id; }) || r;
      var terms = (it.name + ' ' + (it.words || '')).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/)
        .filter(function (t) { return t && !GENERIC.has(t) && !/^\d+$/.test(t); }).map(stem);
      // "X-ray" also matches "xray" / "xrays".
      var joined = String(it.name).toLowerCase().replace(/[^a-z0-9]/g, '');
      if (joined.length > 3) terms.push(stem(joined));
      if (!terms.length) return false;
      return !ws.some(function (w) { return hits({ terms: terms }, w); });
    });
  }
  function listNames(refs) {
    var n = refs.map(function (r) { return '“' + r.name + '”'; });
    return n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0];
  }
  // Take one from each word's list in turn, so "car coins" shows a car, a coin, a car…
  function mix(lists) {
    var out = [], i = 0, left = true;
    while (left) {
      left = false;
      lists.forEach(function (a) { if (i < a.length) { left = true; if (out.indexOf(a[i]) < 0) out.push(a[i]); } });
      i++;
    }
    return out;
  }
  function classify(q, items) {
    var ws = queryWords(q);
    if (!ws.length) return null;
    var exact = items.filter(function (it) { return ws.every(function (w) { return hits(it, w); }); });
    var per = ws.map(function (w) {
      // The best part for a word: its name says the word outright, then a core
      // library subject, then the plainest (shortest) name.
      var s = stem(w);
      function named(it) { return it.name.toLowerCase().split(/[^a-z0-9]+/).map(stem).indexOf(s) >= 0 ? 0 : 1; }
      return items.filter(function (it) { return hits(it, w); }).sort(function (a, b) {
        return named(a) - named(b) || a.rank - b.rank ||
          (a.group === 'logo' && b.group === 'logo' ? items.indexOf(a) - items.indexOf(b) : a.name.length - b.name.length);
      });
    });
    // With two or more words, a part list keeps only visuals whose name says the
    // word ("car" → cars, not the car key), unless no name says it.
    var plain = ws.length < 2 ? per : per.map(function (a, i) {
      var s = stem(ws[i]);
      var n = a.filter(function (it) { return it.name.toLowerCase().split(/[^a-z0-9]+/).map(stem).indexOf(s) >= 0; });
      return n.length ? n : a;
    });
    var found = [];
    plain.forEach(function (a) { a.forEach(function (it) { if (found.indexOf(it) < 0) found.push(it); }); });
    // A ready-made match comes first, but with two or more words the single
    // parts ("car", "coins") still show below so people can combine their own.
    if (exact.length) {
      return { type: 'exact', items: exact, ws: ws,
        more: ws.length > 1 ? mix(plain).filter(function (it) { return exact.indexOf(it) < 0; }) : [] };
    }
    if (per.every(function (a) { return a.length; })) {
      var parts = [];
      per.forEach(function (a) { if (parts.indexOf(a[0]) < 0) parts.push(a[0]); });
      parts = parts.slice(0, MAX_PARTS);
      return { type: 'partial', parts: parts, found: found, ws: ws };
    }
    return { type: 'none', found: found, ws: ws, missing: ws.filter(function (w, i) { return !per[i].length; }) };
  }
  function listParts(parts) {
    var a = parts.map(function (p) { return 'a ' + p.name.toLowerCase(); });
    return a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  }

  /* ---------- data ---------- */
  var GROUP_RANK = { core: 0, reference: 1, approved: 2, semantic: 3, logo: 4 };
  function buildLibrary(manifest, libFile, edits, approvedRows) {
    var assets = (libFile && libFile.assets) || {};
    var out = [];
    ['core', 'reference', 'semantic', 'logo'].forEach(function (g) {
      Object.keys(manifest[g] || {}).forEach(function (key) {
        var v = manifest[g][key], url = v.ref || v.original;
        if (!url) return;
        var base = assets[key] || {}, ed = edits[key] || {};
        var it = { id: 'lib:' + key, key: key, group: g, kind: 'library', url: url, thumb: E.thumbUrl(url),
          label: E.libLabel(key),
          name: ed.name || base.name || E.libLabel(key),
          category: ed.category || base.category || 'Objects',
          words: [base.words, ed.words].filter(Boolean).join(' '), rank: GROUP_RANK[g] };
        it.terms = itemTerms(it);
        out.push(it);
      });
    });
    approvedRows.forEach(function (row) {
      var key = 'h:' + row.id, ed = edits[key] || {};
      var it = { id: row.id, key: key, group: 'approved', kind: 'approved', url: row.imageUrl, thumb: E.thumbUrl(row.imageUrl),
        label: '', name: ed.name || E.displayName(row) || E.keywordName(row.prompt) || 'Visual',
        category: ed.category || 'Objects', words: ed.words || '', rank: GROUP_RANK.approved, row: row };
      if (it.name.length > 40) it.name = E.keywordName(row.prompt) || it.name.slice(0, 40);
      it.terms = itemTerms(it);
      out.push(it);
    });
    // Grid order: core, reference, approved, then logos, with the semantic badge set last.
    var SHOW = { core: 0, reference: 1, approved: 2, logo: 3, semantic: 4 };
    out.forEach(function (it, i) { it._i = i; });
    out.sort(function (a, b) { return SHOW[a.group] - SHOW[b.group] || a._i - b._i; });
    return out;
  }
  /* Every earlier version a row was made from (its variant_of chain). */
  function ancestorsOf(row, byId) {
    var out = [], seen = {}, cur = row;
    while (cur && cur.variantOf && byId[cur.variantOf] && !seen[cur.id]) { seen[cur.id] = 1; cur = byId[cur.variantOf]; out.push(cur); }
    return out;
  }

  /* ---------- toasts ---------- */
  function Toasts(p) {
    return html`<div class="ig-toasts" aria-live="polite">${p.items.map(function (t) {
      return html`<${Toast} key=${t.id} variant=${t.variant || 'neutral'} title=${t.title} duration=${0}
        onDismiss=${function () { p.onDismiss(t.id); }} />`;
    })}</div>`;
  }

  /* ---------- sign in ---------- */
  function SignIn(p) {
    var _e = useState(''), email = _e[0], setEmail = _e[1];
    var _b = useState(false), busy = _b[0], setBusy = _b[1];
    var _er = useState(''), err = _er[0], setErr = _er[1];
    function submit(ev) {
      ev.preventDefault();
      var v = email.trim().toLowerCase();
      if (!/^[^@\s]{2,}@acko\.tech$/.test(v)) { setErr(C.signIn.bad); return; }
      setBusy(true); setErr('');
      API.login(v).then(function () { return API.session(); }).then(p.onDone)
        .catch(function (e) { setErr(e.message); setBusy(false); });
    }
    var field = html`<${TextInput} inputType="email" label=${C.signIn.label} placeholder=${C.signIn.placeholder} value=${email}
        onChange=${function (e) { setEmail(e.target.value); }} error=${!!err} errorText=${err} autoFocus />`;
    if (p.again) return html`<form class="ig-stack" onSubmit=${submit}>
      ${field}
      <${Button} variant="primary" size="lg" type="submit" loading=${busy} fullWidth>${C.signIn.button}<//>
    </form>`;
    return html`<div class="ig-signin"><${Card} variant="primary"><form class="ig-stack" style=${{ padding: 'var(--spacing24)' }} onSubmit=${submit}>
      <div class="ig-brand"><img class="ig-brand-mark" src="/icongen/brand/logo-96.png" alt="" /><span class="heading-sm">${C.brand}</span></div>
      <div><h1 class="heading-md ig-h1">${C.signIn.title}</h1><p class="body-md-regular ig-muted">${C.signIn.body}</p></div>
      ${field}
      <${Button} variant="primary" size="lg" type="submit" loading=${busy} fullWidth>${C.signIn.button}<//>
    </form><//></div>`;
  }

  /* ---------- profile menu ---------- */
  function fullName(email) {
    return String(email || '').split('@')[0].split(/[._]/).filter(Boolean)
      .map(function (w) { return w[0].toUpperCase() + w.slice(1); }).join(' ') || 'Someone';
  }
  /* Avatar + chevron; opens a small menu with who you are and Sign out.
     Closes on outside click, Escape, or after choosing. */
  /* A steady, non-purple colour per person (same email → same colour). */
  var AVATAR_TONES = ['green', 'blue', 'orange', 'pink'];
  function avatarTone(email) {
    var n = 0, e = String(email || '');
    for (var i = 0; i < e.length; i++) n = (n * 31 + e.charCodeAt(i)) >>> 0;
    return AVATAR_TONES[n % AVATAR_TONES.length];
  }
  function ProfileMenu(p) {
    var _o = useState(false), open = _o[0], setOpen = _o[1];
    var box = useRef(null), btn = useRef(null);
    useEffect(function () {
      if (!open) return;
      function away(e) { if (box.current && !box.current.contains(e.target)) setOpen(false); }
      function esc(e) { if (e.key === 'Escape') { setOpen(false); if (btn.current) btn.current.focus(); } }
      document.addEventListener('mousedown', away);
      document.addEventListener('keydown', esc);
      return function () { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
    }, [open]);
    var name = fullName(p.email);
    return html`<div class="ig-profile" ref=${box}>
      <button ref=${btn} type="button" class="ig-profile-btn" aria-haspopup="menu" aria-expanded=${open}
        aria-label=${fill(C.nav.profile, { name: name })} onClick=${function () { setOpen(!open); }}>
        <${Avatar} className=${'ig-avatar is-' + avatarTone(p.email)} initials=${name[0]} size=${32} />
        <svg class="ig-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      ${open ? html`<div class="ig-menu" role="menu">
        <div class="ig-menu-who">
          <span class="body-md-medium">${name}</span>
          <span class="body-sm-regular ig-muted">${p.email}</span>
          ${p.isCurator ? html`<span class="body-sm-medium ig-menu-role">${C.nav.curator}</span>` : null}
        </div>
        <button type="button" role="menuitem" class="ig-menu-item body-md-regular" autofocus
          onClick=${function () { setOpen(false); p.onSignOut(); }}>${C.nav.signOut}</button>
      </div>` : null}
    </div>`;
  }

  /* ---------- top bar ---------- */
  function TopBar(p) {
    var r = p.route;
    function nav(key, label, extra, ariaLabel) {
      var on = r === key || (key === 'home' && r === 'create');
      return html`<${Button} key=${key} size="sm" variant=${on ? 'secondary' : 'ghost'} onClick=${function () { go(key); }}
        aria-current=${on ? 'page' : undefined} aria-label=${ariaLabel}>${label}${extra || ''}<//>`;
    }
    return html`<header class="ig-top"><div class="ig-wrap is-wide">
      <a class="ig-brand" href="#/" aria-label=${C.homeLabel} onClick=${function (e) { e.preventDefault(); p.onHome(); }}><img class="ig-brand-mark" src="/icongen/brand/logo-96.png" alt="" /><span class="heading-xs">${C.brand}</span></a>
      <form class="ig-search" role="search" onSubmit=${function (e) { e.preventDefault(); go('home'); }}>
        <${TextInput} wrapperClassName="ig-search-in" size="md" aria-label=${C.searchPlaceholder} placeholder=${C.searchPlaceholder}
          value=${p.q} onChange=${function (e) { p.setQ(e.target.value); if (r !== 'home') go('home'); }} />
      </form>
      <nav class="ig-nav" aria-label="Main">
        ${nav('home', C.nav.library)}
        ${nav('mywork', C.nav.mywork, p.dot ? html`<span class="ig-dot" aria-label="Updated"></span>` : null)}
        ${p.isCurator ? nav('review', C.nav.review,
          p.pending ? html`<${CounterBadge} className="ig-count" count=${p.pending} color="red" size="sm" />` : null,
          p.pending ? fill(C.nav.reviewWaiting, { n: p.pending }) : undefined) : null}
      </nav>
      <${ProfileMenu} email=${p.email} isCurator=${p.isCurator} onSignOut=${p.onSignOut} />
    </div></header>`;
  }

  /* ---------- library home ---------- */
  function Tile(p) {
    var it = p.item, on = p.selected, blocked = !on && p.full;
    return html`<div class=${'ig-tile' + (on ? ' is-on' : '') + (blocked ? ' is-blocked' : '')} onContextMenu=${menuHandler(p.onMenu, it)}>
      <button class="ig-tile-open" onClick=${function () { p.onOpen(it); }} aria-label=${fill(C.tile.open, { name: it.name })}>
        <${Img} src=${it.url} thumb=${it.thumb} alt=${it.name} /></button>
      <button class="ig-tick" aria-pressed=${on} aria-disabled=${blocked} title=${blocked ? fill(C.limit.full, { max: MAX_PARTS }) : null}
        aria-label=${fill(on ? C.tile.unselect : C.tile.select, { name: it.name })}
        onClick=${function (e) { if (e.detail) e.currentTarget.blur(); p.onToggle(it); }}>✓</button>
      <button class="ig-dl" aria-label=${fill(C.tile.download, { name: it.name })} onClick=${function (e) { if (e.detail) e.currentTarget.blur(); p.onDownload(it); }}>↓</button>
      <span class="ig-cap label-sm-regular">${it.name}</span></div>`;
  }

  /* Right-click on a thumbnail opens Icongen's own menu. Shift + right-click
     still gives the browser's menu. */
  function menuHandler(onMenu, it) {
    if (!onMenu) return null;
    return function (e) { if (e.shiftKey) return; e.preventDefault(); onMenu(e, it); };
  }
  function ContextMenu(p) {
    var m = p.menu, ref = useRef(null);
    var _pos = useState({ left: m.x, top: m.y }), pos = _pos[0], setPos = _pos[1];
    useEffect(function () {
      var el = ref.current; if (!el) return;
      // Keep it on screen.
      var r = el.getBoundingClientRect(), pad = 8;
      setPos({ left: Math.max(pad, Math.min(m.x, window.innerWidth - r.width - pad)),
        top: Math.max(pad, Math.min(m.y, window.innerHeight - r.height - pad)) });
      var first = el.querySelector('button:not(:disabled)'); if (first) first.focus();
      function away(e) { if (!el.contains(e.target)) p.onClose(); }
      function close() { p.onClose(); }
      document.addEventListener('mousedown', away, true);
      document.addEventListener('contextmenu', away, true);
      window.addEventListener('scroll', close, true);
      window.addEventListener('resize', close);
      window.addEventListener('blur', close);
      return function () {
        document.removeEventListener('mousedown', away, true);
        document.removeEventListener('contextmenu', away, true);
        window.removeEventListener('scroll', close, true);
        window.removeEventListener('resize', close);
        window.removeEventListener('blur', close);
      };
    }, []);
    function onKey(e) {
      var btns = Array.prototype.slice.call(ref.current.querySelectorAll('button:not(:disabled)'));
      var i = btns.indexOf(document.activeElement);
      if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); p.onClose(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); btns[(i + 1) % btns.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); btns[(i - 1 + btns.length) % btns.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); btns[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); btns[btns.length - 1].focus(); }
    }
    return html`<div ref=${ref} class="ig-menu" role="menu" aria-label=${m.label} style=${{ left: pos.left + 'px', top: pos.top + 'px' }}
      onKeyDown=${onKey} onContextMenu=${function (e) { e.preventDefault(); }}>
      ${m.items.map(function (it, i) {
        return html`<button key=${i} type="button" role="menuitem" class="ig-menu-item body-md-regular" disabled=${!!it.disabled}
          title=${it.disabled ? fill(C.limit.full, { max: MAX_PARTS }) : null}
          onClick=${function () { p.onClose(); it.run(); }}>${it.label}</button>`; })}</div>`;
  }

  function Home(p) {
    var items = p.items, cat = p.cat, sel = p.sel;
    var selItems = sel.map(function (id) { return items.find(function (x) { return x.id === id; }); }).filter(Boolean);
    // Once something has been ticked, an empty selection means "start fresh" → offer Make a new one.
    var _h = useState(false), had = _h[0], setHad = _h[1];
    useEffect(function () { if (sel.length) setHad(true); }, [sel.length]);
    useEffect(function () { setHad(sel.length > 0); }, [p.q]);
    var inCat = function (it) { return cat === 'All' || it.category === cat; };
    var r = useMemo(function () { return classify(p.q, items); }, [p.q, items]);
    var autoQ = useRef(null), autoSel = useRef(null);
    useEffect(function () {
      // A parts match ticks its parts once per search; the user's own ticks win after that.
      if (r && r.type === 'partial') {
        if (autoQ.current === p.q) return;
        var ids = r.parts.map(function (x) { return x.id; });
        // Replace our own earlier ticks, but never ticks the user made.
        if (!sel.length || sel.join() === autoSel.current) { autoQ.current = p.q; autoSel.current = ids.join(); p.setSel(ids); }
      } else if (autoSel.current && sel.join() === autoSel.current) {
        // The search moved on: take back the ticks we added, if untouched.
        autoQ.current = null; autoSel.current = null; p.setSel([]);
      }
    }, [r, p.q]);
    if (p.loading) {
      return html`<div class="ig-grid">${Array.from({ length: 18 }).map(function (_, i) {
        return html`<${Skeleton} key=${i} variant="rounded" width="100%" height=${150} />`; })}</div>`;
    }
    if (p.error) {
      return html`<div class="ig-empty"><b class="body-lg-medium">${C.home.offline}</b><${Button} variant="secondary" onClick=${p.onRetry}>${C.home.retry}<//></div>`;
    }
    var head = null, shown, more = [];
    function next(extra) {
      return html`<${NextCard} items=${selItems} cleared=${had} onGo=${function () { p.onGo(selItems); }}
        onClear=${function () { p.setSel([]); }} onMakeNew=${function () { p.onMakeNew(p.q); }} ...${extra || {}} />`;
    }
    if (!r) {
      shown = items.filter(inCat);
      head = html`${next()}<span class="body-md-regular ig-muted">${fill(cat === 'All' ? C.home.count : C.home.countIn, { n: shown.length, cat: cat })}</span>`;
    } else if (r.type === 'exact') {
      shown = r.items.filter(inCat);
      head = html`${sel.length ? next() : null}<div class="ig-between"><div><h2 class="heading-sm ig-h1">${fill(C.search.found, { n: r.items.length, s: r.items.length > 1 ? 's' : '' })}</h2>
        <p class="body-md-regular ig-muted">${shown.length ? C.search.foundNext : fill(C.search.foundNoneInCat, { cat: cat })}</p></div>
        <${Button} variant="secondary" onClick=${function () { p.onMakeNew(p.q); }}>${C.search.makeNew}<//></div>`;
      more = r.more.filter(inCat);
    } else if (r.type === 'partial') {
      shown = r.found.filter(inCat);
      var autoTicked = sel.join() === r.parts.map(function (x) { return x.id; }).join();
      head = html`<div class="ig-stack">${sel.length
          ? next(autoTicked ? { title: fill(C.search.partsTitle, { parts: listParts(r.parts) }), body: C.search.partsBody } : null)
          : next({ cleared: true, title: C.search.partsNoneTitle, body: fill(C.search.partsNoneBody, { parts: listParts(r.parts) }) })}
        <div class="ig-between"><h2 class="heading-xs ig-h1">${C.search.closeMatches}</h2><span class="body-sm-regular ig-muted">${C.search.tickOwn}</span></div></div>`;
    } else {
      shown = r.found.filter(inCat);
      head = html`<div class="ig-stack">${sel.length ? next() : null}<${Card} variant="primary"><div class="ig-offer" style=${{ padding: 'var(--spacing20)' }}>
          <div class="ig-thumb is-new" aria-hidden="true">+</div>
          <div class="ig-offer-text"><b class="heading-xs">${C.search.noneTitle}</b>
            <span class="body-md-regular ig-muted">${fill(r.found.length ? C.search.noneBodyMatches : C.search.noneBody, { words: r.missing.join(', ') })}</span></div>
          <${Button} variant="primary" onClick=${function () { p.onMakeNew(p.q); }}>${C.search.makeNew}<//></div><//>
        ${shown.length ? html`<h2 class="heading-xs ig-h1">${C.search.closeMatches}</h2>` : null}</div>`;
    }
    return html`<div class=${'ig-stack' + (sel.length ? ' ig-selecting' : '')}>
      ${!r ? html`<div><h1 class="heading-lg ig-h1">${C.home.title}</h1>
        <p class="body-md-regular ig-muted">${fill(C.home.sub, { n: items.length })}</p></div>` : null}
      <div class="ig-chips" role="tablist" aria-label="Categories">${['All'].concat(p.categories).map(function (c) {
        return html`<${Chip} key=${c} label=${c === 'All' ? C.home.all : c} selected=${cat === c} role="tab" aria-selected=${cat === c}
          onClick=${function () { p.setCat(c); }} />`; })}</div>
      ${head}
      ${shown.length ? html`<div class="ig-grid">${shown.map(function (it) {
        return html`<${Tile} key=${it.id} item=${it} selected=${sel.indexOf(it.id) >= 0} full=${sel.length >= MAX_PARTS} onOpen=${p.onOpen}
          onToggle=${p.onToggle} onDownload=${p.onDownload} onMenu=${p.onMenu} />`; })}</div>` : null}
      ${more.length ? html`<div class="ig-between"><h2 class="heading-xs ig-h1">${C.search.moreParts}</h2><span class="body-sm-regular ig-muted">${fill(C.search.morePartsBody, { max: MAX_PARTS })}</span></div>
        <div class="ig-grid">${more.map(function (it) {
        return html`<${Tile} key=${it.id} item=${it} selected=${sel.indexOf(it.id) >= 0} full=${sel.length >= MAX_PARTS} onOpen=${p.onOpen}
          onToggle=${p.onToggle} onDownload=${p.onDownload} onMenu=${p.onMenu} />`; })}</div>` : null}
    </div>`;
  }

  /* The card at the top of the library. It says what to do next:
     nothing ticked yet → how to start; something ticked → Make a variation /
     Combine these; everything unticked again → Make a new one. */
  function NextCard(p) {
    var n = p.items.length, X = C.next;
    var thumbs = html`<div class="ig-offer-parts">${Array.from({ length: MAX_PARTS }).map(function (_, i) {
      var it = p.items[i];
      return html`<${R.Fragment} key=${i}>${i ? html`<span class="heading-sm ig-muted" aria-hidden="true">+</span>` : null}
        ${it ? html`<div class="ig-thumb"><${Img} src=${it.url} thumb=${it.thumb} alt=${it.name} /></div>`
          : html`<div class="ig-thumb is-slot" aria-hidden="true"></div>`}<//>`; })}</div>`;
    var body;
    if (n) {
      body = html`${thumbs}
        <div class="ig-offer-text"><b class="heading-md">${p.title || fill(C.tray.selected, { n: n, max: MAX_PARTS })}</b>
          <span class="body-md-regular ig-muted">${p.body || (n >= MAX_PARTS ? X.full : fill(n > 1 ? X.some : X.one, { more: MAX_PARTS - n }))}</span></div>
        <div class="ig-row ig-offer-actions">
          <${Button} variant="ghost" onClick=${p.onClear}>${C.tray.clear}<//>
          <${Button} variant="primary" size="lg" onClick=${p.onGo}>${n > 1 ? C.tray.combine : C.tray.variation}<//></div>`;
    } else if (p.cleared) {
      body = html`<div class="ig-thumb is-new" aria-hidden="true">+</div>
        <div class="ig-offer-text"><b class="heading-md">${p.title || X.clearedTitle}</b>
          <span class="body-md-regular ig-muted">${p.body || fill(X.clearedBody, { max: MAX_PARTS })}</span></div>
        <div class="ig-row ig-offer-actions"><${Button} variant="primary" size="lg" onClick=${p.onMakeNew}>${C.search.makeNew}<//></div>`;
    } else {
      // Nothing ticked yet: the three ways to use Icongen, side by side.
      body = html`<ol class="ig-steps">${X.steps.map(function (st, i) {
        return html`<li key=${i} class="ig-step">
          <span class="ig-step-n label-md-semibold" aria-hidden="true">${i + 1}</span>
          <div class="ig-step-text"><b class="heading-md">${st.title}</b>
            <span class="body-md-regular ig-muted">${fill(st.body, { max: MAX_PARTS })}</span>
            ${i === 2 ? html`<div><${Button} size="sm" variant="secondary" onClick=${p.onMakeNew}>${C.search.makeNew}<//></div>` : null}</div></li>`; })}</ol>`;
    }
    return html`<${Card} variant="primary"><div class=${'ig-offer ig-next' + (n ? ' is-on' : '')} role="region" aria-label=${C.tray.region || 'Next step'} aria-live="polite">${body}</div><//>`;
  }

  /* Clicking a library visual: a big preview on the left; download and
     "use this visual for a prompt" on the right. */
  function VisualPreview(p) {
    var it = p.item, V = C.preview;
    var _t = useState(''), text = _t[0], setText = _t[1];
    useEffect(function () { setText(''); }, [it && it.id]);
    if (!it) return null;
    var on = p.selected;
    return html`<${Dialog} open=${true} onClose=${p.onClose} size="xl" className="ig-view" title=${it.name} description=${it.date || it.category}>
      <div class="ig-view-body">
        <div class="ig-preview ig-view-img"><${Img} src=${it.url} alt=${it.name} full /></div>
        <div class="ig-stack ig-view-side">
          <section class="ig-view-sec" aria-labelledby="ig-view-h-dl">
            <h3 class="heading-lg ig-h1" id="ig-view-h-dl">${V.download}</h3>
            <${DownloadOptions} idPrefix="ig-view-dl" url=${it.url} name=${it.name} after=${p.afterDownload} onError=${p.onError} /></section>
          <form class="ig-view-sec" aria-labelledby="ig-view-h-use"
            onSubmit=${function (e) { e.preventDefault(); p.onVariation(it, text.trim()); }}>
            <h3 class="heading-lg ig-h1" id="ig-view-h-use">${V.useTitle}</h3>
            <${Textarea} label=${V.promptLabel} helperText=${V.promptHelp} placeholder=${V.promptPlaceholder} value=${text}
              onChange=${function (e) { setText(e.target.value); }} rows=${3} />
            <${Button} type="submit" variant="primary" size="lg" fullWidth>${V.createVariation}<//></form>
          <div class="ig-row ig-view-more">
            ${p.onEdit ? html`<${Button} size="sm" variant="secondary" onClick=${function () { p.onEdit(it); }}>${V.edit}<//>` : null}
            ${p.onCombine ? html`<${Button} size="sm" variant="ghost" disabled=${!on && p.full} title=${!on && p.full ? fill(C.limit.full, { max: MAX_PARTS }) : null}
              onClick=${function () { p.onCombine(it, !on); }}>${on ? C.drawer.removeCombine : C.drawer.useInCombine}<//>` : null}
            <${Button} size="sm" variant="ghost" onClick=${function () { p.saved ? p.onUncollect(it) : p.onCollect(it); }}>${p.saved ? C.drawer.uncollect : C.drawer.collect}<//></div>
        </div></div><//>`;
  }

  /* ---------- library picker (Create: add / swap a part) ---------- */
  function Picker(p) {
    var _q = useState(''), q = _q[0], setQ = _q[1];
    var list = useMemo(function () {
      var ws = queryWords(q);
      return p.items.filter(function (it) { return !ws.length || ws.every(function (w) { return hits(it, w); }); }).slice(0, 120);
    }, [q, p.items]);
    return html`<${Dialog} open=${p.open} onClose=${p.onClose} size="lg" title=${p.title}>
      <${TextInput} placeholder=${C.create.pickerFilter} aria-label=${C.create.pickerFilter} value=${q} onChange=${function (e) { setQ(e.target.value); }} autoFocus />
      <div class="ig-pick-grid">${list.map(function (it) {
        var taken = (p.taken || []).indexOf(it.url) >= 0;
        return html`<button key=${it.id} class=${'ig-pick' + (taken ? ' is-taken' : '')} disabled=${taken}
          title=${taken ? C.create.pickerTaken : null} onClick=${function () { p.onChoose(it); }}>
          <${Img} src=${it.url} thumb=${it.thumb} alt="" /><span class="helper-sm-regular">${taken ? C.create.pickerTaken : it.name}</span></button>`; })}</div><//>`;
  }

  /* ---------- create (Combine / Generate / Refine) ---------- */
  function roleOf(ref, i, refs) {
    if (ref.upload) return C.create.uploadRole;
    if (ref.group === 'semantic') return C.create.roles.badge;
    // The subject is the first library part that isn't a badge.
    var first = (refs || []).findIndex(function (r) { return r.group !== 'semantic' && !r.upload; });
    return i === (first < 0 ? 0 : first) ? C.create.roles.subject : C.create.roles.extra;
  }
  /* ---------- Style 03 settings (v1's advanced panel) ---------- */
  function wsOpts(w) { return Object.assign({}, E.defaults(), w.opts || {}); }
  function Settings(p) {
    var w = p.ws, o = wsOpts(w), S = C.create.settings;
    function set(k, v) { var n = Object.assign({}, o); n[k] = v; p.setWs(Object.assign({}, w, { opts: n })); }
    var subjects = E.controlOptions('canonical_subject');
    // The main subject is the first part (in part order) that is a library subject.
    var firstSubj = w.refs.find(function (r) { return subjects.some(function (s) { return s.url && s.url === r.url; }); });
    var attached = firstSubj ? subjects.find(function (s) { return s.url === firstSubj.url; }) : null;
    var subjValue = attached ? attached.value : (o.canonical_subject === 'none' ? 'none' : 'auto');
    function setSubject(v) {
      // Swap only the current main subject; other parts stay.
      var keep = attached ? w.refs.filter(function (r) { return r.url !== attached.url; }) : w.refs.slice();
      var pick = subjects.find(function (s) { return s.value === v; });
      var n = Object.assign({}, o, { canonical_subject: pick && pick.url ? 'auto' : v });
      if (pick && pick.url) {
        var it = p.items.find(function (x) { return x.url === pick.url; }) ||
          { id: 'canon:' + pick.value, url: pick.url, name: pick.label, label: pick.label, group: 'core', category: '' };
        // Full: the new subject takes the last part's place rather than going over the limit.
        keep = uniqRefs([it].concat(keep)).slice(0, MAX_PARTS);
      }
      p.setWs(Object.assign({}, w, { refs: keep, opts: n }));
    }
    function dd(key, label, helper) {
      return html`<${Dropdown} label=${label} helperText=${helper} value=${o[key]}
        options=${E.controlOptions(key)} onChange=${function (v) { set(key, v); }} />`;
    }
    var changed = !!w.opts && Object.keys(E.defaults()).some(function (k) { return w.opts[k] !== E.defaults()[k]; });
    return html`<div class="ig-settings">
      ${dd('visual_angle', S.facing, fill(E.isBackView(w.text) ? S.rimHintBack : S.rimHint, { side: E.rimSide(o.visual_angle) }))}
      ${dd('badge_emphasis', S.badge)}
      ${dd('partial_section', S.framing)}
      ${dd('rim_intensity', S.rim)}
      ${dd('human_treatment', S.people)}
      <${Dropdown} label=${S.subject} helperText=${S.subjectHint} value=${subjValue}
        options=${subjects.map(function (s) { return { value: s.value, label: s.label }; })} onChange=${setSubject} />
      ${changed ? html`<div><${Button} size="xs" variant="ghost" onClick=${function () { p.setWs(Object.assign({}, w, { opts: null })); }}>${S.reset}<//></div>` : null}
    </div>`;
  }
  /* ---------- generation progress ----------
     OpenAI sends nothing until the image is done, so the bar is an estimate:
     steady up to ~85% over a usual run, then it slows and never quite fills.
     The step labels are real: they change when each step starts. */
  var USUAL_SECONDS = 37;
  function GenProgress(p) {
    var _t = useState(Date.now()), now = _t[0], setNow = _t[1];
    var top = useRef(0);
    useEffect(function () {
      var id = setInterval(function () { setNow(Date.now()); }, 250);
      return function () { clearInterval(id); };
    }, []);
    var t = Math.max(0, (now - (p.startedAt || now)) / 1000);
    var pct = p.stage === 'draw'
      ? (t < USUAL_SECONDS ? 8 + 77 * t / USUAL_SECONDS : 85 + 10 * (1 - Math.exp(-(t - USUAL_SECONDS) / 25)))
      : Math.min(8, 2 + t * 4);
    top.current = Math.max(top.current, pct);
    var step = C.create.steps[p.stage] || C.create.steps.draw;
    return html`<div class="ig-empty ig-gen">
      <b class="body-lg-medium">${C.create.working}</b>
      <div class="ig-gen-bar">
        <span id="ig-gen-step" class="body-md-medium ig-gen-step" role="status" aria-live="polite">${step}</span>
        <${Progress} variant="bar" size="md" value=${Math.round(top.current)} aria-labelledby="ig-gen-step" />
      </div>
      <span class="body-sm-regular">${C.create.workingBody}</span></div>`;
  }
  function Create(p) {
    var w = p.ws, cur = w.versions[w.cur];
    var _c = useState(''), change = _c[0], setChange = _c[1];
    var _pk = useState(null), picker = _pk[0], setPicker = _pk[1];
    var refine = w.mode === 'refine';
    var title = refine ? C.create.refineTitle : w.mode === 'combine' ? C.create.combineTitle : C.create.generateTitle;
    var sub = refine ? C.create.refineSub : w.mode === 'combine' ? C.create.combineSub : C.create.generateSub;
    function setRefs(refs) { p.setWs(Object.assign({}, w, { refs: refs })); }
    var fileRef = useRef(null), verRef = useRef(null);
    // Keep the newest version in view as the strip grows under the buttons.
    // Each edge fades only while versions are hidden past it.
    function edgeFade() {
      var el = verRef.current; if (!el) return;
      el.classList.toggle('is-fade-l', el.scrollLeft > 1);
      el.classList.toggle('is-fade-r', el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }
    useEffect(function () { var el = verRef.current; if (el) el.scrollLeft = el.scrollWidth; edgeFade(); }, [w.versions.length]);
    useEffect(function () { window.addEventListener('resize', edgeFade); return function () { window.removeEventListener('resize', edgeFade); }; }, []);
    var hasUpload = w.refs.some(function (r) { return r.upload; });
    var full = w.refs.length >= MAX_PARTS;
    // Warn once before spending: the description skips a picked part, or the
    // library adds nothing so it would be drawn from scratch. Pressing
    // Generate again with the same text goes ahead.
    var _wn = useState(null), warnFor = _wn[0], setWarnFor = _wn[1];
    var missing = unmentioned(w.refs, w.text, p.items);
    var plan = planRefs(w, p.items);
    var noLib = w.useLib && !plan.recreating && !!w.text.trim() && !plan.refs.some(function (r) { return !r.upload; });
    var issue = missing.length || noLib;
    var warnKey = w.text.trim() + '|' + w.refs.map(function (r) { return r.id; }).join();
    var warning = issue && warnFor === warnKey;
    function onGenerate() {
      if (issue && warnFor !== warnKey) { setWarnFor(warnKey); return; }
      setWarnFor(null);
      p.onGenerate();
    }
    function sendChange() {
      if (!cur || !change.trim() || w.status === 'working' || cur.saving) return;
      p.onChange(change.trim()); setChange('');
    }
    function onFile(e) {
      var f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!f) return;
      readUpload(f).then(function (it) {
        // An uploaded reference is recreated in S3 style by default; untick to add it as an element instead.
        p.setWs(function (cur) {
          if (cur.refs.length >= MAX_PARTS) return cur;
          var first = !cur.refs.some(function (r) { return r.upload; });
          return Object.assign({}, cur, { refs: cur.refs.concat([it]) }, first ? { recreate: true } : {});
        });
      }).catch(function (err) { p.onError(err); });
    }
    return html`<div class="ig-stack">
      <div class="ig-between"><div><h1 class="heading-lg ig-h1">${title}</h1><p class="body-md-regular ig-muted">${sub}</p></div>
        <${Button} variant="ghost" onClick=${function () { go(refine ? 'review' : 'home'); }}>${refine ? C.create.backReview : C.create.back}<//></div>
      <div class=${'ig-ws' + (refine ? ' is-solo' : '')}>
        ${refine ? null : html`<${Card} variant="primary"><div class="ig-panel" style=${{ padding: 'var(--spacing20)' }}>
          <div class="ig-between"><span class="label-md-semibold">${w.mode === 'combine' ? C.create.parts : C.create.references}</span>
            <div class="ig-row" style=${{ gap: 'var(--spacing8)' }}>
              <${Button} size="sm" variant="ghost" disabled=${full} title=${full ? fill(C.limit.full, { max: MAX_PARTS }) : null}
                onClick=${function () { fileRef.current && fileRef.current.click(); }}>${C.create.upload}<//>
              <${Button} size="sm" variant="secondary" disabled=${full} title=${full ? fill(C.limit.full, { max: MAX_PARTS }) : null}
                onClick=${function () { setPicker({ index: -1 }); }}>${C.create.add}<//></div>
            <input ref=${fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange=${onFile} /></div>
          ${w.refs.length >= MAX_PARTS ? html`<span class="helper-sm-regular ig-muted">${fill(C.limit.full, { max: MAX_PARTS })}</span>` : null}
          <div class="ig-stack" style=${{ gap: 'var(--spacing8)' }}>${w.refs.length ? w.refs.map(function (r, i) {
            return html`<div key=${r.id + i} class="ig-ref"><div class="ig-thumb"><${Img} src=${r.url} thumb=${r.thumb} alt="" /></div>
              <div class="ig-ref-name"><b class="label-md-medium">${r.name}</b><span class="helper-sm-regular ig-muted">${roleOf(r, i, w.refs)}${r.category ? ' · ' + r.category : ''}</span></div>
              ${r.upload ? null : html`<${Button} size="xs" variant="ghost" onClick=${function () { setPicker({ index: i }); }}>${C.create.swap}<//>`}
              <${Button} size="xs" variant="ghost" aria-label=${fill(C.create.remove, { name: r.name })}
                onClick=${function () { setRefs(w.refs.filter(function (_, j) { return j !== i; })); }}>✕<//></div>`; })
            : html`<p class="body-sm-regular ig-muted">${w.useLib ? C.create.noRefsAuto : C.create.noRefsOff}</p>`}</div>
          ${hasUpload ? html`<div class="ig-stack" style=${{ gap: 'var(--spacing4)' }}>
            <label class="ig-check body-sm-medium"><input type="checkbox" checked=${!!w.recreate}
              onChange=${function (e) { p.setWs(Object.assign({}, w, { recreate: e.target.checked })); }} /> ${C.create.recreate}</label>
            <span class="helper-sm-regular ig-muted">${C.create.recreateHint}</span></div>` : null}
          ${cur
            // After a result, the same box asks what to change in it.
            ? html`<form class="ig-stack" style=${{ gap: 'var(--spacing12)' }} onSubmit=${function (e) { e.preventDefault(); sendChange(); }}>
                <${Textarea} label=${C.create.result} placeholder=${C.create.changePlaceholder} value=${change}
                  onChange=${function (e) { setChange(e.target.value); }} disabled=${w.status === 'working'}
                  onKeyDown=${function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChange(); } }} />
                <${Button} type="submit" variant="primary" size="lg" fullWidth loading=${w.status === 'working'}
                  disabled=${!change.trim() || !!cur.saving}>${C.create.change}<//></form>`
            : html`<${Textarea} label=${C.create.describe} helperText=${C.create.describeHelp} value=${w.text}
                onChange=${function (e) { p.setWs(Object.assign({}, w, { text: e.target.value })); }} />`}
          <details class="ig-details"><summary class="label-md-medium">${C.create.more}</summary>
            <div class="ig-stack" style=${{ gap: 'var(--spacing10)' }}>
              <${Settings} ws=${w} setWs=${p.setWs} items=${p.items} />
              <label class="ig-check body-sm-regular"><input type="checkbox" checked=${!w.useLib}
                onChange=${function (e) { p.setWs(Object.assign({}, w, { useLib: !e.target.checked })); }} /> ${C.create.noLibrary}</label>
              <span class="helper-sm-regular ig-muted">${C.create.fixed}</span></div></details>
          ${warning ? (missing.length
            ? html`<${Alert} variant="warning" title=${fill(C.create.mismatchTitle, { names: listNames(missing) })}>${C.create.mismatchBody}<//>`
            : html`<${Alert} variant="warning" title=${C.create.noLibTitle}>${C.create.noLibBody}<//>`) : null}
          <${Button} variant=${cur ? 'secondary' : 'primary'} size="lg" fullWidth loading=${!cur && w.status === 'working'}
            disabled=${!!cur && w.status === 'working'} onClick=${onGenerate}>
            ${w.versions.length ? C.create.again : C.create.generate}<//>
        </div><//>`}
        <div class="ig-stack">
          <${Card} variant="primary"><div class="ig-stage">${
            w.status === 'working' ? html`<${GenProgress} key=${w.startedAt} stage=${w.stage} startedAt=${w.startedAt} />`
            : cur ? html`<${Img} src=${cur.url} alt=${cur.prompt} full />`
            : html`<div class="ig-empty"><b class="body-lg-medium">${C.create.emptyTitle}</b><span class="body-sm-regular">${C.create.emptyBody}</span></div>`}</div><//>
          ${cur ? html`<div class="ig-stack" style=${{ gap: 'var(--spacing12)' }}>
            <div class="ig-result-bar">
              <div class="ig-ver-label"><span class="label-sm-semibold ig-muted">${C.create.versions}</span></div>
              <div class="ig-versions" ref=${verRef} onScroll=${edgeFade}>${w.versions.map(function (v, i) {
                return html`<button key=${v.id} class=${'ig-ver' + (i === w.cur ? ' is-on' : '')} aria-label=${'v' + (i + 1)} title=${v.change || ''}
                  onClick=${function () { p.setWs(Object.assign({}, w, { cur: i })); }}><${Img} src=${v.url} thumb=${E.thumbUrl(v.url)} alt="" /></button>`; })}</div>
              <div class="ig-row ig-result-actions">${refine
                ? html`<${Button} variant="primary" disabled=${!!cur.saving} onClick=${function () { p.onApproveVersion(cur); }}>${C.create.approveVersion}<//>`
                : html`<${R.Fragment}><${Button} variant="secondary" disabled=${!!cur.saving} onClick=${function () { p.onCollectVersion(cur); }}>${C.create.collect}<//>
                    <${Button} variant="primary" disabled=${!!cur.saving} onClick=${function () { p.onDownloadVersion(cur); }}>${C.create.download}<//><//>`}</div></div>
            ${cur.saving ? html`<span class="body-sm-regular ig-muted" role="status">${C.create.saving}</span>`
              : w.used && !refine ? html`<span class="body-sm-regular ig-muted">${C.create.saved}</span>` : null}
            ${refine ? html`<${R.Fragment}><p class="body-md-medium" style=${{ margin: 0 }}>${C.create.result}</p>
              <form class="ig-change" onSubmit=${function (e) { e.preventDefault(); sendChange(); }}>
                <${TextInput} aria-label=${C.create.changePlaceholder} placeholder=${C.create.changePlaceholder} value=${change}
                  onChange=${function (e) { setChange(e.target.value); }} disabled=${w.status === 'working'} />
                <${Button} type="submit" variant="secondary" disabled=${w.status === 'working' || !change.trim() || !!cur.saving}>${C.create.change}<//></form><//>` : null}
          </div>` : null}
        </div>
      </div>
      <${Picker} open=${!!picker} items=${p.items}
        taken=${w.refs.filter(function (_, j) { return !picker || j !== picker.index; }).map(function (r) { return r.url; })} title=${picker && picker.index >= 0 ? C.create.pickerSwap : C.create.pickerAdd}
        onClose=${function () { setPicker(null); }}
        onChoose=${function (it) {
          var refs = w.refs.slice();
          if (picker.index >= 0) refs[picker.index] = it; else if (refs.length < MAX_PARTS) refs.push(it);
          setRefs(uniqRefs(refs)); setPicker(null); }} />
    </div>`;
  }

  /* ---------- My work ---------- */
  /* ---------- download size (v1's 1x / 2x picker) ---------- */
  var FORMAT_KEY = 'icongen_download_format';
  /* Format + size picker. Used by the download dialog and the visual preview. */
  function DownloadOptions(p) {
    var D = C.downloadSize;
    var _b = useState(0), busy = _b[0], setBusy = _b[1];
    var _f = useState(function () { try { return localStorage.getItem(FORMAT_KEY) === 'png' ? 'png' : 'webp'; } catch (e) { return 'webp'; } });
    var fmt = _f[0], setFmtState = _f[1];
    function setFmt(v) { if (!v) return; setFmtState(v); try { localStorage.setItem(FORMAT_KEY, v); } catch (e) {} }
    var fmtInfo = D.formats.find(function (f) { return f.value === fmt; }) || D.formats[0];
    var fid = p.idPrefix || 'ig-dl';
    function pick(px) {
      setBusy(px);
      API.download(p.url, p.name, px, fmt).then(function () { if (p.after) p.after(); if (p.onDone) p.onDone(); })
        .catch(p.onError).then(function () { setBusy(0); });
    }
    return html`<div class="ig-stack" style=${{ gap: 'var(--spacing12)' }}>
        <span class="label-sm-semibold ig-muted" id=${fid + '-format'}>${D.format}</span>
        <${ToggleGroup} type="single" stretch value=${fmt} onValueChange=${setFmt} aria-labelledby=${fid + '-format'}>
          ${D.formats.map(function (f) { return html`<${ToggleGroupItem} key=${f.value} value=${f.value} disabled=${!!busy}>${f.label}<//>`; })}<//>
        <span class="label-sm-semibold ig-muted">${D.size}</span>
        <div class="ig-dl-sizes">${D.sizes.map(function (s) {
          return html`<button key=${s.px} type="button" class="ig-dl-size" disabled=${!!busy} aria-busy=${busy === s.px}
            onClick=${function () { pick(s.px); }}><b class="label-lg-semibold">${s.tag}</b><span class="body-sm-regular ig-muted">${s.note}</span>
            <span class="helper-sm-regular ig-muted">${D.approx[fmt][s.px]}</span></button>`; })}</div>
        <span class="body-sm-regular ig-muted">${fmtInfo.hint}</span></div>`;
  }
  function DownloadDialog(p) {
    var d = p.data;
    return html`<${Dialog} open=${!!d} onClose=${p.onClose} size="sm" title=${C.downloadSize.title}>
      ${d ? html`<${DownloadOptions} url=${d.url} name=${d.name} after=${d.after} onDone=${p.onClose} onError=${p.onError} />` : null}<//>`;
  }
  /* "21 Dec 2026, 3:42 pm" */
  function when(ts) {
    var n = Number(ts);
    if (!n) return '';
    var d = new Date(n < 1e12 ? n * 1000 : n);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ', '
      + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  }
  function WorkCard(p) {
    return html`<div class="ig-card" onContextMenu=${menuHandler(p.onMenu, null)}>
      <div class="ig-card-img">${p.onOpen
        ? html`<button class="ig-card-open" aria-label=${fill(C.tile.open, { name: p.name })} onClick=${p.onOpen}><${Img} src=${p.url} thumb=${E.thumbUrl(p.url)} alt=${p.name} /></button>`
        : html`<${Img} src=${p.url} thumb=${E.thumbUrl(p.url)} alt=${p.name} />`}
        ${p.onDownload ? html`<button class="ig-dl" aria-label=${fill(C.tile.download, { name: p.name })}
          onClick=${function (e) { if (e.detail) e.currentTarget.blur(); p.onDownload(); }}>↓</button>` : null}
        ${p.tag ? html`<span class="ig-card-tag"><${Badge} variant="outline" color=${p.tagColor || 'grey'} size="sm">${p.tag}<//></span>` : null}</div>
      <div class="ig-card-meta"><span class="ig-card-name label-md-medium" title=${p.name}>${p.name}</span>
        <${Badge} color=${p.statusColor} size="sm">${p.status}<//></div>
      ${p.date ? html`<span class="helper-sm-regular ig-muted">${p.date}</span>` : null}
      ${p.actions ? html`<div class="ig-row">${p.actions}</div>` : null}</div>`;
  }
  function MyWork(p) {
    var me = p.email, byId = p.byId;
    var mine = p.history.filter(function (r) { return r.email === me; }).sort(function (a, b) { return b.ts - a.ts; });
    var _n = useState(48), shown = _n[0], setShown = _n[1];
    function improvedFor(row) { return p.improvedOf[row.id] || null; }
    var nudge = mine.map(function (r) { return { row: r, imp: improvedFor(r) }; }).filter(function (x) { return x.imp && !x.row.approved; })[0];
    function statusOf(row) {
      if (row.approved) return { label: C.mywork.status.library, color: 'green' };
      if (improvedFor(row)) return { label: C.mywork.status.improved, color: 'green' };
      return { label: C.mywork.status.draft, color: 'grey' };
    }
    var col = p.collection.map(function (c) {
      if (String(c.id).indexOf('lib:') === 0) {
        var it = p.libById[c.id];
        return it ? { id: c.id, url: it.url, name: it.name, tag: C.mywork.label.library, status: C.mywork.status.library, color: 'green', item: it } : null;
      }
      var row = byId[c.id];
      if (!row) return null;
      var imp = improvedFor(row);
      var st = row.approved ? { label: C.mywork.status.library, color: 'green' }
        : imp ? { label: C.mywork.status.improved, color: 'green' } : { label: C.mywork.status.kept, color: 'grey' };
      return { id: c.id, url: row.imageUrl, name: E.displayName(row) && E.keywordName(E.displayName(row)) || 'Visual',
        tag: imp ? C.mywork.label.improved : row.approved && row.email !== me ? C.mywork.label.library : '',
        status: st.label, color: st.color, row: row, imp: imp };
    }).filter(Boolean);
    return html`<div class="ig-stack">
      <div><h1 class="heading-lg ig-h1">${C.mywork.title}</h1><p class="body-md-regular ig-muted">${C.mywork.sub}</p></div>
      ${nudge ? html`<${Card} variant="primary"><div class="ig-offer" style=${{ padding: 'var(--spacing20)' }}>
          <div class="ig-thumb"><${Img} src=${nudge.imp.imageUrl} thumb=${E.thumbUrl(nudge.imp.imageUrl)} alt="" /></div>
          <div class="ig-offer-text"><b class="heading-xs">${fill(C.mywork.improvedTitle, { name: E.keywordName(nudge.row.prompt) || 'your visual' })}</b>
            <span class="body-md-regular ig-muted">${C.mywork.improvedBody}</span></div>
          <${Button} variant="secondary" onClick=${function () { p.onOpenRow(nudge.imp); }}>${C.mywork.seeIt}<//></div><//>` : null}
      <section class="ig-stack" style=${{ gap: 'var(--spacing12)' }}><h2 class="heading-sm ig-h1">${C.mywork.generations}</h2>
        ${mine.length ? html`<div class="ig-cards">${mine.slice(0, shown).map(function (r) {
          var st = statusOf(r);
          return html`<${WorkCard} key=${r.id} url=${r.imageUrl} name=${E.keywordName(r.prompt) || 'Visual'} tag=''
            tagColor="purple" status=${st.label} statusColor=${st.color} date=${when(r.ts)}
            onOpen=${function () { p.onViewRow(r); }} onDownload=${function () { p.onDownloadRow(r); }}
            onMenu=${function (e) { p.onMenuRow(e, r); }} />`; })}</div>`
          : html`<p class="body-md-regular ig-muted">${C.mywork.noGenerations}</p>`}
        ${mine.length > shown ? html`<div><${Button} variant="secondary" onClick=${function () { setShown(shown + 48); }}>
          ${fill(C.mywork.showMore, { n: mine.length - shown })}<//></div>` : null}</section>
      <section class="ig-stack" style=${{ gap: 'var(--spacing12)' }}><h2 class="heading-sm ig-h1">${C.mywork.collection}</h2>
        ${col.length ? html`<div class="ig-cards">${col.map(function (x) {
          return html`<${WorkCard} key=${x.id} url=${x.url} name=${x.name} tag=${x.tag} tagColor=${x.imp ? 'purple' : 'grey'}
            status=${x.status} statusColor=${x.color} date=${x.row ? when(x.row.ts) : ''}
            onOpen=${function () { x.item ? p.onViewItem(x.item) : p.onViewRow(x.row); }}
            onMenu=${function (e) { x.item ? p.onMenuItem(e, x.item) : p.onMenuRow(e, x.row); }}
            onDownload=${function () { x.item ? p.onDownloadItem(x.item) : p.onDownloadRow(x.row); }}
            actions=${html`<${R.Fragment}>
              ${x.imp ? html`<${Button} size="xs" variant="primary" onClick=${function () { p.onSwap(x.id, x.imp); }}>${C.mywork.swap}<//>` : null}
              <${Button} size="xs" variant="ghost" aria-label=${C.mywork.remove} onClick=${function () { p.onUncollect(x.id); }}>✕<//><//>`} />`; })}</div>`
          : html`<p class="body-md-regular ig-muted">${C.mywork.noCollection}</p>`}</section>
    </div>`;
  }

  /* ---------- Review (curator) ---------- */
  function ApproveDialog(p) {
    var d = p.data;
    var _n = useState(''), name = _n[0], setName = _n[1];
    var _c = useState('Objects'), cat = _c[0], setCat = _c[1];
    var _w = useState(''), words = _w[0], setWords = _w[1];
    var _b = useState(false), busy = _b[0], setBusy = _b[1];
    useEffect(function () { if (d) { setName(d.name || ''); setCat(d.category || 'Objects'); setWords(d.words || ''); setBusy(false); } }, [d]);
    return html`<${Dialog} open=${!!d} onClose=${p.onClose} size="md" title=${d ? d.title : ''}
      footer=${html`<div class="ig-row" style=${{ justifyContent: 'flex-end' }}>
        <${Button} variant="ghost" onClick=${p.onClose}>${C.review.cancel}<//>
        <${Button} variant="primary" loading=${busy} disabled=${!name.trim()}
          onClick=${function () { setBusy(true); p.onSave(name.trim(), cat, words.trim()).finally(function () { setBusy(false); }); }}>${d ? d.button : ''}<//></div>`}>
      ${d ? html`<div class="ig-stack" style=${{ gap: 'var(--spacing16)' }}>
        <${TextInput} label=${C.review.name} value=${name} onChange=${function (e) { setName(e.target.value); }} />
        <div class="ig-stack" style=${{ gap: 'var(--spacing8)' }}><span class="label-md-medium">${C.review.category}</span>
          <div class="ig-chips">${p.categories.map(function (c) {
            return html`<${Chip} key=${c} label=${c} selected=${cat === c} onClick=${function () { setCat(c); }} />`; })}</div></div>
        <${TextInput} label=${C.review.words} helperText=${C.review.wordsHelp} value=${words} onChange=${function (e) { setWords(e.target.value); }} />
      </div>` : null}<//>`;
  }

  function Review(p) {
    var _t = useState('pending'), tab = _t[0], setTab = _t[1];
    var _d = useState(null), del = _d[0], setDel = _d[1];
    if (!p.isCurator) return html`<div class="ig-empty"><b class="body-lg-medium">${C.review.notCurator}</b></div>`;
    var lists = p.lists;
    var counts = { pending: lists.pending.length, approved: lists.approved.length, rejected: lists.rejected.length };
    var tabs = ['pending', 'approved', 'rejected', 'library'].map(function (k) {
      return { value: k, label: C.review.tabs[k] + (k === 'library' ? '' : ' (' + counts[k] + ')') }; });
    var list = lists[tab] || [];
    function similar(row) {
      var picks = E.autoPicks(row.prompt || '');
      var s = picks.filter(function (x) { return x.group === 'approved' || x.group === 'reference'; })[0];
      return s && (!s.item || s.item.id !== row.id) ? s.label : '';
    }
    return html`<div class="ig-stack">
      <div><h1 class="heading-lg ig-h1">${C.review.title}</h1><p class="body-md-regular ig-muted">${C.review.sub}</p></div>
      <${Tabs} items=${tabs} value=${tab} onChange=${setTab} variant="underline" />
      ${tab === 'library' ? html`<div class="ig-cards">${p.items.map(function (it) {
          return html`<${WorkCard} key=${it.id} url=${it.url} name=${it.name} tag=${it.category}
            status=${it.kind === 'approved' ? C.review.fromMaker : C.review.libraryAsset} statusColor=${it.kind === 'approved' ? 'purple' : 'grey'}
            actions=${html`<${Button} size="xs" variant="secondary" onClick=${function () { p.onEditItem(it); }}>${C.review.edit}<//>`} />`; })}</div>`
      : list.length ? html`<div class="ig-queue">${list.map(function (row) {
          var st = p.state[row.id] || {}, sim = tab === 'pending' ? similar(row) : '';
          return html`<${Card} key=${row.id} variant="primary"><div class="ig-qi" style=${{ padding: 'var(--spacing16)' }}>
            <div class="ig-card-img"><${Img} src=${row.imageUrl} thumb=${E.thumbUrl(row.imageUrl)} alt="" /></div>
            <div class="ig-qi-info">
              <div class="ig-between"><b class="body-lg-medium">${E.displayName(row) || row.prompt}</b>
                <${Badge} color=${tab === 'approved' ? 'green' : tab === 'rejected' ? 'red' : 'orange'} size="sm">${C.review.tabs[tab]}<//></div>
              <span class="body-sm-regular ig-muted">${person(row.email)} · ${ago(row.ts)}${st.usedHow ? ' · ' + C.review.how[st.usedHow] : ''}</span>
              ${sim ? html`<div class="ig-row"><${Badge} color="orange" variant="outline" size="sm">${C.review.similar}<//>
                <span class="body-sm-regular ig-muted">${fill(C.review.similarBody, { name: sim })}</span></div>` : null}
              <div class="ig-row">
                ${tab !== 'approved' ? html`<${R.Fragment}><${Button} size="sm" variant="primary" onClick=${function () { p.onApprove(row); }}>${C.review.approve}<//>
                  <${Button} size="sm" variant="secondary" onClick=${function () { p.onRefine(row); }}>${C.review.refine}<//><//>` : null}
                ${tab === 'pending' ? html`<${Button} size="sm" variant="secondary" onClick=${function () { p.onReject(row, true); }}>${C.review.reject}<//>` : null}
                ${tab === 'rejected' ? html`<${Button} size="sm" variant="ghost" onClick=${function () { p.onReject(row, false); }}>${C.review.unreject}<//>` : null}
                ${tab === 'approved' ? html`<${Button} size="sm" variant="secondary" onClick=${function () { p.onUnapprove(row); }}>${C.review.unapprove}<//>` : null}
                <${Button} size="sm" variant="destructive-low" onClick=${function () { setDel(row); }}>${C.review.delete}<//></div>
            </div></div><//>`; })}</div>`
      : html`<div class="ig-empty"><b class="body-lg-medium">${tab === 'pending' ? C.review.allCaught : C.review.nothing}</b>
          ${tab === 'pending' ? html`<span class="body-sm-regular">${C.review.allCaughtBody}</span>` : null}</div>`}
      <${Dialog} open=${!!del} onClose=${function () { setDel(null); }} size="sm" title=${C.review.deleteTitle} description=${C.review.deleteBody}
        footer=${html`<div class="ig-row" style=${{ justifyContent: 'flex-end' }}>
          <${Button} variant="ghost" onClick=${function () { setDel(null); }}>${C.review.cancel}<//>
          <${Button} variant="destructive-high" onClick=${function () { var r = del; setDel(null); p.onDelete(r); }}>${C.review.delete}<//></div>`}><div></div><//>
    </div>`;
  }

  /* ---------- app ---------- */
  var EMPTY_WS = { mode: 'generate', refs: [], text: '', useLib: true, opts: null, status: 'idle', versions: [], cur: 0, used: false, reviewRow: null };

  function App() {
    var _s = useState(undefined), sess = _s[0], setSess = _s[1];
    var _ex = useState(false), expired = _ex[0], setExpired = _ex[1];
    var _r = useState(route()), r = _r[0], setR = _r[1];
    var _q = useState(''), q = _q[0], setQ = _q[1];
    var _cat = useState('All'), cat = _cat[0], setCat = _cat[1];
    var _sel = useState([]), sel = _sel[0], setSel = _sel[1];
    var _det = useState(null), detail = _det[0], setDetail = _det[1];
    var _hk = useState(0), homeKey = _hk[0], setHomeKey = _hk[1];
    var _data = useState({ loading: true, error: false, items: [], categories: [], history: [], collection: [], state: {} }), data = _data[0], setData = _data[1];
    var _ws = useState(EMPTY_WS), ws = _ws[0], setWs = _ws[1];
    var _ap = useState(null), approveData = _ap[0], setApproveData = _ap[1];
    var _dl = useState(null), dl = _dl[0], setDl = _dl[1];
    var _toasts = useState([]), toasts = _toasts[0], setToasts = _toasts[1];
    var _seen = useState(function () { try { return +localStorage.getItem('icongen.seenImproved') || 0; } catch (e) { return 0; } }), seen = _seen[0], setSeen = _seen[1];
    var isCurator = !!(sess && sess.permission === 'Admin');

    var toast = useCallback(function (title, variant) {
      var id = Date.now() + Math.random();
      setToasts(function (t) { return t.concat([{ id: id, title: title, variant: variant }]); });
      setTimeout(function () { setToasts(function (t) { return t.filter(function (x) { return x.id !== id; }); }); }, 3600);
    }, []);
    function fail(e) {
      if (e && e.expired) return; // the sign-in box explains it
      console.warn(e);
      toast(e && e.status === 403 ? C.errors.noAccess : fill(C.errors.generic, { error: e && e.message || e }), 'error');
    }

    useEffect(function () { API.session().then(setSess); }, []);
    // A run-out sign-in opens the sign-in box over the current screen, so work in progress stays put.
    useEffect(function () {
      API.setOnExpired(function () { setExpired(true); });
      function check() { if (API.expired()) setExpired(true); }
      window.addEventListener('focus', check);
      document.addEventListener('visibilitychange', check);
      return function () { window.removeEventListener('focus', check); document.removeEventListener('visibilitychange', check); };
    }, []);
    useEffect(function () { function on() { setR(route()); } window.addEventListener('hashchange', on); return function () { window.removeEventListener('hashchange', on); }; }, []);

    var load = useCallback(function () {
      setData(function (d) { return Object.assign({}, d, { loading: true, error: false }); });
      var admin = sess && sess.permission === 'Admin';
      Promise.all([E.load(), API.manifest(), API.libraryFile(), API.libraryEdits().catch(function () { return {}; }),
        API.iconHistory(), API.collections().catch(function () { return []; }),
        admin ? API.reviewState().catch(function () { return {}; }) : Promise.resolve({})])
        .then(function (res) {
          var manifest = res[1], libFile = res[2], edits = res[3], history = res[4], collection = res[5], state = res[6];
          var approvedRows = history.filter(function (x) { return x.approved; });
          E.setApproved(approvedRows.map(function (x) { return Object.assign({ src: x.imageUrl }, x); }));
          setData({ loading: false, error: false, items: buildLibrary(manifest, libFile, edits, approvedRows),
            categories: (libFile && libFile.categories) || [], history: history, collection: collection, state: state, edits: edits });
        })
        .catch(function (e) { console.warn(e); setData(function (d) { return Object.assign({}, d, { loading: false, error: e.status === 403 ? 'access' : true }); }); });
    }, [sess]);
    useEffect(function () { if (sess) load(); }, [sess]);

    /* derived */
    var byId = useMemo(function () { var m = {}; data.history.forEach(function (x) { m[x.id] = x; }); return m; }, [data.history]);
    var libById = useMemo(function () { var m = {}; data.items.forEach(function (x) { m[x.id] = x; }); return m; }, [data.items]);
    // For each root generation, the approved version someone else made from it.
    // For each earlier version, the newest approved version made from it.
    // betterOf: any author, so the earlier version leaves the Pending queue.
    // improvedOf: someone else improved the maker's visual, so they get the nudge.
    var chains = useMemo(function () {
      var better = {}, improved = {};
      data.history.forEach(function (x) {
        if (!x.approved || !x.variantOf) return;
        ancestorsOf(x, byId).forEach(function (old) {
          if (!better[old.id] || better[old.id].ts < x.ts) better[old.id] = x;
          if (old.email !== x.email && (!improved[old.id] || improved[old.id].ts < x.ts)) improved[old.id] = x;
        });
      });
      return { better: better, improved: improved };
    }, [data.history, byId]);
    var betterOf = chains.better, improvedOf = chains.improved;
    var lists = useMemo(function () {
      var st = data.state || {};
      var rows = data.history.slice().sort(function (a, b) { return b.ts - a.ts; });
      return {
        pending: rows.filter(function (x) { var s = st[x.id] || {}; return s.usedAt && !x.approved && !s.rejectedAt && !betterOf[x.id]; }),
        approved: rows.filter(function (x) { return x.approved; }),
        rejected: rows.filter(function (x) { return (st[x.id] || {}).rejectedAt && !x.approved; }),
      };
    }, [data.history, data.state, betterOf]);
    var savedIds = useMemo(function () { var s = {}; data.collection.forEach(function (c) { s[c.id] = 1; }); return s; }, [data.collection]);
    var mine = sess ? data.history.filter(function (x) { return x.email === sess.email; }) : [];
    var latestImproved = 0;
    mine.forEach(function (x) { var imp = improvedOf[x.id]; if (imp && imp.ts > latestImproved) latestImproved = imp.ts; });
    var dot = latestImproved > seen;
    useEffect(function () {
      if (r === 'mywork' && dot) { setSeen(latestImproved); try { localStorage.setItem('icongen.seenImproved', String(latestImproved)); } catch (e) { /* ok */ } }
    }, [r, dot, latestImproved]);

    /* actions */
    function toggleSel(it) {
      if (sel.indexOf(it.id) < 0 && sel.length >= MAX_PARTS) { toast(fill(C.limit.full, { max: MAX_PARTS })); return; }
      setSel(function (s) { return s.indexOf(it.id) >= 0 ? s.filter(function (x) { return x !== it.id; }) : s.concat([it.id]).slice(0, MAX_PARTS); });
    }
    function markUsed(id, how) {
      if (!id || String(id).indexOf('lib:') === 0) return;
      var row = byId[id];
      if (row && row.approved) return;
      API.markUsed(id, how).then(function () {
        setData(function (d) { var st = Object.assign({}, d.state); st[id] = Object.assign({ usedAt: Date.now(), usedHow: how }, st[id]); return Object.assign({}, d, { state: st }); });
      }).catch(function (e) { console.warn('mark used', e); });
    }
    function askDownload(url, name, after) { setDl({ url: url, name: name, after: after }); }
    function downloadItem(it) { askDownload(it.url, it.name, it.kind !== 'library' ? function () { markUsed(it.id, 'download'); } : null); }
    function downloadRow(row) { askDownload(row.imageUrl, E.keywordName(row.prompt) || 'icongen', function () { markUsed(row.id, 'download'); }); }
    function setSaved(id, saved, title) {
      return API.setSaved(id, saved, title).then(function () {
        setData(function (d) {
          var col = d.collection.filter(function (c) { return c.id !== id; });
          if (saved) col = [{ id: id, cachedTitle: title, cachedTs: Date.now() }].concat(col);
          return Object.assign({}, d, { collection: col });
        });
      });
    }
    function collect(id, title) {
      return setSaved(id, true, title).then(function () { markUsed(id, 'collection'); toast(fill(C.mywork.added, { name: title })); }).catch(fail);
    }
    function startCreate(mode, refs, text, extra) {
      setWs(Object.assign({}, EMPTY_WS, { mode: mode, refs: uniqRefs(refs).slice(0, MAX_PARTS), text: text }, extra || {}));
      setDetail(null); setSel([]); go('create');
    }
    /* My own visual as a previewable item: same preview as the library, plus Edit; no Combine. */
    function workItem(row) {
      return { id: row.id, url: row.imageUrl, name: E.keywordName(row.prompt) || 'Visual', category: '', date: when(row.ts),
        group: 'approved', kind: 'work', row: row };
    }
    // Opens it as the current version, so the change box edits this exact image.
    function editRow(row) { startCreate('generate', [], row.prompt, { versions: [{ id: row.id, url: row.imageUrl, prompt: row.prompt }], cur: 0 }); }
    /* Copy counts as using it (like Download), so a generation goes to Review. Library visuals don't. */
    function copyImage(url, id) {
      API.copyImage(url, 1000).then(function () { markUsed(id, 'copy'); toast(C.menu.copied, 'success'); })
        .catch(function (e) { if (e && e.expired) return; console.warn('copy', e); toast(C.menu.copyFail, 'error'); });
    }
    function toggleSaved(id, name) {
      if (savedIds[id]) setSaved(id, false).then(function () { toast(fill(C.drawer.removedCollection, { name: name })); }).catch(fail);
      else collect(id, name);
    }
    /* ---------- right-click menu ---------- */
    var _m = useState(null), menu = _m[0], setMenu = _m[1];
    function openMenu(e, items, name) {
      var x = e.clientX, y = e.clientY;
      if (!x && !y) { var r = e.currentTarget.getBoundingClientRect(); x = r.left + 16; y = r.top + 16; } // keyboard: menu key / Shift+F10
      setMenu({ x: x, y: y, items: items, label: fill(C.menu.label, { name: name }) });
    }
    function libMenu(it, inWork) {
      var on = sel.indexOf(it.id) >= 0, M = C.menu;
      return [
        { label: M.open, run: function () { setDetail(it); } },
        inWork ? null : { label: on ? M.unselect : M.select, disabled: !on && sel.length >= MAX_PARTS, run: function () { toggleSel(it); } },
        { label: M.variation, run: function () { startCreate('generate', [it], it.name); } },
        { label: M.download, run: function () { downloadItem(it); } },
        { label: M.copy, run: function () { copyImage(it.url, it.id); } },
        { label: savedIds[it.id] ? M.uncollect : M.collect, run: function () { toggleSaved(it.id, it.name); } },
      ].filter(Boolean);
    }
    function workMenu(row) {
      var it = workItem(row), M = C.menu;
      return [
        { label: M.open, run: function () { setDetail(it); } },
        { label: M.edit, run: function () { editRow(row); } },
        { label: M.usePrompt, run: function () { startCreate('generate', [it], it.name); } },
        { label: M.download, run: function () { downloadRow(row); } },
        { label: M.copy, run: function () { copyImage(row.imageUrl, row.id); } },
        { label: savedIds[row.id] ? M.uncollect : M.collect, run: function () { toggleSaved(row.id, it.name); } },
      ];
    }
    function addHistoryRow(row) { setData(function (d) { return Object.assign({}, d, { history: [row].concat(d.history) }); }); }

    /* A new version is shown as soon as OpenAI returns it, marked as saving.
       Download, collection, approve and Change wait for the saved copy. */
    function showUnsaved(b64, prompt, change, extra) {
      var tmp = 'saving-' + Date.now();
      setWs(function (cur) {
        var v = cur.versions.concat([{ id: tmp, url: 'data:image/png;base64,' + b64, prompt: prompt, change: change, saving: true }]);
        return Object.assign({}, cur, { status: 'idle', versions: v, cur: v.length - 1 }, extra ? extra(cur) : {});
      });
      return tmp;
    }
    async function saveVersion(tmp, b64, meta, variantOf) {
      try {
        var saved = await API.saveIcon(b64, meta);
        var row = { id: saved.history_id, email: sess.email, prompt: meta.prompt, kind: 'icon', imageUrl: saved.url, approved: false, ts: Date.now(), variantOf: variantOf };
        addHistoryRow(row);
        setWs(function (cur) { return Object.assign({}, cur, { versions: cur.versions.map(function (v) {
          return v.id === tmp ? Object.assign({}, v, { id: row.id, url: row.imageUrl, saving: false }) : v; }) }); });
      } catch (e) {
        // Not saved, so don't leave it looking like a keepable version.
        setWs(function (cur) { var v = cur.versions.filter(function (x) { return x.id !== tmp; });
          return Object.assign({}, cur, { versions: v, cur: Math.max(0, Math.min(cur.cur, v.length - 1)) }); });
        throw e;
      }
    }
    function setStage(s) { setWs(function (cur) { return Object.assign({}, cur, { stage: s }); }); }
    async function runGenerate() {
      var w = ws;
      setWs(Object.assign({}, w, { status: 'working', stage: 'parts', startedAt: Date.now() }));
      try {
        var plan = planRefs(w, data.items), refs = plan.refs, recreating = plan.recreating;
        // Show what was used, so it can be swapped or removed next time.
        if (plan.added.length && w.refs.length) setWs(function (cur) { return Object.assign({}, cur, { refs: refs }); });
        var lib = refs.filter(function (x) { return !x.upload; });
        E.setRefs(lib.map(function (x) { return { url: x.url, label: x.label || x.name, group: x.group }; }));
        E.setOutside(refs.length > lib.length, recreating);
        E.setOptions(wsOpts(w));
        var text = plan.text.trim() || lib.map(function (x) { return x.name.toLowerCase(); }).join(' with ');
        var full = E.buildPrompt(text);
        var b64 = await API.generateImage(full, refs.map(function (x) { return { image: x.url, text: x.upload ? E.outsideNote() : E.refNote(x.group, x.label || x.name) }; }), setStage);
        // Show it now; saving carries on behind it.
        var tmp = showUnsaved(b64, text, '', function (cur) { return { text: cur.text || text }; });
        await saveVersion(tmp, b64, { prompt: text, fullPrompt: full }, '');
      } catch (e) {
        setWs(function (cur) { return Object.assign({}, cur, { status: 'idle' }); });
        fail(e);
      }
    }
    async function runChange(change) {
      var w = ws, base = w.versions[w.cur];
      setWs(Object.assign({}, w, { status: 'working', stage: 'read', startedAt: Date.now() }));
      try {
        E.setOutside(false, false);
        E.setOptions(wsOpts(w));
        var basePrompt = String(base.prompt || '').split(/\s+—\s+/)[0];
        var full = E.buildIterationPrompt({ prompt: basePrompt }, change);
        var b64 = await API.generateImage(full, [{ image: base.url, text: '' }], setStage);
        var prompt = basePrompt + ' — ' + change;
        var tmp = showUnsaved(b64, prompt, change);
        await saveVersion(tmp, b64, { prompt: prompt, fullPrompt: full, variantOf: base.id }, base.id);
      } catch (e) {
        setWs(function (cur) { return Object.assign({}, cur, { status: 'idle' }); });
        fail(e);
      }
    }

    /* curator */
    function openApprove(row, opts) {
      var ed = (data.edits || {})['h:' + row.id] || {};
      setApproveData({ kind: 'approve', row: row, title: C.review.approveTitle, button: C.review.addToLibrary,
        name: ed.name || E.keywordName((opts && opts.namePrompt) || row.prompt) || '', category: ed.category || 'Objects', words: ed.words || '',
        improvedFrom: opts && opts.improvedFrom });
    }
    function saveApprove(name, category, words) {
      var d = approveData, row = d.row;
      if (d.kind === 'edit') {
        return API.saveLibraryEdit(d.item.key, name, category, words).then(function () {
          setApproveData(null); toast(fill(C.review.savedEdit, { name: name }), 'success'); load(); }).catch(fail);
      }
      return API.approve(row.id, true, name)
        .then(function () { return API.saveLibraryEdit('h:' + row.id, name, category, words); })
        .then(function () {
          setApproveData(null);
          if (d.improvedFrom) { toast(fill(C.review.improved, { who: person(d.improvedFrom.email) }), 'success'); go('review'); }
          else toast(fill(C.review.approved, { name: name }), 'success');
          load();
        }).catch(fail);
    }

    if (sess === undefined) return html`<div class="ig-empty" style=${{ marginTop: '20vh' }}><div class="ig-spin"></div></div>`;
    if (!sess) return html`<${SignIn} onDone=${setSess} />`;

    var selItems = sel.map(function (id) { return libById[id]; }).filter(Boolean);
    var main;
    if (data.error === 'access') main = html`<div class="ig-empty"><b class="body-lg-medium">${C.errors.noAccess}</b></div>`;
    else if (r === 'create') main = html`<${Create} ws=${ws} setWs=${setWs} items=${data.items} onError=${fail} onGenerate=${runGenerate} onChange=${runChange}
      onDownloadVersion=${function (v) { askDownload(v.url, E.keywordName(v.prompt) || 'icongen', function () { markUsed(v.id, 'download'); setWs(function (cur) { return Object.assign({}, cur, { used: true }); }); }); }}
      onCollectVersion=${function (v) { collect(v.id, E.keywordName(v.prompt) || 'Visual'); setWs(Object.assign({}, ws, { used: true })); }}
      onApproveVersion=${function (v) {
        var orig = ws.reviewRow, row = byId[v.id] || { id: v.id, prompt: v.prompt };
        openApprove(row, { namePrompt: orig && orig.prompt, improvedFrom: v.id !== (orig && orig.id) ? orig : null }); }} />`;
    else if (r === 'mywork') main = html`<${MyWork} email=${sess.email} history=${data.history} byId=${byId} libById=${libById} collection=${data.collection}
      improvedOf=${improvedOf} onDownloadRow=${downloadRow} onDownloadItem=${downloadItem}
      onViewItem=${function (it) { setDetail(it); }} onViewRow=${function (row) { setDetail(workItem(row)); }}
      onMenuItem=${function (e, it) { openMenu(e, libMenu(it, true), it.name); }}
      onMenuRow=${function (e, row) { openMenu(e, workMenu(row), workItem(row).name); }}
      onOpenRow=${function (row) { var it = libById[row.id]; if (it) setDetail(it); }}
      onUncollect=${function (id) { setSaved(id, false).catch(fail); }}
      onSwap=${function (oldId, imp) {
        setSaved(oldId, false).then(function () { return setSaved(imp.id, true, E.keywordName(imp.title || imp.prompt)); })
          .then(function () { toast(C.mywork.swapped, 'success'); }).catch(fail); }} />`;
    else if (r === 'review') main = html`<${Review} isCurator=${isCurator} lists=${lists} state=${data.state || {}} items=${data.items}
      onApprove=${function (row) { openApprove(row); }}
      onRefine=${function (row) {
        startCreate('refine', [], row.prompt, { reviewRow: row, versions: [{ id: row.id, url: row.imageUrl, prompt: row.prompt,
          change: fill(C.create.designerVersion, { name: E.keywordName(row.prompt) }) }], cur: 0 }); }}
      onReject=${function (row, yes) {
        API.reject(row.id, yes).then(function () {
          setData(function (d) { var st = Object.assign({}, d.state); st[row.id] = Object.assign({}, st[row.id], { rejectedAt: yes ? Date.now() : null }); return Object.assign({}, d, { state: st }); });
          if (yes) toast(C.review.rejected); }).catch(fail); }}
      onUnapprove=${function (row) { API.approve(row.id, false).then(load).catch(fail); }}
      onDelete=${function (row) { API.remove(row.id).then(function () { toast(C.review.deleted); load(); }).catch(fail); }}
      onEditItem=${function (it) { setApproveData({ kind: 'edit', item: it, title: C.review.editTitle, button: C.review.save,
        name: it.name, category: it.category, words: ((data.edits || {})[it.key] || {}).words || '' }); }} />`;
    else main = html`<${Home} key=${homeKey} q=${q} items=${data.items} categories=${data.categories} cat=${cat} setCat=${setCat}
      sel=${sel} setSel=${setSel} loading=${data.loading} error=${data.error} onRetry=${load}
      onOpen=${setDetail} onToggle=${toggleSel} onDownload=${downloadItem}
      onMenu=${function (e, it) { openMenu(e, libMenu(it, false), it.name); }}
      onMakeNew=${function (text) { startCreate('generate', [], text); }}
      onGo=${function (its) {
        if (its.length > 1) startCreate('combine', its, q.trim() || its.map(function (x) { return x.name.toLowerCase(); }).join(' with '));
        else startCreate('generate', its, its[0].name); }} />`;

    return html`<${R.Fragment}>
      <${TopBar} route=${r} q=${q} setQ=${setQ}
        onHome=${function () { setQ(''); setCat('All'); setSel([]); setDetail(null); setHomeKey(function (k) { return k + 1; }); go('home'); }} email=${sess.email} isCurator=${isCurator} dot=${dot}
        pending=${isCurator ? lists.pending.length : 0}
        onSignOut=${function () { API.logout(); setSess(null); }} />
      <main class="ig-main"><div class=${'ig-wrap' + (r === 'home' || r === 'mywork' ? ' is-wide' : '')}>${main}</div></main>
      <${VisualPreview} item=${detail} selected=${detail && sel.indexOf(detail.id) >= 0} full=${sel.length >= MAX_PARTS} saved=${detail && !!savedIds[detail.id]}
        onClose=${function () { setDetail(null); }} onError=${fail}
        onEdit=${detail && detail.kind === 'work' ? function (it) { editRow(it.row); } : null}
        onCombine=${detail && detail.kind === 'work' ? null : function (it, add) {
          // Adding closes the preview so the bottom bar (and Combine these) is in view.
          if (add) {
            if (sel.length >= MAX_PARTS) { toast(fill(C.limit.full, { max: MAX_PARTS })); return; }
            var left = MAX_PARTS - sel.length - 1;
            setSel(function (s) { return s.indexOf(it.id) >= 0 ? s : s.concat([it.id]).slice(0, MAX_PARTS); });
            setDetail(null);
            toast(left > 0 ? fill(C.drawer.addedCombine, { more: left }) : C.drawer.addedCombineFull);
          } else {
            setSel(function (s) { return s.filter(function (x) { return x !== it.id; }); });
            toast(C.drawer.removedCombine);
          }
        }}
        onUncollect=${function (it) { setSaved(it.id, false).then(function () { toast(fill(C.drawer.removedCollection, { name: it.name })); }).catch(fail); }}
        afterDownload=${detail && detail.kind !== 'library' ? function () { markUsed(detail.id, 'download'); } : null}
        onCollect=${function (it) { collect(it.id, it.name); }}
        onVariation=${function (it, text) { startCreate('generate', [it], text ? it.name + ' ' + text : it.name); }} />
      <${Dialog} open=${expired} onClose=${function () { setExpired(false); }} size="sm" title=${C.signIn.againTitle} description=${C.signIn.againBody}>
        <${SignIn} again=${true} onDone=${function (ns) { if (ns) { setSess(ns); setExpired(false); } }} />
      <//>
      <${DownloadDialog} data=${dl} onClose=${function () { setDl(null); }} onError=${fail} />
      ${menu ? html`<${ContextMenu} key=${menu.x + ',' + menu.y} menu=${menu} onClose=${function () { setMenu(null); }} />` : null}
      <${ApproveDialog} data=${approveData} categories=${data.categories} onClose=${function () { setApproveData(null); }} onSave=${saveApprove} />
      <${Toasts} items=${toasts} onDismiss=${function (id) { setToasts(function (t) { return t.filter(function (x) { return x.id !== id; }); }); }} />
    <//>`;
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
