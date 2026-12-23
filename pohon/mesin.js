// Tampilan slide materi, diambil dari Portaljapanese
window.MESIN=(function(){
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  function txGrup(items) {
    var out = [], cur = null;
    items.forEach(function (it) {
      var m = it.kind === 'p' ? String(it.t).match(/^(Tabel|Judul tabel|Langkah|Banding|Warnai)\s*:\s*(.+)$/i) : null;
      if (!m) { cur = null; out.push(it); return; }
      var w = m[1].toLowerCase(), jd = w === 'judul tabel', g = jd ? 'tabel' : w;
      if (!cur || cur.g !== g || jd) { cur = { kind: 'grup', g: g, head: null, rows: [] }; out.push(cur); }
      var sel = m[2].split('|').map(function (x) { return x.trim(); });
      if (jd) cur.head = sel; else cur.rows.push(sel);
    });
    return out;
  }
  // ---- Perapi otomatis slide materi N6 & N5 ----
  // Isi di sheet tetap baris biasa; saat ditampilkan pola yang berulang diubah jadi tabel/kotak,
  // kalimat panjang dipisah per baris, dan slide yang kepenuhan dipecah (judul · 2, · 3).
  function txRapiAktif(id) { return /^N[56]-T/.test(String(id || '')); }
  function txLebar(s) { var w = 0; s = String(s || ''); for (var i = 0; i < s.length; i++) w += s.charCodeAt(i) > 0x2E7F ? 1 : .53; return w; }
  function txPisah(t) {   // "kiri = kanan", "kiri: kanan", "kiri → kanan"
    if (/^(Rumus|PENTING|Hati-hati|Awas|Catatan|Tips?|Contoh|Bukti|Ingat|Ringkas|Jawaban|Bandingkan|Perhatikan|Lihat|Tanyakan|Urutan|Bayangkan|Jadi|Langkah|Tabel|Judul tabel|Banding|Warnai|✗|\d+[.)])/i.test(t)) return null;
    var c = [[' = ', t.indexOf(' = ')], [': ', t.indexOf(': ')], [' → ', t.indexOf(' → ')]].filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return a[1] - b[1]; })[0];
    if (!c) return null;
    var k = t.slice(0, c[1]).trim(), v = t.slice(c[1] + c[0].length).trim();
    if (!v || /[.。]\s+(?!Contoh)[A-Z]/.test(v) || txLebar(k) > 17 || /[.?。]\s/.test(k)) return null;
    if (c[0] === ' → ' && /,\s*\S+\s→\s/.test(v)) return null;   // "K → G, S → Z"
    return [k, /[.。]\s/.test(v) ? v : v.replace(/\.$/, '')];
  }
  function txUrai(items) {
    var a = [];
    items.forEach(function (it) {
      if (it.kind !== 'p') { a.push(it); return; }
      var t = it.t, m, bag = t.split(/\s+·\s+/);
      if (/^(Tabel|Judul tabel|Langkah|Banding|Warnai)\s*:/i.test(t)) { a.push(it); return; }
      if ((m = t.match(/^✗\s*([^✓]+?)\s*→\s*✓\s*([^✗✓]+)$/))) {
        var v = m[2], n = '', j = v.search(/[.。]\s+(?=[A-Z"])/);
        if (j > 0) { n = v.slice(j + 1).trim(); v = v.slice(0, j); }
        else if ((j = v.match(/^(.*?)\s*\(([^()]*)\)[.]?$/)) && j[1]) { v = j[1]; n = j[2]; }
        a.push({ kind: 'xv', x: m[1], v: v.replace(/[.]$/, ''), n: n }); return;
      }
      if (bag.length < 2 || !bag.every(function (b) { return /^\((\+|−|-)L?\)/.test(b) || txPisah(b); })) bag = [t];
      bag.forEach(function (b) {
        if ((m = b.match(/^(\((?:\+|−|-)L?\))\s*(.*)$/))) {
          var e = m[2].match(/^(.*?)\s+=\s+(.*)$/);
          a.push({ kind: 'brs', j: 'form', r: e ? [m[1], e[1], e[2]] : [m[1], m[2]], t: b }); return;
        }
        var p = txPisah(b);
        if (p) { a.push({ kind: 'brs', j: 'sama', r: p, t: b }); return; }
        a.push({ kind: 'p', t: b });
      });
    });
    return a;
  }
  function txKalimat(t) {   // kalimat panjang -> satu kalimat satu baris
    if (txLebar(t) < 44 || /^(Rumus|PENTING|Hati-hati|Awas|Catatan|Tips?)\b/i.test(t) || /^\s*✗/.test(t)) return [t];
    var o = [], s = t, m, re = /[^\d\s][.。?!)]\s+(?=[A-Z"(])/g, last = 0;
    while ((m = re.exec(s))) {
      if (m[0][1] === ')' || /(dll|dsb|mis)\.\s+$/.test(s.slice(0, re.lastIndex))) continue;
      o.push(s.slice(last, re.lastIndex).trim()); last = re.lastIndex;
    }
    o.push(s.slice(last).trim());
    return o.filter(Boolean);
  }
  function txRapi(items) {
    var a = txUrai(items), o = [], i = 0;
    while (i < a.length) {
      var it = a[i], j = i;
      if (it.kind === 'brs') {
        while (j < a.length && a[j].kind === 'brs' && a[j].j === it.j) j++;
        var rs = a.slice(i, j);
        if (rs.length > 1) {
          o.push({ kind: 'grup', g: 'tabel', head: null, rows: rs.map(function (x) { return x.r; }),
            polos: it.j === 'sama' && rs.some(function (x) { return txLebar(x.r[1]) > 15; }) });
        } else txKalimat(it.t).forEach(function (k) { o.push({ kind: 'p', t: k }); });
        i = j; continue;
      }
      if (it.kind === 'ex') {
        while (j < a.length && a[j].kind === 'ex') j++;
        var ex = a.slice(i, j);
        var kata = ex.length > 2 && ex.every(function (x) { return /[぀-ヿ一-鿿]/.test(x.jp) && !/[。？！?!…]/.test(x.jp) && /^[a-z]/i.test(x.r) && x.a && txLebar(x.jp) < 26; });
        if (kata) o.push({ kind: 'grup', g: 'tabel', head: ['Bahasa Jepang', 'Romaji', 'Arti'], rows: ex.map(function (x) { return [x.jp, x.r, x.a]; }) });
        else {
          // dua contoh yang sama-sama diberi keterangan "(…)" -> dua kotak bersebelahan
          var bd = ex.length === 2 && ex.map(function (x) {
            var q = String(x.a || '').match(/^(.*?)\s*\(([^()]{2,60})\)$/);
            if (!q || !q[1] || /^✗/.test(q[2]) || txLebar(x.jp) > 17) return null;
            return txLebar(q[2]) < 12 ? [q[2], x.jp, x.r, q[1]] : ['', x.jp, x.r, q[1], q[2]];
          });
          if (bd && bd[0] && bd[1] && !bd[0][0] === !bd[1][0]) o.push({ kind: 'grup', g: 'banding', head: null, rows: bd }); else o = o.concat(ex);
        }
        i = j; continue;
      }
      if (it.kind === 'p') { txKalimat(it.t).forEach(function (k) { o.push({ kind: 'p', t: k }); }); i++; continue; }
      o.push(it); i++;
    }
    return txGrup(o);
  }
  function txBeratBaris(r, kata) {
    var w = 0, b = 1, L = r.map(txLebar);
    L.forEach(function (x) { w += x + 1.3; });
    if (kata) w += 7;
    if (w > 35) { b = Math.ceil(w / 35); L.forEach(function (x) { b = Math.max(b, Math.ceil(x / Math.max(5, 36 * x / w * .96))); }); }
    return 3.5 * b + 2.7;
  }
  function txBerat(u, padat) {   // perkiraan tinggi, satuan 1% lebar slide
    if (u.kind === 'p') return 3.8 * Math.ceil(txLebar(u.t) / 39) + 1.2 + (/^(Rumus|PENTING|Hati-hati|Awas|Catatan|Tips?|✗)/i.test(u.t) ? 2.1 : 0);
    if (u.kind === 'xv') return 10.6 + (u.n ? 3.4 * Math.ceil(txLebar(u.n) / 40) : 0);
    if (u.kind === 'ex') return padat ? 4.4 * Math.ceil(txLebar(u.jp) / 28) + 3.2 * Math.ceil((txLebar(u.r) + txLebar(u.a) + 2) / 39) + 3.2 : 4.4 * Math.ceil(txLebar(u.jp) / 28) + 3 * Math.ceil(txLebar(u.r) / 39) + 3.2 * Math.ceil(txLebar(u.a) / 38) + 4.4;
    if (u.kind === 'img') return 41;
    if (u.kind === 'audio' || u.kind === 'q') return 11;
    if (u.g === 'tabel') return u.rows.reduce(function (s, r) { return s + txBeratBaris(r, u.head); }, u.head ? 5.4 : 1.9);
    if (u.g === 'banding') return u.rows.reduce(function (x, r) { return Math.max(x, (r[0] ? 3.6 : 0) + 4.6 * Math.ceil(txLebar(r[1]) / 12) + 3.2 * Math.ceil(txLebar(r[2]) / 17) + 3.3 * Math.ceil(txLebar(r[3]) / 16) + (r[4] ? 3.2 * Math.ceil(txLebar(r[4]) / 17) : 0) + 10); }, 0);
    if (u.g === 'langkah') return u.rows.length * 9.6;
    if (u.g === 'warnai') return u.rows.length * 24;
    if (u.kind === 'dua') return 45;
    return 38;
  }
  function txPecah(s) {
    var us = txRapi(s.items || []), padat = us.filter(function (u) { return u.kind === 'ex'; }).length > 2;
    var muat = 40.4 - 4.4 * (Math.ceil(txLebar(s.title) / 26) - 1), hal = [], cur = [], b = 0;
    function tutup() {
      var bawa = [];
      if (cur.length > 1 && cur[cur.length - 1].kind === 'p' && /:$/.test(cur[cur.length - 1].t)) bawa = [cur.pop()];
      if (cur.length) hal.push(cur);
      cur = bawa; b = bawa.reduce(function (x, u) { return x + txBerat(u, padat); }, 0);
    }
    us.forEach(function (u) {
      var w = txBerat(u, padat);
      if (b + w <= muat) { cur.push(u); b += w; return; }
      if (u.kind === 'grup' && u.g === 'tabel' && w > muat) {   // tabel panjang: dibagi rata, bukan disisakan satu-dua baris
        var sisa = u.rows.slice(), kep = u.head ? 5.4 : 1.9, tb = w - kep, jatah;
        if (cur.length && !(cur.length === 1 && b < 11)) tutup();
        while (sisa.length) {
          var k = Math.max(1, Math.ceil((tb + b) / (muat - kep))), h = kep, n = 0;
          jatah = (tb + b) / k + 1.5;
          while (n < sisa.length && b + h + txBeratBaris(sisa[n], u.head) <= muat && (k === 1 || !n || b + h - kep + txBeratBaris(sisa[n], u.head) <= jatah)) { h += txBeratBaris(sisa[n], u.head); n++; }
          if (!n) { if (cur.length && b > 0) { tutup(); if (!cur.length) continue; } n = 1; }
          var ptg = { kind: 'grup', g: 'tabel', head: u.head, polos: u.polos, rows: sisa.splice(0, n) };
          ptg.rows.forEach(function (r) { tb -= txBeratBaris(r, u.head); });
          cur.push(ptg); b += txBerat(ptg, padat);
          if (sisa.length) { hal.push(cur); cur = []; b = 0; }
        }
        return;
      }
      if (cur.length) tutup();
      cur.push(u); b += w;
    });
    if (cur.length) hal.push(cur);
    // halaman terakhir jangan cuma satu baris: pindahkan satu bagian dari halaman sebelumnya
    if (hal.length > 1) {
      var z = hal[hal.length - 1], y = hal[hal.length - 2], pj = y[y.length - 1];
      var bz = z.reduce(function (x, u) { return x + txBerat(u, padat); }, 0);
      if (bz < 16.5 && y.length > 1 && bz + txBerat(pj, padat) <= muat - 4 && !(y.length === 2 && y[0].kind === 'p' && /:$/.test(y[0].t))) z.unshift(y.pop());
    }
    if (!hal.length) return [];   // slide yang isinya cuma judul bagian: dilewati
    return hal.map(function (g, i) {
      return { type: 'teks', title: s.title ? s.title + (i ? ' · ' + (i + 1) : '') : '', n: i ? 0 : s.n, steps: 0, bullets: [], rows: [], items: g, grup: g, padat: padat, _src: s,
        imgs: g.filter(function (u) { return u.kind === 'img'; }).map(function (u) { return u.n; }), auds: g.filter(function (u) { return u.kind === 'audio'; }).length };
    });
  }
  // huruf: akhir
  // padat: awal
  // Semua bagian satu materi disusun sekaligus: bagian pendek berbagi slide, dan pemisahan dipilih
  // supaya tiap slide terisi merata (sebisa mungkin tidak memotong bagian atau tabel di tengah).
  function txSusun(srcs) {
    var A = [], IDEAL = 41, MAKS = 49.6;
    srcs.forEach(function (S) {
      var it0 = S.items || [];
      if (it0.length > 1 && it0[0].kind === 'img' && it0[1].kind === 'ex') {   // gambar lalu kata: bersebelahan, satu slide sendiri
        var isi = [];
        it0.slice(1).forEach(function (x) { if (x.kind === 'p') txKalimat(x.t).forEach(function (k) { isi.push({ kind: 'p', t: k }); }); else isi.push(x); });
        A.push({ s: S, u: { kind: 'dua', n: it0[0].n, items: isi }, awal: true }); return;
      }
      var us = txRapi(it0);
      us.forEach(function (u, k) {
        if (u.kind === 'grup' && u.g === 'tabel') u.rows.forEach(function (r, ri) { A.push({ s: S, u: u, r: r, ri: ri, awal: !k && !ri }); });
        else A.push({ s: S, u: u, awal: !k });
      });
    });
    var N = A.length, best = [0], dari = [0];
    if (!N) return [];
    function rakit(a, b) {
      var g = [], src = [], tb = null;
      for (var i = a; i < b; i++) {
        var x = A[i];
        if (src[src.length - 1] !== x.s) { if (i > a && x.s.title) g.push({ kind: 'sub', t: x.s.title }); src.push(x.s); tb = null; }
        if (x.r) {
          if (!tb || tb.asal !== x.u) { tb = { kind: 'grup', g: 'tabel', head: x.u.head, polos: x.u.polos, rows: [], asal: x.u }; g.push(tb); }
          tb.rows.push(x.r);
        } else { tb = null; g.push(x.u); }
      }
      var padat = g.filter(function (u) { return u.kind === 'ex'; }).length > 2;
      return { g: g, padat: padat, src: src, b: g.reduce(function (w, u) { return w + (u.kind === 'sub' ? 5.6 * Math.ceil(txLebar(u.t) / 34) : u.kind === 'img' && g.length > 1 ? 36 : txBerat(u, padat) * (u.g === 'banding' ? 1.15 : 1)); }, 0) + 4.4 * (Math.ceil(txLebar(A[a].s.title) / 26) - 1) };
    }
    function potong(j) {   // ongkos memisah slide tepat sebelum unsur ke-j
      if (j >= N || A[j].awal) return 0;
      var c = 260, q = A[j - 1];
      if (A[j].r && q.r && q.u === A[j].u) c += 160 + (A[j].ri < 2 || q.u.rows.length - A[j].ri < 2 ? 260 : 0);
      if (q.u.kind === 'p' && (/:$/.test(q.u.t) || q.awal)) c += 500;
      return c;
    }
    for (var j = 1; j <= N; j++) {
      best[j] = Infinity;
      for (var i = j - 1; i >= 0; i--) {
        var r = rakit(i, j);
        if (j - i > 1 && r.b > MAKS) break;
        var d = IDEAL - r.b, c = best[i] + 90 + potong(j) + (d > 0 ? d * d : 5 * d * d);
        if (c < best[j]) { best[j] = c; dari[j] = i; }
      }
    }
    var out = [], ke = N, pernah = [];
    while (ke > 0) { out.unshift([dari[ke], ke]); ke = dari[ke]; }
    return out.map(function (x) {
      var r = rakit(x[0], x[1]), S = r.src[0], k = pernah.indexOf(S) >= 0;
      pernah = pernah.concat(r.src);
      return { type: 'teks', title: S.title ? S.title + (k ? ' (lanjutan)' : '') : '', n: k ? 0 : S.n, steps: 0, bullets: [], rows: [], items: r.g, grup: r.g, padat: r.padat, _src: S, _srcs: r.src, _b: r.b,
        imgs: r.g.filter(function (u) { return u.kind === 'img' || u.kind === 'dua'; }).map(function (u) { return u.n; }), auds: r.g.filter(function (u) { return u.kind === 'audio'; }).length };
    });
  }
  // ukuran isi mengikuti ruang: isi sedikit membesar, isi penuh mengecil sedikit
  function txPas(st) {
    var sl = st && st.querySelector('.sl.tx-rapi'), z = sl && sl.querySelector('.tx-z');
    if (!z) return;
    var lo = .8, hi = 1.4;
    sl.style.overflow = 'hidden';
    function muat(v) { z.style.zoom = v; return sl.scrollHeight <= sl.clientHeight && sl.scrollWidth <= sl.clientWidth && z.scrollWidth <= z.clientWidth + 1; }
    if (muat(hi)) lo = hi;
    for (var i = 0; i < 6 && lo < hi; i++) { var t = (lo + hi) / 2; if (muat(t)) lo = t; else hi = t; }
    sl.style.overflow = '';
    while (!muat(lo) && lo > .7) lo -= .02;   // dicek lagi dengan gulir aktif
  }
  function txGrupHtml(it, SAY) {
    if (it.g === 'tabel') {
      var n = it.rows.concat(it.head ? [it.head] : []).reduce(function (a, r) { return Math.max(a, r.length); }, 0);
      // kolom 1 日本語 + kolom 2 romaji = daftar kata -> beri tombol suara
      var kata = it.rows.every(function (r) { return /[぀-ヿ]/.test(r[0]) && /^[a-z]/i.test(r[1] || '') && !/[぀-ヿ]/.test(r[1]); });
      function pad(r) { r = r.slice(); while (r.length < n) r.push(''); return r; }
      return '<table class="tx-tb' + (kata ? ' tx-tbk' : '') + (n > 4 ? ' tx-tb5' : '') + '">' + (it.head ? '<thead><tr>' + pad(it.head).map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '' + '</tr></thead>' : '') +
        '<tbody>' + it.rows.map(function (r) { return '<tr>' + pad(r).map(function (c, i) { return '<td' + (i === 1 && !it.polos ? ' class="hs"' : i === 0 && txLebar(c) <= 6 ? ' class="nw"' : '') + '>' + esc(c) + '</td>'; }).join('') + '' + '</tr>'; }).join('') + '</tbody></table>';
    }
    if (it.g === 'langkah') {
      return '<div class="tx-lk">' + it.rows.map(function (r, i) {
        var akhir = i === it.rows.length - 1;
        return '<div class="tx-lkr"><span class="tx-lkq">' + esc(r[0]) + '</span><span class="tx-lky">' + (akhir ? '→' : 'ya →') + '</span><span class="tx-lkh">' + esc(r[1] || '') + '</span></div>' +
          (akhir ? '' : '<div class="tx-lkn">↓ bukan</div>');
      }).join('') + '</div>';
    }
    return '<div class="tx-bd">' + it.rows.map(function (r) {
      return '<div class="tx-bdk' + (/Hiragana/.test(r[0]) ? ' wh' : /Katakana/.test(r[0]) ? ' wk' : /Kanji/.test(r[0]) ? ' wj' : /Romaji/.test(r[0]) ? ' wr' : '') + '">' + (r[0] ? '<span class="tx-bdt">' + esc(r[0]) + '</span>' : '') +
        (r[1] ? '<span class="tx-jp" lang="ja">' + esc(r[1]) + '</span>' : '') + (r[2] ? '<span class="tx-r">' + esc(r[2]) + '</span>' : '') +
        (r[3] ? '<span class="tx-a">' + esc(r[3]) + '</span>' : '') + (r[4] ? '<span class="tx-bdn">' + esc(r[4]) + '</span>' : '') +
        '' + '</div>';
    }).join('') + '</div>';
  }
  function parseSlideIsi(text) {
    var slides = [], cur = null;
    function teks(title) { cur = { type: 'teks', title: title, bullets: [], rows: [], imgs: [], items: [] }; slides.push(cur); return cur; }
    String(text || '').split(/\r?\n/).forEach(function (ln) {
      var t = ln.trim(); if (!t) return;
      var body = t.replace(/^[#\-\>\?\!%]\s*/, '');
      var p = body.split('|').map(function (x) { return x.trim(); });
      if (t[0] === '#') { teks(body); }
      else if (t[0] === '!') { slides.push({ type: 'kana', c: { k: p[0], romaji: p[1] || '', tip: p[2] || '', ex: p[3] || '', exr: p[4] || '', exa: p[5] || '' }, steps: 1 }); cur = null; }
      else if (t[0] === '>') { var ex = { kind: 'ex', jp: p[0], r: p[1] || '', a: p[2] || '' }; (cur || teks('')).rows.push(ex); cur.items.push(ex); }
      else if (t[0] === '?') { var qq = { kind: 'q', q: p[0], ans: p[1] || '' }; (cur || teks('')).rows.push(qq); cur.items.push(qq); }
      else if (t[0] === '♪') { var ap = t.slice(1).split('|').map(function (x) { return x.trim(); }); (cur || teks('')).auds = (cur.auds || 0) + 1; cur.items.push({ kind: 'audio', n: ap[0], cap: ap.slice(1).join(' ') }); }
    else if (t[0] === '%') { (cur || teks('')).imgs.push(body); cur.items.push({ kind: 'img', n: body }); }
      else { var b = t[0] === '-' ? body : t; (cur || teks('')).bullets.push(b); cur.items.push({ kind: 'p', t: b }); }
    });
    // semua isi langsung tampil (romaji & arti tidak disembunyikan) supaya bisa belajar mandiri
    slides.forEach(function (s) { if (s.type === 'teks') s.steps = 0; });
    return slides;
  }

  function htmlTeks(s){var SAY="";
      function para(t) {
        var e = esc(t).replace(/✗/g, '<b class="no">✗</b>').replace(/✓/g, '<b class="ok">✓</b>');
        var m = t.match(/^\((\+L|−L|-L|\+|−|-)\)\s*(.*)$/);
        if (m) return '<div class="tx-kj"><span class="tx-kjl">(' + esc(m[1]) + ')</span><span lang="ja">' + esc(m[2]) + '</span></div>';
        if (/^Rumus\b/i.test(t)) return '<div class="tx-rumus">' + e.replace(/^Rumus\s*:?\s*/i, '<span class="tx-tag">Rumus</span>') + '</div>';
        if (/^\s*✗/.test(t)) return '<div class="tx-salah">' + e + '</div>';
        if (/^(PENTING|Hati-hati|Awas|Catatan)\b/i.test(t)) return '<div class="tx-note">' + e + '</div>';
        if (/^Tips?\b/i.test(t)) return '<div class="tx-tip">' + e + '</div>';
        return '<p class="tx-p">' + e + '</p>';
      }
      var items = s.grup || txGrup(s.items && s.items.length ? s.items : []);
      return '<div class="sl tx tx2' + (s.grup ? ' tx-rapi' : '') + (s.padat ? ' tx-padat' : '') + '">' + (s.title ? '<div class="tx-h">' + esc(s.title) + '</div>' : '') + (s.grup ? '<div class="tx-isi"><div class="tx-z">' : '') +
        items.map(function satu(it) {
          if (it.kind === 'dua') return '<div class="tx-dua"><div class="tx-img" data-img="' + esc(it.n) + '"><span class="muted">Memuat gambar…</span></div><div class="tx-duak">' + it.items.map(satu).join('') + '</div></div>';
          if (s.grup && it.kind === 'q' && it.ans) return '<div class="tx-q"><span class="tx-qq">' + esc(it.q) + '</span><button type="button" class="tx-lihat">Lihat jawaban</button><span class="tx-ans" lang="ja" hidden>' + esc(it.ans) + '</span></div>';
          if (it.kind === 'sub') return '<div class="tx-sub">' + esc(it.t) + '</div>';
          if (it.kind === 'p') return para(it.t);
          if (it.kind === 'grup') return txGrupHtml(it, SAY);
          if (it.kind === 'xv') return '<div class="tx-xv" lang="ja"><div class="x"><b class="no">✗</b> ' + esc(it.x) + '</div><div class="v"><b class="ok">✓</b> ' + esc(it.v) + '</div>' + (it.n ? '<div class="n">' + esc(it.n) + '</div>' : '') + '</div>';
          if (it.kind === 'audio') return '<div class="tx-au"><div class="q-audio" data-audio="' + esc(it.n) + '"><button type="button" class="btn alt q-play" disabled>Memuat audio…</button><span class="q-a-note"></span></div>' + (it.cap ? '<span class="tx-cap">' + esc(it.cap) + '</span>' : '') + '</div>';
        if (it.kind === 'img') return '<div class="tx-imgs"><div class="tx-img" data-img="' + esc(it.n) + '"><span class="muted">Memuat gambar…</span></div></div>';
          if (it.kind === 'q') return '<div class="tx-q"><span class="tx-qq" lang="ja">' + esc(it.q) + '</span><span class="tx-ans" lang="ja">' + esc(it.ans) + '</span></div>';
          var jp = /[぀-ヿ一-鿿]/.test(it.jp);
          return '<div class="tx-card">' +
            '<div class="tx-cmain"><span class="tx-jp" lang="ja">' + esc(it.jp) + '</span>' +
              (it.r ? '<span class="tx-r">' + esc(it.r) + '</span>' : '') +
              (it.a ? '<span class="tx-a">' + esc(it.a) + '</span>' : '') + '</div>' +
            '' +
          '</div>';
        }).join('') + (s.grup ? '</div></div>' : '') + '</div>';
  }
  return {parse:parseSlideIsi,susun:txSusun,grup:txGrup,html:htmlTeks,pas:txPas};
})();
