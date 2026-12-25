/* vm-ui.js · Vĩ mô TVN: sửa giao diện theo đánh giá UI/UX 27/10/2026 (thư m-20261027-ux7k bản Vĩ mô, i-20261027-ux4v mục 1).
   Tệp độc lập, nạp sau mã trang; chạy được cả bản GitHub lẫn bản trên claude.ai. Không đổi số liệu.
   1. Chỉ trang Tổng quan hiện đủ phần đầu; trang khác có một dòng tiêu đề (quay lại Tổng quan, tên trang, kỳ số liệu, Tìm).
   2. Máy tính: thanh mục 01–10 lên đầu; 7 nút công cụ gom vào "Công cụ", ngôn ngữ, sáng tối, cỡ chữ gom vào "Hiển thị".
   3. Thẻ Lịch số liệu: tiêu đề và nút "Xem thêm" đủ tương phản.
   4. Nhãn thương hiệu cố định không đè chữ; nút Hỏi đáp nhỏ lại, ẩn khi cuộn xuống trên điện thoại.
   5. Bảng rộng trên điện thoại: gợi ý vuốt ngang; trang Phía sản xuất và Dự báo thu bảng phụ vào "Xem bảng".
   6. Sàn chữ 12px (nhãn biểu đồ 11px). 7. Vùng chạm 40px trên điện thoại, 32px trên máy tính.
   9. Bỏ lặp 9,95% và -4,91% ở dải chỉ số; bảng theo dõi quý gộp các cột đang chờ thành một dòng.
   Nhúng trong TVN Insight (embed=1 hoặc nằm trong khung): ẩn đầu trang riêng, thanh 6 mục thành hàng tab trượt ngang ở trên, ẩn nút hỏi đáp riêng. */
(function () {
  if (window.__vmUi27) return; window.__vmUi27 = 1;
  var D = document, H = D.documentElement, W = window;
  /* chỉ coi là "nhúng trong TVN Insight" khi trang mẹ là jukytwo.github.io (bantin/xem/?p=vimo) hoặc có embed=1;
     bản trên claude.ai cũng chạy trong khung nhưng không phải nhúng Insight */
  var EMB = /[?&]embed=1/.test(location.search), inF = false;
  try { inF = W.self !== W.top; } catch (e) { inF = true; }
  if (inF && !EMB) {
    var par = D.referrer || ''; try { if (location.ancestorOrigins && location.ancestorOrigins.length) par = location.ancestorOrigins[0] + ' ' + par; } catch (e) {}
    EMB = /jukytwo\.github\.io|127\.0\.0\.1|localhost/.test(par);
  }
  if (EMB) H.classList.add('vmx-embed');
  /* 17/12/2026 (đánh giá app Insight mục 10): chỉ khi có embed=1 mới ẩn thanh mục của trang này, vì app đã có hai tầng tab;
     trang "Mở đủ trang Vĩ mô" (bantin/xem/?p=vimo) không truyền embed=1 nên vẫn còn thanh mục */
  if (/[?&]embed=1(?:&|$)/.test(location.search)) H.classList.add('vmx-mot');
  var mob = function () { return W.innerWidth <= 760; };

  var css = [
    /* 1 · trang không phải Tổng quan: thu phần đầu */
    'html.vmx-on:not([data-vmp="p1"]) #tong-quan-dau,html.vmx-on:not([data-vmp="p1"]) #vm-status,html.vmx-on:not([data-vmp="p1"]) #x-pbar,html.vmx-on:not([data-vmp="p1"]) #x-upd,html.vmx-on:not([data-vmp="p1"]) #vm-focus,html.vmx-on:not([data-vmp="p1"]) #x-search{display:none!important}',
    'html.vmx-on.vmx-s:not([data-vmp="p1"]) #x-search{display:block!important}',
    '.vmx-bar{display:none}',
    'html.vmx-on:not([data-vmp="p1"]) .vmx-bar{display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;margin:6px 0 14px;padding:8px 12px;border-radius:14px;background:var(--color-panel,#fff);border:1px solid var(--color-border-line,#dfe5ef);font-family:var(--font-anthropic-sans,"Be Vietnam Pro",system-ui,sans-serif)}',
    '.vmx-bar button{font:inherit;font-size:13.5px;font-weight:700;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--color-border-line,#dfe5ef);background:transparent;color:var(--color-fg,#13213b);cursor:pointer}',
    '.vmx-bar .t{font-size:15px;font-weight:800;color:var(--color-fg,#13213b);flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.vmx-bar .k{font-size:12.5px;color:var(--color-muted,#5b6577);flex:1 1 100%;order:3}',
    '@media(min-width:761px){.vmx-bar .k{flex:0 1 auto;order:0}}',
    /* 2 · máy tính: công cụ gom menu */
    '.vmx-dd{position:relative;display:inline-block}',
    '.vmx-dd>summary{list-style:none;cursor:pointer}.vmx-dd>summary::-webkit-details-marker{display:none}',
    '.vmx-ddl{position:fixed;z-index:90;max-height:70vh;overflow:auto;min-width:240px;display:grid;gap:6px;padding:10px;border-radius:14px;background:var(--color-panel,#fff);border:1px solid var(--color-border-line,#dfe5ef);box-shadow:0 18px 40px -18px rgba(0,0,0,.45)}',
    '.vmx-ddl{width:300px;box-sizing:border-box}.vmx-ddl>.vm-tool,.vmx-ddl>details>summary,.vmx-ddl>details{width:100%;box-sizing:border-box;justify-content:flex-start;text-align:left}',
    '.vmx-ddl .vm-menu-l{position:static!important;margin-top:6px}',
    '.vm-tools.vmx-g{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    /* 3 · thẻ Lịch số liệu */
    '.x-cal .xc-hd h3{color:#fff!important}',
    '.x-cal .xc-more{color:#13213b!important;background:#fff!important;border:1px solid #c8992f!important;font-weight:700}',
    /* 4 · nhãn thương hiệu, nút Hỏi đáp */
    '.vmx-brand{transform:scale(.72);transform-origin:left bottom;opacity:.85}',
    '.vmx-brand.vmx-off{display:none!important}',
    '@media print{.vmx-brand.vmx-off{display:block!important}}',
    '@media(max-width:760px){.qa-fab{width:40px!important;height:40px!important;min-width:40px!important;padding:0!important;justify-content:center;font-size:0!important;gap:0!important;transition:transform .2s,opacity .2s}html.vmx-down .qa-fab{transform:translateY(90px);opacity:0;pointer-events:none}.vm-page .card{scroll-margin-top:120px}}',
    /* 5 · bảng rộng trên điện thoại */
    '.vmx-tw{overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative;max-width:100%}',
    '.vmx-hint{display:none;font-size:12px;color:var(--color-muted,#5b6577);margin:4px 0;font-weight:600}',
    '@media(max-width:760px){.vmx-hint{display:block}.vmx-tw{background:linear-gradient(to right,var(--color-panel,#fff) 30%,transparent),linear-gradient(to left,rgba(0,0,0,.14),transparent 14px) right/14px 100% no-repeat;background-attachment:local,scroll}}',
    '.vmx-more{margin:10px 0;border:1px solid var(--color-border-line,#dfe5ef);border-radius:12px;padding:0 12px}',
    '.vmx-more>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;font-size:13.5px;color:var(--color-fg,#13213b)}',
    /* 7 · vùng chạm */
    '.vmx-tap{min-height:40px!important;min-width:40px!important}',
    '.x-cc{display:inline-flex!important;align-items:center;min-height:40px}@media(min-width:761px){.x-cc{min-height:32px}}',
    '@media(max-width:760px){.app-bar button span{font-size:12px!important;white-space:nowrap}}',
    '.vmx-tap.vmx-il{display:inline-flex!important;align-items:center;justify-content:center}',
    '@media(min-width:761px){.vmx-tap{min-height:32px!important;min-width:32px!important}}',
    /* 7b · thanh kéo, nút Nhắc tôi, liên kết chân trang (Team đo 27/10/2026, thư i-20261027-d4m8) */
    'html.vmx-on .vm input[type="range"]{min-height:36px!important;cursor:pointer}',
    'html.vmx-on .vm a[href^="https://calendar.google.com"]{display:inline-flex!important;align-items:center;min-height:40px!important}',
    'html.vmx-on .vm-foot a{display:inline-flex!important;align-items:center;min-height:32px!important}',
    '@media(min-width:761px){html.vmx-on .vm input[type="range"]{min-height:32px!important}html.vmx-on .vm a[href^="https://calendar.google.com"]{min-height:32px!important}}',
    /* 9 · bảng theo dõi quý: ghi chú cột đang chờ */
    '.vmx-wait-hide{display:none!important}',
    '.vmx-wnote{font-size:12.5px;color:var(--color-muted,#5b6577);margin:6px 0 0;font-weight:600}',
    /* nhúng trong TVN Insight */
    'html.vmx-embed.vmx-mot .app-bar,html.vmx-embed.vmx-mot .vm-tabs{display:none!important}',
    'html.vmx-embed .vm-top .vm-logo,html.vmx-embed #vmBack,html.vmx-embed #vmBackF,html.vmx-embed .qa-fab{display:none!important}',
    /* 15/11/2026: thanh mục con chia đều các ô (biểu tượng trên, chữ dưới), không cuộn ngang nên không còn cắt chữ "Người dân" */
    '@media(max-width:760px){html.vmx-embed .app-bar{display:grid!important;grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);position:sticky!important;top:0!important;bottom:auto!important;left:auto;right:auto;z-index:75;overflow:visible!important;gap:2px!important;padding:4px!important;border-top:0!important;border-bottom:3px solid #c8992f!important;box-shadow:0 10px 24px -14px rgba(0,0,0,.55)!important;scrollbar-width:none}',
    'html.vmx-embed .app-bar::-webkit-scrollbar{display:none}',
    'html.vmx-embed .app-bar button{display:grid!important;justify-items:center;align-content:center;gap:3px!important;min-width:0!important;min-height:44px!important;padding:4px 2px!important;font-size:13px!important;line-height:1.2!important;text-align:center!important;white-space:normal!important;border-radius:12px!important}',
    'html.vmx-embed .app-bar button span{white-space:normal!important;overflow-wrap:anywhere}',
    'html.vmx-embed .app-bar svg{width:16px!important;height:16px!important}',
    'html.vmx-embed .app-bar,html.vmx-embed .app-bar button{font-family:var(--font-anthropic-sans,"Be Vietnam Pro",system-ui,sans-serif)!important}',
    'html.vmx-embed body>a[href="https://tvnpartners.com.vn"][data-noi18n]{display:none!important}html.vmx-embed body{padding-top:0!important}',
    'html.vmx-embed #dash-root{padding-bottom:24px!important}',
    'html.vmx-embed .sim-dock{bottom:0!important}}',
    /* 15/11/2026, màn hẹp: chữ thanh mục con theo cỡ cũ 10,5px; khi nhúng bỏ lề hai bên của #dash-root (khung TVN Insight đã có lề) để báo cáo không lồng hai lớp khung;
       dải số đầu trang 3 cột thay 4 để nhãn dài như "Công nghiệp, xây dựng" còn tối đa 2 dòng */
    '@media(max-width:560px){html.vmx-embed .app-bar button{font-size:10.5px!important;gap:2px!important;padding:3px 2px!important;line-height:1.15!important}html.vmx-embed .app-bar svg{width:19px!important;height:19px!important}html.vmx-embed body #dash-root{padding-left:0!important;padding-right:0!important}.vm .vm-tick{grid-template-columns:repeat(3,minmax(0,1fr))!important}}',
    /* nền tối: ô Đọc nhanh đang dùng chữ navy cố định (đo 27/10/2026: tương phản 1,4:1) */
    '.vm-dark .vm-quick .vq-h{color:#F2F5FB!important}',
    '.vm-dark .vm-quick li b,.vm-dark .vm-quick .vq-y b{color:#F7D57E!important}'
  ].join('\n');
  var st = D.createElement('style'); st.id = 'vmx-css'; st.textContent = css; (D.head || H).appendChild(st);

  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function act() { var p = $('.vm-page:not([hidden])'); return p && p.id; }
  function vis(e) { return e && e.offsetParent !== null; }

  /* thanh một dòng cho trang không phải Tổng quan */
  function bar() {
    var hero = $('#tong-quan-dau'); if (!hero) return null;
    var b = $('.vmx-bar');
    if (!b) {
      b = D.createElement('div'); b.className = 'vmx-bar'; b.setAttribute('data-noi18n', '');
      b.innerHTML = '<button type="button" class="vmx-back">‹ Tổng quan</button><span class="t"></span><span class="k"></span><button type="button" class="vmx-find" aria-expanded="false">Tìm</button>';
      hero.parentNode.insertBefore(b, hero);
      b.querySelector('.vmx-back').addEventListener('click', function () {
        var t = $('#tab-p1') || $('.app-bar button[data-k="p1"]'); if (t) t.click();
        W.scrollTo(0, 0);
      });
      b.querySelector('.vmx-find').addEventListener('click', function () {
        var on = H.classList.toggle('vmx-s'); this.setAttribute('aria-expanded', on);
        if (on) { var i = $('#x-search input'); if (i) setTimeout(function () { i.focus(); }, 30); }
      });
    }
    return b;
  }
  function fillBar(id) {
    var b = bar(); if (!b) return;
    var tab = $('#tab-' + id), ten = '';
    if (tab) { ten = tab.innerText.replace(/\s+/g, ' ').trim().replace(/^\d+b?\s*/, '').replace(/Mới$/, '').trim(); }
    if (!ten) { var ab = $('.app-bar button[data-k="' + id + '"]'); if (ab) ten = ab.innerText.trim(); }
    if (!ten) { var ch = $('#' + id + ' .vm-chap'); if (ch) ten = ch.innerText.split('\n')[0].trim(); }
    b.querySelector('.t').textContent = ten;
    var pill = $('#vm-pill'); b.querySelector('.k').textContent = pill ? pill.innerText.trim() : '';
    var en = (H.lang || '').indexOf('en') === 0 || !!$('#vm-lang button[aria-pressed="true"]:last-child');
    b.querySelector('.vmx-back').textContent = en ? '‹ Overview' : '‹ Tổng quan';
    b.querySelector('.vmx-find').textContent = en ? 'Search' : 'Tìm';
  }

  function topOffset() {
    var o = 0;
    ['#tvnF-dau', '.app-bar', '.vm-tabs'].forEach(function (s) {
      var e = $(s); if (!vis(e)) return; var cs = getComputedStyle(e);
      if (cs.position === 'sticky' || (cs.position === 'fixed' && parseFloat(cs.top) < 5 && cs.bottom === 'auto')) {
        var r = e.getBoundingClientRect(); if (r.top < 140) o = Math.max(o, r.bottom);
      }
    });
    return o;
  }
  function toPageTop(id) {
    var pg = $('#' + id); if (!pg) return;
    var tgt = id === 'p1' ? null : ($('.vmx-bar') || pg);
    setTimeout(function () {
      if (!tgt) { return; }
      var y = tgt.getBoundingClientRect().top + W.scrollY - topOffset() - 8;
      W.scrollTo(0, Math.max(0, y));
    }, 70);
  }

  /* 2 · thanh mục lên đầu, gom công cụ (máy tính) */
  function desk() {
    var tabs = $('.vm-tabs'), hero = $('#tong-quan-dau');
    if (tabs && hero && !tabs.__vmx && hero.parentNode) {
      tabs.__vmx = 1; hero.parentNode.insertBefore(tabs, hero);
    }
    var tools = $('.vm-tools');
    if (tools && !tools.__vmx) {
      tools.__vmx = 1;
      var cc = ['#vm-refresh', '#vm-report', '#vm-onepage', '#vm-excel', '.vm-tools > details.vm-menu:not(#vm-tong)', '#vm-tong', '#vm-gloss'].map(function (s) { return $(s); }).filter(Boolean);
      var hs = ['#vm-lang', '#vm-theme', '.vm-tools > .x-fs'].map(function (s) { return $(s); }).filter(Boolean);
      var mk = function (lab, alt) {
        var d = D.createElement('details'); d.className = 'vmx-dd';
        d.innerHTML = '<summary class="vm-tool' + (alt ? ' alt' : '') + '" data-noi18n>' + lab + '</summary><div class="vmx-ddl"></div>';
        d.addEventListener('toggle', function () {
          if (!d.open) return; var r = d.firstChild.getBoundingClientRect(), l = d.lastChild;
          l.style.left = Math.min(r.left, W.innerWidth - 260) + 'px';
          var below = W.innerHeight - r.bottom - 16;
          if (below > 260) { l.style.top = (r.bottom + 6) + 'px'; l.style.bottom = 'auto'; l.style.maxHeight = below + 'px'; }
          else { l.style.top = 'auto'; l.style.bottom = (W.innerHeight - r.top + 6) + 'px'; l.style.maxHeight = (r.top - 16) + 'px'; }
        });
        return d;
      };
      if (cc.length) { var d1 = mk('Công cụ ▾'); cc.forEach(function (n) { d1.lastChild.appendChild(n); }); tools.insertBefore(d1, tools.firstChild); }
      if (hs.length) { var d2 = mk('⚙ Hiển thị', 1); hs.forEach(function (n) { d2.lastChild.appendChild(n); }); tools.appendChild(d2); }
      tools.classList.add('vmx-g');
      W.addEventListener('scroll', function () { $$('.vmx-dd[open]').forEach(function (d) { d.removeAttribute('open'); }); }, { passive: true });
      D.addEventListener('click', function (e) {
        $$('.vmx-dd[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
      });
    }
  }

  /* 4 · nhãn thương hiệu cố định */
  function brand() {
    var a = $$('a[href^="https://tvnpartners.com.vn"]').filter(function (e) { return getComputedStyle(e).position === 'fixed'; })[0];
    if (!a) return;
    var col = $('.vm') || $('#dash-root'); if (!col) return;
    var room = col.getBoundingClientRect().left, need = a.offsetWidth * 0.72 + 16;
    if (!a.__vmxw) a.__vmxw = a.offsetWidth;
    /* đủ chỗ thì giữ cao tối thiểu 32px để bấm được (Team đo 27/10: 95x23 ở cỡ .62) */
    if (!a.__vmxh) a.__vmxh = a.offsetHeight || 37;
    var s = Math.min(1, 32.5 / a.__vmxh);
    if (room < a.__vmxw * s + 16) s = 0.62;
    if (room < a.__vmxw * 0.62 + 16) { a.style.setProperty('display', 'none', 'important'); }
    else { a.style.removeProperty('display'); a.style.setProperty('transform', 'scale(' + s.toFixed(3) + ')', 'important'); a.style.setProperty('transform-origin', 'left bottom', 'important'); }
  }

  /* 9a · dải chỉ số: bỏ hai số đã có ở cặp số lớn */
  function tick() {
    var g = $('#nghich-ly .big.g'), r = $('#nghich-ly .big.r');
    var gv = g && g.textContent.trim(), rv = r && r.textContent.trim();
    $$('#vm-tick .tk').forEach(function (t) {
      var b = t.querySelector('b'); var v = b && b.textContent.trim();
      t.style.display = (v && (v === gv || v === rv)) ? 'none' : '';
    });
  }

  /* 5 · bảng rộng */
  function tables(pg) {
    $$('table', pg).forEach(function (t) {
      if (t.__vmx || t.closest('.vmx-more') && t.__vmxw) return;
      var p = t.parentElement; if (!p) return;
      var ov = getComputedStyle(p).overflowX;
      if (!t.parentElement.classList.contains('vmx-tw') && !(ov === 'auto' || ov === 'scroll')) {
        var w = D.createElement('div'); w.className = 'vmx-tw'; p.insertBefore(w, t); w.appendChild(t); p = w;
      } else if (ov === 'auto' || ov === 'scroll') { p.classList.add('vmx-tw'); }
      t.__vmx = 1;
      if (!p.previousElementSibling || !p.previousElementSibling.classList.contains('vmx-hint')) {
        var h = D.createElement('div'); h.className = 'vmx-hint'; h.setAttribute('data-noi18n', '');
        h.textContent = 'Vuốt ngang để xem thêm cột ›'; p.parentNode.insertBefore(h, p);
      }
    });
    $$('.vmx-hint', pg).forEach(function (h) {
      var w = h.nextElementSibling; var t = w && w.querySelector('table');
      h.style.visibility = (t && t.scrollWidth > w.clientWidth + 4) ? '' : 'hidden';
      if (h.style.visibility === 'hidden') h.style.display = 'none'; else h.style.display = '';
    });
  }
  /* 5b · Phía sản xuất trên điện thoại: thu bảng và biểu đồ phụ của từng thẻ vào "Xem số liệu", giữ tiêu đề, ghi chú, Nhận định */
  function fold(pg) {
    if (!mob() || pg.id !== 'p11') return;
    $$('.card', pg).forEach(function (c) {
      if (c.__vmxf || /^(ss-khuvuc|ss-quy4|ss-tonghop)$/.test(c.id) || c.querySelector('input[type="range"]')) return;
      var keep = function (k, i) {
        return (i === 0 && /^H\d$/.test(k.tagName)) || (k.tagName === 'P' && k.classList.contains('note') && i < 3) ||
          k.classList.contains('x-cc') || k.classList.contains('ss-ndw') || k.classList.contains('x-share') || k.tagName === 'DETAILS' && k.classList.contains('vmx-more');
      };
      var kids = Array.prototype.slice.call(c.children), mv = kids.filter(function (k, i) { return !keep(k, i); });
      if (!mv.length) return;
      c.__vmxf = 1;
      var d = D.createElement('details'); d.className = 'vmx-more';
      d.innerHTML = '<summary data-noi18n>Xem bảng và số liệu của thẻ này</summary>';
      c.insertBefore(d, mv[0]); mv.forEach(function (k) { d.appendChild(k); });
    });
  }

  /* 9b · bảng theo dõi quý: cột đang chờ gộp một dòng */
  function waits(pg) {
    $$('table', pg).forEach(function (t) {
      if (!t.querySelector('td.wait') || t.__vmxq) return;
      var rows = $$('tbody tr', t); if (!rows.length) return;
      var hr = t.querySelector('thead tr'); if (!hr) return;
      var enW = !!(window.VM && window.VM.lang === 'en');
      var ths = $$('th', hr), notes = [];
      ths.forEach(function (th, i) {
        if (i === 0) return;
        var all = rows.every(function (r) { var c = r.children[i]; return c && c.classList.contains('wait'); });
        if (!all) return;
        var c0 = rows[0].children[i]; var day = c0.querySelector('b');
        notes.push(th.textContent.trim() + (day ? (enW ? ' around ' : ' công bố khoảng ') + day.textContent.trim() : (enW ? ': no data yet' : ': chưa có số')));
        th.classList.add('vmx-wait-hide'); rows.forEach(function (r) { r.children[i].classList.add('vmx-wait-hide'); });
      });
      t.__vmxq = 1;
      if (notes.length) {
        var n = D.createElement('p'); n.className = 'vmx-wnote'; n.setAttribute('data-noi18n', '');
        n.textContent = enW ? 'Awaiting data: ' + notes.join(' · ') + '. Figures will appear in the table once released.' : 'Chưa có số: ' + notes.join(' · ') + '. Số sẽ hiện trong bảng khi công bố.';
        var w = t.closest('.vmx-tw') || t; w.parentNode.insertBefore(n, w.nextSibling);
      }
    });
  }

  /* nhãn thanh ngang tràn mép phải trên điện thoại */
  function bars(pg) {
    $$('.ss-bar em', pg).forEach(function (e) {
      var row = e.closest('.card') || pg; var rr = row.getBoundingClientRect(), r = e.getBoundingClientRect();
      if (r.right > rr.right - 2) { e.style.left = 'auto'; e.style.right = '4px'; e.style.color = '#fff'; e.style.textShadow = '0 1px 2px rgba(0,0,0,.6)'; }
    });
  }
  /* nút "Xem thêm n mốc" lặp hai lần */
  function dups(pg) {
    $$('.card', pg).forEach(function (c) {
      var a = c.querySelector('.app-more'), b = c.querySelector('.x-insmore');
      if (a && b && vis(a) && vis(b) && a.textContent.trim() === b.textContent.trim()) b.style.display = 'none';
    });
  }

  /* 6 · sàn chữ */
  /* 6b · nhãn biểu đồ: nâng lên 12px theo cỡ hiện trên màn hình (cỡ khai báo × tỉ lệ thu phóng của SVG).
     Nâng từng nhãn; nhãn nào nâng lên làm chồng chữ thêm (tính theo diện tích chồng) thì thử nửa mức, vẫn chồng thì giữ cỡ gốc. */
  function svgFonts(root) {
    $$('svg', root).forEach(function (sv) {
      var ct = sv.getScreenCTM && sv.getScreenCTM(), sc = ct ? Math.hypot(ct.a, ct.b) : 0;
      if (!sc || !vis(sv)) return;
      var ts = $$('text,tspan', sv).filter(function (e) { return e.tagName.toLowerCase() === 'text' || e.getAttribute('font-size') || e.style.fontSize; });
      if (!ts.length) return;
      ts.forEach(function (e) { if (e.__vmxS == null) { e.__vmxS0 = e.style.getPropertyValue('font-size'); e.__vmxS = parseFloat(getComputedStyle(e).fontSize) || 0; } });
      var low = ts.filter(function (e) { return e.__vmxS && e.__vmxS * sc < 11.95; });
      if (!low.length) return;
      var key = sc.toFixed(3) + ':' + ts.length; if (sv.__vmxK === key) return; sv.__vmxK = key;
      var txt = ts.filter(function (e) { return e.tagName.toLowerCase() === 'text' && e.textContent.trim(); });
      function put(e, t) {
        if (t <= 0) { if (e.__vmxS0) e.style.setProperty('font-size', e.__vmxS0); else e.style.removeProperty('font-size'); }
        else e.style.setProperty('font-size', (e.__vmxS + (12 / sc - e.__vmxS) * t).toFixed(2) + 'px', 'important');
      }
      function hits() {
        var r = txt.map(function (e) { return e.getBoundingClientRect(); }), n = 0;
        for (var i = 0; i < r.length; i++) for (var j = i + 1; j < r.length; j++) {
          var w = Math.min(r[i].right, r[j].right) - Math.max(r[i].left, r[j].left), h = Math.min(r[i].bottom, r[j].bottom) - Math.max(r[i].top, r[j].top);
          if (w > 0 && h > 0) n += w * h;
        }
        return n;
      }
      low.forEach(function (e) { put(e, 0); });
      var base = hits();
      low.forEach(function (e) {
        var steps = [1, 0.5];
        for (var k = 0; k < steps.length; k++) { put(e, steps[k]); var h = hits(); if (h <= base + 0.5) { base = h; return; } }
        put(e, 0);
      });
    });
  }
  function fonts(root) {
    svgFonts(root);
    var els = root.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e.__vmxF) continue;
      var tag = e.tagName.toLowerCase();
      if (tag === 'text' || tag === 'tspan') continue;
      if (e.closest('svg') || tag === 'script' || tag === 'style') continue;
      var has = false; for (var k = 0; k < e.childNodes.length; k++) { var n = e.childNodes[k]; if (n.nodeType === 3 && n.nodeValue.trim()) { has = true; break; } }
      if (!has) continue;
      var f = parseFloat(getComputedStyle(e).fontSize);
      if (f && f < 11.95) e.style.setProperty('font-size', '12px', 'important');
      e.__vmxF = 1;
    }
  }
  /* 7 · vùng chạm */
  function taps(root) {
    var lim = mob() ? 40 : 32;
    $$('button,summary,[role="button"],a', root).forEach(function (e) {
      if (e.__vmxT || !vis(e) || e.closest('svg')) return;
      if (e.tagName === 'A') { var p = e.parentElement; if (p && p.textContent.trim().length > e.textContent.trim().length + 4) return; }
      var r = e.getBoundingClientRect(); if (!r.width) return;
      e.__vmxT = 1;
      if (r.height < lim || r.width < lim) {
        e.classList.add('vmx-tap');
        if (getComputedStyle(e).display.indexOf('inline') === 0 || getComputedStyle(e).display === 'inline') e.classList.add('vmx-il');
      }
    });
  }

  var last = null, busy = false;
  function run() {
    busy = true;
    try {
      var id = act(); if (!id) return;
      H.classList.add('vmx-on'); H.dataset.vmp = id;
      if (id !== 'p1') fillBar(id); else bar();
      if (!mob()) desk();
      tick(); brand();
      var pg = $('#' + id);
      if (pg) { tables(pg); waits(pg); fold(pg); dups(pg); fonts(pg); taps(pg); bars(pg); }
      var hd = $('.vm'); if (hd) { $$('#tong-quan-dau,#vm-status,#x-pbar,#x-upd,#vm-focus,#x-search,.vmx-bar,.vm-tabs,.x-cal,.vm-foot').forEach(function (e) { fonts(e); taps(e); }); }
      if (last !== null && id !== last) toPageTop(id);
      last = id;
      if (EMB && mob()) {
        var ab = $('.app-bar'); if (ab && D.body.firstElementChild !== ab) D.body.insertBefore(ab, D.body.firstElementChild);
      }
    } finally { setTimeout(function () { busy = false; }, 0); }
  }
  var tm = 0;
  function sched() { if (busy) return; clearTimeout(tm); tm = setTimeout(run, 120); }
  function start() {
    if (!$('#dash-root') && !$('.vm-page')) { setTimeout(start, 300); return; }
    run();
    var root = $('#dash-root') || D.body;
    new MutationObserver(sched).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(function () { brand(); }).observe(D.body, { childList: true });
    setTimeout(brand, 1500); setTimeout(brand, 4000);
    W.addEventListener('resize', sched);
    var ly = W.scrollY;
    W.addEventListener('scroll', function () {
      var y = W.scrollY; if (Math.abs(y - ly) < 8) return;
      H.classList.toggle('vmx-down', y > ly && y > 300); ly = y;
    }, { passive: true });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(start, 200); });
  else setTimeout(start, 200);
})();

/* 10 · Bộ màu chung với TVN Insight (chốt 12/11/2026, thư i-20261112-c5ss, m-20261112-t33u, i-20261112-k8tc).
   Nguồn duy nhất: https://jukytwo.github.io/bantin/tvn-tokens.css (Team giữ). Bản GitHub nạp thẳng tệp đó;
   bản trên claude.ai không nạp được CSS ngoài nên dùng bản chép TOK dưới đây (Team báo đổi tệp thì chép lại).
   Biến cũ của Vĩ mô (--color-bg, --bt-card...) trỏ sang biến chung; html[data-theme] luôn khớp sáng tối thật của .vm
   để bộ chung chọn đúng khối sáng hay tối. Màu GDP --c-* lấy của bộ chung ở cả hai nền (bản sáng thêm 12/11, thư i-20261112-g7dp). */
(function () {
  if (window.__vmTok) return; window.__vmTok = 1;
  var D = document, H = D.documentElement, W = window;
  var TOK = ":root{--bg:#F6F7FA;--surface:#FFFFFF;--ink:#16213A;--mute:#5B6579;--line:#DCE2EC;--navy:#1F3864;--gold:#C8992F;--chip:#EEF2F8;--up:#1E7A46;--dn:#B23A3A;--l0:#2E8B57;--l1:#C8992F;--l2:#D9822B;--l3:#C0392B;--c-c:#F59E0B;--c-g:#14B8A6;--c-i:#2F6FED;--c-nx:#F04E6E;--c-r:#A3B1C6;--chart-grid:#E3E8F0;--chart-axis:#9AA6BC;--note:#EDF1F7;--f:\"Be Vietnam Pro\",system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;--r-card:14px;--r-tile:12px;--r-chip:16px}@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--bg:#0E1524;--surface:#16203A;--ink:#E7ECF5;--mute:#9AA6BC;--line:#2A3757;--navy:#8FB0E8;--gold:#E2BE6A;--chip:#1D2A47;--up:#4CC38A;--dn:#F07070;--c-c:#FBBF24;--c-g:#2DD4BF;--c-i:#6E9BFF;--c-nx:#FB7190;--c-r:#64748B;--chart-grid:#1C2D50;--chart-axis:#3A4E78;--note:#192841;color-scheme:dark}}:root[data-theme=\"dark\"]{--bg:#0E1524;--surface:#16203A;--ink:#E7ECF5;--mute:#9AA6BC;--line:#2A3757;--navy:#8FB0E8;--gold:#E2BE6A;--chip:#1D2A47;--up:#4CC38A;--dn:#F07070;--c-c:#FBBF24;--c-g:#2DD4BF;--c-i:#6E9BFF;--c-nx:#FB7190;--c-r:#64748B;--chart-grid:#1C2D50;--chart-axis:#3A4E78;--note:#192841;color-scheme:dark}";
  var GH = /(^|\.)github\.io$|^127\.0\.0\.1$|^localhost$/.test(location.hostname);
  if (GH) { var l = D.createElement('link'); l.rel = 'stylesheet'; l.id = 'vmx-tok-link'; l.href = '/bantin/tvn-tokens.css';
    l.onerror = function () { inl(); }; D.head.insertBefore(l, D.head.firstChild); }
  else inl();
  function inl() { if (D.getElementById('vmx-tok')) return; var s = D.createElement('style'); s.id = 'vmx-tok'; s.textContent = TOK; D.head.insertBefore(s, D.head.firstChild); }
  var map = D.createElement('style'); map.id = 'vmx-tok-map';
  map.textContent = [
    'html.vmx-tok{--app-ground:var(--bg)!important}',
    'html.vmx-tok:not(.vmx-embed) body{background:var(--bg)!important}',
    'html.vmx-tok .vm{--color-bg:var(--bg)!important;--color-panel:var(--surface)!important;--color-fg:var(--ink)!important;--color-fg-muted:var(--mute)!important;--color-border-line:var(--line)!important;' +
      '--bt-card:var(--surface)!important;--bt-ink:var(--ink)!important;--bt-mute:var(--mute)!important;--bt-line:var(--line)!important;--bt-chip:var(--chip)!important;--tvn-ice:var(--chip)!important;--track:var(--line)!important;' +
      '--cds-chart-grid:var(--chart-grid)!important;--cds-chart-axis:var(--chart-axis)!important}',
    'html.vmx-tok .vm{--c-c:inherit!important;--c-g:inherit!important;--c-i:inherit!important;--c-nx:inherit!important;--c-r:inherit!important}'
  ].join('\n');
  (D.head || H).appendChild(map);
  var mq = W.matchMedia ? W.matchMedia('(prefers-color-scheme: dark)') : null, vm = null;
  function toi() {
    if (vm) { if (vm.classList.contains('vm-dark')) return true; if (vm.classList.contains('vm-light')) return false; }
    var m = H.getAttribute('data-mode'); if (m === 'dark') return true; if (m === 'light') return false;
    return !!(mq && mq.matches);
  }
  function khop() { var t = toi() ? 'dark' : 'light'; if (H.getAttribute('data-theme') !== t) H.setAttribute('data-theme', t); }
  function batDau() {
    vm = D.querySelector('.vm'); khop(); H.classList.add('vmx-tok');
    if (vm) new MutationObserver(khop).observe(vm, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(khop).observe(H, { attributes: true, attributeFilter: ['data-mode'] });
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', khop); else if (mq.addListener) mq.addListener(khop); }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', batDau); else batDau();
})();

/* Nút "Xem dạng câu chuyện" (anh Vũ duyệt 27/10/2026): mở /vimo/cau-chuyen/, 73 thẻ có giọng đọc kèm bài phân tích đầy đủ.
   Chỉ hiện ở bản GitHub (bản trên claude.ai không có thư mục cau-chuyen). Nhúng trong TVN Insight thì mở toàn màn hình (target _top);
   nút quay về trong trang câu chuyện lùi lại đúng chỗ cũ. */
(function () {
  var D = document, W = window;
  if (!/jukytwo\.github\.io|127\.0\.0\.1|localhost/.test(location.hostname)) return;
  var css = D.createElement('style');
  css.textContent = [
    '.vmx-story{display:flex;align-items:center;gap:14px;margin:0 0 18px;padding:14px 16px;border-radius:14px;text-decoration:none;color:#F2F5FB;',
    'background:radial-gradient(420px 160px at 90% 0%,rgba(233,185,73,.28),transparent 70%),linear-gradient(135deg,#13254A,#060B18);',
    'border:1px solid rgba(233,185,73,.45);box-shadow:0 10px 26px -14px rgba(6,11,24,.7);min-height:64px}',
    '.vmx-story:hover{border-color:#E9B949}.vmx-story:focus-visible{outline:3px solid #E9B949;outline-offset:2px}',
    '.vmx-story .pl{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#E9B949;color:#13254A}',
    '.vmx-story .pl svg{width:20px;height:20px;margin-left:3px}',
    '.vmx-story .tx{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.vmx-story b{font-size:16px;line-height:1.3;color:#F7D57E}',
    '.vmx-story span{font-size:13px;line-height:1.45;color:#C9D2E6}',
    '.vmx-story .go{margin-left:auto;flex:none;font-size:22px;color:#E9B949}',
    '@media (max-width:560px){.vmx-story{padding:12px 13px;gap:12px}.vmx-story b{font-size:15px}}'
  ].join('');
  (D.head || D.documentElement).appendChild(css);
  var EMB = /[?&]embed=1/.test(location.search);
  try { EMB = EMB || W.self !== W.top; } catch (e) { EMB = true; }
  function en() { return !!(W.VM && W.VM.lang === 'en'); }
  function chu(a) {
    a.querySelector('b').textContent = en() ? 'Watch as a story' : 'Xem dạng câu chuyện';
    a.querySelector('.tx>span').textContent = en()
      ? '85 narrated cards (Vietnamese), about 60 minutes: who buys GDP and who makes it, with the full analysis alongside'
      : '85 thẻ có giọng đọc, khoảng 60 phút: ai mua và ai làm ra GDP, đọc kèm bài phân tích đầy đủ';
  }
  function dat() {
    var q = D.getElementById('vm-quick'), t = D.querySelector('.vm-hero .vm-title'), moc = q || t;
    if (!moc) return false;
    var a = D.getElementById('vmx-story');
    if (!a) {
      a = D.createElement('a'); a.id = 'vmx-story'; a.className = 'vmx-story'; a.href = 'cau-chuyen/';
      a.setAttribute('data-noi18n', '');
      if (EMB) a.target = '_top';
      a.innerHTML = '<span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg></span>' +
        '<span class="tx"><b></b><span></span></span><span class="go" aria-hidden="true">›</span>';
    }
    chu(a);
    if (a.previousElementSibling !== moc) moc.after(a);
    return true;
  }
  var n = 0, t = setInterval(function () { if (dat() && ++n > 20) clearInterval(t); }, 500);
  var sl = W.VM && W.VM.setLang;
  if (typeof sl === 'function') W.VM.setLang = function () { var r = sl.apply(this, arguments); setTimeout(dat, 50); return r; };
})();

/* Đánh giá bản tin TVN Insight 16/11/2026 (Vũ max): chỉ chạy khi nhúng trong Insight (html.vmx-embed).
   V5: trang nhúng dài 14,4 màn ở 375 px. Mục 01 Tổng quan chỉ giữ dải số, Đọc nhanh, công thức GDP, lời giải và biểu đồ GDP;
       lịch số liệu, đường đọc 6 câu, hỏi đáp, đèn cảnh báo, bản đồ tác động, kết luận lặp lại gập sau nút "Mở đủ 9 mục ›".
   T3: cùng bộ chữ v2: tiêu đề Lora (thay Times New Roman), chữ thường Be Vietnam Pro. */
(function () {
  if (window.__vmUi1116) return; window.__vmUi1116 = 1;
  var D = document, H = D.documentElement;
  if (!H.classList.contains('vmx-embed')) return;
  H.classList.add('vmx-gon');
  var lk = D.createElement('link'); lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Lora:wght@600;700&display=swap';
  (D.head || H).appendChild(lk);
  var g = 'html.vmx-embed.vmx-gon #p1';
  var css = D.createElement('style'); css.id = 'vmx-css-1116';
  css.textContent = [
    g + '>.vm-chap~.vm-chap,' + g + '>.inv,' + g + '>.vm-concl,' +
    g + '>.vm-chap:first-child>.x-cal,' + g + '>.vm-chap:first-child>.route,' + g + '>.vm-chap:first-child>.qa-home{display:none!important}',
    /* phần đầu: bỏ khối lặp ý hoặc phụ (có gì mới, làm nổi cấu phần, tìm, công thức phía sản xuất, clip, khẩu hiệu, chân trang liên hệ) */
    'html.vmx-embed.vmx-gon #x-upd,html.vmx-embed.vmx-gon #vm-focus,html.vmx-embed.vmx-gon #x-search,html.vmx-embed.vmx-gon #hero-sub,' +
      'html.vmx-embed.vmx-gon #cong-thuc-sx,html.vmx-embed.vmx-gon #x-media,html.vmx-embed.vmx-gon .vm-slogan,html.vmx-embed.vmx-gon .vm-foot{display:none!important}',
    '.vmx-them{display:none}',
    g + ' .vmx-them{display:grid;justify-self:center;gap:3px;margin:18px auto 6px;text-align:center;font:700 16px/1.3 "Be Vietnam Pro",system-ui,sans-serif;' +
      'color:var(--color-fg,#13213b);background:var(--color-panel,#fff);border:1px solid var(--color-border-line,#dfe5ef);border-radius:999px;padding:12px 26px;min-height:48px;cursor:pointer}',
    '.vmx-them small{font-size:12.5px;font-weight:500;color:var(--color-muted,#5b6577)}',
    '.vm-dark .vmx-them{color:#F2F5FB;background:#111a2b;border-color:#2a3650}.vm-dark .vmx-them small{color:#AEB8CC}',
    'html.vmx-embed .vm-h,html.vmx-embed .vm-title{font-family:Lora,Georgia,serif!important;letter-spacing:0!important;font-variant-numeric:normal}',
    'html.vmx-embed body{font-family:"Be Vietnam Pro","Segoe UI",system-ui,sans-serif}'
  ].join('\n');
  (D.head || H).appendChild(css);
  function dat() {
    var c = D.querySelector('#p1>.vm-chap'); if (!c) return false;
    var b = D.getElementById('vmx-them');
    if (!b) {
      b = D.createElement('button'); b.type = 'button'; b.id = 'vmx-them'; b.className = 'vmx-them'; b.setAttribute('data-noi18n', '');
      b.addEventListener('click', function () { H.classList.remove('vmx-gon'); });
    }
    var en = !!(window.VM && window.VM.lang === 'en');
    b.innerHTML = en ? 'Open all 9 sections ›<small>data calendar, early warning lights, impact map, Q&amp;A</small>'
                     : 'Mở đủ 9 mục ›<small>lịch số liệu, đèn cảnh báo sớm, bản đồ tác động, hỏi đáp</small>';
    if (c.nextElementSibling !== b) c.after(b);
    return true;
  }
  var n = 0, t = setInterval(function () { if (dat() && ++n > 20) clearInterval(t); }, 500);
})();
/* Gói 11 (24/12/2026): khối "Kết luận lúc này" ở đầu mỗi phần, đọc bảng meta/capnhat (nguon/data/meta.json).
   Ba dòng: kết luận, vì sao, anh chị làm gì; ghi rõ ngày số liệu. Tháng sau chỉ sửa dữ liệu, không sửa tệp này. */
(function () {
  if (window.__vmUi1224) return; window.__vmUi1224 = 1;
  var D = document, W = window;
  var css = D.createElement('style'); css.id = 'vmx-css-1224';
  css.textContent = [
    '.vmx-cn{display:block;margin:12px 0 16px;padding:14px 16px;border-radius:14px;background:var(--color-panel,#fff);border:1px solid var(--color-border-line,#dfe5ef);color:var(--color-fg,#13213b)}',
    '.vmx-cn .h{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;font-size:12.5px;font-weight:700;color:var(--color-fg-muted,#5b6577);margin:0 0 6px}',
    '.vmx-cn .h i{font-style:normal;font-weight:500}',
    '.vmx-cn .kl{font-size:18px;line-height:1.45;font-weight:700;margin:0 0 8px;text-wrap:pretty}',
    '.vmx-cn ul{margin:0 0 10px;padding:0 0 0 18px;list-style:disc}',
    '.vmx-cn li{font-size:15px;line-height:1.55;margin:3px 0}',
    '.vmx-cn .lam{font-size:15px;line-height:1.55;margin:0;padding-top:10px;border-top:1px solid var(--color-border-line,#dfe5ef)}',
    '.vmx-cn .lam b{font-weight:700}',
    '@media(max-width:760px){.vmx-cn{padding:12px 14px}.vmx-cn .kl{font-size:17px}}'
  ].join('\n');
  (D.head || D.documentElement).appendChild(css);
  function el(t, c, s) { var e = D.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; }
  function dat() {
    var d; try { d = (W.dash.data('meta').data || []).filter(function (r) { return r.table === 'capnhat'; }); } catch (e) { return false; }
    if (!d.length) return false;
    var en = !!(W.VM && W.VM.lang === 'en');
    d.forEach(function (r) {
      var p = D.getElementById(r.page); if (!p) return;
      var chap = p.querySelector('.vm-chap'); if (!chap) return;
      var b = D.getElementById('vmx-cn-' + r.page), k = en ? 'en' : 'vi';
      if (!b) { b = el('section', 'vmx-cn'); b.id = 'vmx-cn-' + r.page; b.setAttribute('data-noi18n', ''); }
      /* Tổng quan: ngay dưới tên trang, trước ô Đọc nhanh; phần khác: ngay dưới câu dẫn, trước nút nghe và xem clip */
      var moc = (r.page === 'p1' && D.querySelector('.vm-title')) || chap.querySelector('.vm-lede') || chap.querySelector('.vm-h');
      if (!moc) { if (chap.firstElementChild !== b) chap.prepend(b); }
      else if (moc.nextElementSibling !== b) moc.after(b);
      if (b.dataset.k === k) return;
      b.dataset.k = k; b.replaceChildren();
      var h = el('p', 'h', en ? 'Where things stand' : 'Kết luận lúc này');
      h.appendChild(el('i', '', (en ? 'data to ' + (r.ngay_en || r.ngay) : 'số liệu đến ' + r.ngay))); b.appendChild(h);
      b.appendChild(el('p', 'kl', en ? r.kl_en : r.kl));
      var u = el('ul'); (en ? r.y_en : r.y).forEach(function (x) { u.appendChild(el('li', '', x)); }); b.appendChild(u);
      var l = el('p', 'lam'); l.appendChild(el('b', '', en ? 'What to do: ' : 'Anh/Chị làm gì: '));
      l.appendChild(D.createTextNode(en ? r.lam_en : r.lam)); b.appendChild(l);
    });
    return true;
  }
  /* có phần (Phía sản xuất) chỉ dựng nội dung khi người đọc mở tới, nên giữ nhịp kiểm; dat() không vẽ lại khi khối đã đúng chỗ */
  setInterval(function () { if (!D.hidden) dat(); }, 700); dat();
  /* mở bằng link #p7 thì trình duyệt cuộn theo neo trước khi nội dung dựng xong, nên đưa về đầu phần cho tới khi người đọc chạm vào trang */
  if (/^#p\d+$/.test(location.hash)) {
    var cham = false, ev = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    ev.forEach(function (e) { W.addEventListener(e, function () { cham = true; }, { passive: true, once: true }); });
    [300, 900, 1800, 3000, 4500].forEach(function (ms) { setTimeout(function () { if (!cham) W.scrollTo(0, 0); }, ms); });
  }
  var sl = W.VM && W.VM.setLang;
  if (typeof sl === 'function') W.VM.setLang = function () { var r = sl.apply(this, arguments); setTimeout(dat, 50); return r; };
})();
