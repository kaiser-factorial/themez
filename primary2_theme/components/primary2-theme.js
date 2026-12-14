/* ============================================================
   PRIMARY2 THEME — optional behaviour (no dependencies)
   ============================================================
   The stylesheet works without this file. This adds:
     · theme switching   Primary2.setTheme('primary2dark' | 'primary2light'),
                         Primary2.toggleTheme(), Primary2.getTheme()
                         buttons:  <button data-p2-theme="primary2dark">  (sets)
                                   <button data-p2-theme-toggle>           (flips)
                         The choice is remembered in localStorage and falls back
                         to the OS preference. To avoid a flash of the wrong
                         ground, paste the three-line snippet from the README
                         into <head> before the stylesheet.
     · [data-p2-open="#id"] / [data-p2-close]   dialogs, scrims, sheets
     · tabs, single-choice groups, toggles, steppers, ranges, menus, infotips,
       pull-tab drawers (with grip), resize dividers, pagination, rating.
   Everything is delegated from document, so markup added later just works.
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'primary2-theme', LIGHT = 'primary2light', DARK = 'primary2dark';
  var root = document.documentElement;

  /* ---------- theme ---------- */
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage is optional */ } }
  function system() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? DARK : LIGHT; }
  function valid(t) { return t === LIGHT || t === DARK; }
  function getTheme() { var t = root.getAttribute('data-theme'); return valid(t) ? t : system(); }
  function paint(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === DARK ? '#000000' : '#FAFAFA');
    [].forEach.call(document.querySelectorAll('[data-p2-theme]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-p2-theme') === theme));
    });
    [].forEach.call(document.querySelectorAll('[data-p2-theme-toggle]'), function (b) {
      b.setAttribute('aria-pressed', String(theme === DARK));
    });
  }
  function setTheme(theme, remember) {
    if (!valid(theme)) return;
    paint(theme);
    if (remember !== false) write(theme);
    document.dispatchEvent(new CustomEvent('primary2:theme', { detail: { theme: theme } }));
  }
  function toggleTheme() { setTheme(getTheme() === DARK ? LIGHT : DARK); }
  var saved = read();
  paint(valid(saved) ? saved : (valid(root.getAttribute('data-theme')) ? root.getAttribute('data-theme') : system()));
  if (window.matchMedia) {
    var mq = matchMedia('(prefers-color-scheme: dark)');
    var follow = function () { if (!valid(read())) paint(system()); };
    if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
  }
  window.Primary2 = { setTheme: setTheme, getTheme: getTheme, toggleTheme: toggleTheme };

  /* ---------- helpers ---------- */
  function $(sel, from) { return (from || document).querySelector(sel); }
  function all(sel, from) { return [].slice.call((from || document).querySelectorAll(sel)); }
  var openers = new WeakMap();

  function show(el, opener) {
    if (!el) return;
    if (el.tagName === 'DIALOG') { if (!el.open) el.showModal(); }
    else { el.hidden = false; }
    if (opener) openers.set(el, opener);
    var focus = $('[data-p2-autofocus]', el) || $('button, [href], input, select, textarea', el);
    if (focus && el.tagName !== 'DIALOG') focus.focus({ preventScroll: true });
  }
  function hide(el) {
    if (!el) return;
    if (el.tagName === 'DIALOG') { if (el.open) el.close(); }
    else { el.hidden = true; }
    var o = openers.get(el);
    if (o && document.contains(o)) o.focus({ preventScroll: true });
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;

    var th = t.closest('[data-p2-theme]');
    if (th) { setTheme(th.getAttribute('data-p2-theme')); return; }
    if (t.closest('[data-p2-theme-toggle]')) { toggleTheme(); return; }

    var op = t.closest('[data-p2-open]');
    if (op) { show($(op.getAttribute('data-p2-open')), op); return; }
    if (t.closest('[data-p2-close]')) { hide(t.closest('dialog, .p2-scrim, .p2-sheet, .p2-banner')); return; }
    // click on the scrim itself, or on a <dialog>'s backdrop
    if (t.classList.contains('p2-scrim')) { hide(t); return; }
    if (t.tagName === 'DIALOG' && t.classList.contains('p2-dialog')) {
      var r = t.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) hide(t);
    }

    // toast dismiss
    var dis = t.closest('.p2-toast-dismiss');
    if (dis) {
      var toast = dis.closest('.p2-toast');
      toast.classList.add('p2-toast-out');
      toast.addEventListener('animationend', function () { toast.remove(); }, { once: true });
      return;
    }

    // tabs
    var tab = t.closest('.p2-tab[role="tab"]');
    if (tab) { selectTab(tab); return; }

    // single-choice group: <div data-p2-single="aria-pressed | aria-selected | aria-checked | aria-current">
    // Buttons marked data-p2-skip (prev/next, say) are ignored.
    var grp = t.closest('[data-p2-single]');
    if (grp) {
      var sel = 'button:not([data-p2-skip]), [role="button"]:not([data-p2-skip])';
      var b = t.closest(sel);
      if (b && grp.contains(b) && !b.disabled) {
        var attr = grp.getAttribute('data-p2-single') || 'aria-pressed';
        all(sel, grp).forEach(function (x) {
          if (attr === 'aria-current') {
            if (x === b) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
          } else {
            x.setAttribute(attr, String(x === b));
          }
        });
      }
    }

    // independent toggle
    var tg = t.closest('[data-p2-toggle]');
    if (tg) tg.setAttribute('aria-pressed', String(tg.getAttribute('aria-pressed') !== 'true'));

    // stepper
    var st = t.closest('.p2-stepper > button[data-step]');
    if (st) {
      var f = $('input, output', st.parentNode), d = Number(st.getAttribute('data-step'));
      var min = f.getAttribute('min'), max = f.getAttribute('max');
      var v = (Number(f.value != null && f.value !== '' ? f.value : f.textContent) || 0) + d;
      if (min !== null) v = Math.max(Number(min), v);
      if (max !== null) v = Math.min(Number(max), v);
      if ('value' in f) f.value = v; else f.textContent = v;
      f.dispatchEvent(new Event('input', { bubbles: true }));
      syncStepper(st.parentNode);
    }

    // menu
    var mb = t.closest('[data-p2-menu]');
    if (mb) {
      var menu = mb.parentNode.querySelector('.p2-menu');
      var willOpen = menu.hidden;
      closeMenus();
      menu.hidden = !willOpen;
      mb.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) { var first = $('.p2-menu-item:not([disabled])', menu); if (first) first.focus(); }
      return;
    }
    if (t.closest('.p2-menu-item')) closeMenus(true);
    else if (!t.closest('.p2-menu')) closeMenus();

    // infotip: click pins it open
    var ib = t.closest('.p2-infotip-btn');
    if (ib) { var wrap = ib.parentNode; var was = wrap.hasAttribute('data-open'); closeTips(); if (!was) wrap.setAttribute('data-open', ''); ib.setAttribute('aria-expanded', String(!was)); e.preventDefault(); e.stopPropagation(); return; }
    if (!t.closest('.p2-infotip-pop')) closeTips();

    // drawers
    var dt = t.closest('.p2-drawer-tab');
    if (dt) {
      var open = dt.getAttribute('aria-expanded') !== 'true';
      dt.setAttribute('aria-expanded', String(open));
      var panel = document.getElementById(dt.getAttribute('aria-controls'));
      if (panel) panel.hidden = !open;
    }

    // rating: choosing one locks the other
    var rate = t.closest('.p2-rate');
    if (rate && !rate.disabled) {
      var siblings = all('.p2-rate', rate.parentNode);
      siblings.forEach(function (x) { x.setAttribute('aria-pressed', String(x === rate)); x.disabled = true; });
    }
  });

  function closeMenus(refocus) {
    all('.p2-menu-anchor').forEach(function (a) {
      var m = $('.p2-menu', a), b = $('[data-p2-menu]', a);
      if (m && !m.hidden) { m.hidden = true; if (b) { b.setAttribute('aria-expanded', 'false'); if (refocus) b.focus(); } }
    });
  }
  function closeTips() {
    all('.p2-infotip[data-open]').forEach(function (w) { w.removeAttribute('data-open'); var b = $('.p2-infotip-btn', w); if (b) b.setAttribute('aria-expanded', 'false'); });
  }
  function syncStepper(s) {
    var f = $('input, output', s); var minus = $('[data-step^="-"]', s), plus = $('[data-step]:not([data-step^="-"])', s);
    var v = Number('value' in f && f.value !== '' ? f.value : f.textContent);
    if (minus && f.getAttribute('min') !== null) minus.disabled = v <= Number(f.getAttribute('min'));
    if (plus && f.getAttribute('max') !== null) plus.disabled = v >= Number(f.getAttribute('max'));
  }

  /* ---------- tabs ---------- */
  function selectTab(tab) {
    var list = tab.closest('[role="tablist"]');
    all('[role="tab"]', list).forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      var p = document.getElementById(x.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
  }

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    var t = e.target instanceof Element ? e.target : null;
    if (e.key === 'Escape') {
      var layer = all('.p2-scrim:not([hidden]), .p2-sheet:not([hidden])').pop();
      if (layer) { hide(layer); e.stopPropagation(); }
      closeMenus(true); closeTips();
      var dr = t && t.closest('.p2-drawer');
      if (dr) { var tabBtn = $('.p2-drawer-tab', dr); if (tabBtn && tabBtn.getAttribute('aria-expanded') === 'true') { tabBtn.click(); tabBtn.focus(); } }
    }
    if (!t) return;
    // roving arrows in tablists
    if (t.matches('[role="tab"]') && /^Arrow(Left|Right)$|^Home$|^End$/.test(e.key)) {
      var tabs = all('[role="tab"]', t.closest('[role="tablist"]')), i = tabs.indexOf(t);
      var n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[n].focus(); selectTab(tabs[n]); e.preventDefault();
    }
    // menus
    if (t.closest('.p2-menu') && /^Arrow(Up|Down)$/.test(e.key)) {
      var items = all('.p2-menu-item:not([disabled])', t.closest('.p2-menu')), j = items.indexOf(t);
      items[(j + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus(); e.preventDefault();
    }
    // dividers + grips respond to arrows
    if (t.matches('.p2-divider[role="separator"]')) nudgeDivider(t, e);
    if (t.matches('.p2-grip[role="slider"]')) nudgeGrip(t, e);
  });

  /* ---------- range fill ---------- */
  function syncRange(r) {
    var min = Number(r.min || 0), max = Number(r.max || 100);
    r.style.setProperty('--pct', max === min ? 0 : ((Number(r.value) - min) / (max - min)) * 100);
  }
  document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('.p2-range')) syncRange(e.target); });

  /* ---------- resize divider: <div class="p2-divider" role="separator" data-p2-resizes="#el" …> ---------- */
  var drag = null;
  function dividerTarget(d) { return document.querySelector(d.getAttribute('data-p2-resizes')); }
  function setWidth(d, w) {
    var el = dividerTarget(d); if (!el) return;
    var min = Number(d.getAttribute('aria-valuemin') || 160), max = Number(d.getAttribute('aria-valuemax') || 640);
    w = Math.max(min, Math.min(max, Math.round(w)));
    el.style.width = w + 'px';
    d.setAttribute('aria-valuenow', w); d.setAttribute('aria-valuetext', w + ' pixels');
  }
  function nudgeDivider(d, e) {
    var el = dividerTarget(d); if (!el) return;
    var w = el.getBoundingClientRect().width, map = { ArrowLeft: w - 16, ArrowRight: w + 16, Home: Number(d.getAttribute('aria-valuemin') || 160), End: Number(d.getAttribute('aria-valuemax') || 640) };
    if (map[e.key] === undefined) return; e.preventDefault(); setWidth(d, map[e.key]);
  }
  document.addEventListener('pointerdown', function (e) {
    var d = e.target.closest && e.target.closest('.p2-divider[data-p2-resizes]');
    if (d && e.button === 0) {
      var el = dividerTarget(d); if (!el) return;
      d.setPointerCapture(e.pointerId); d.setAttribute('data-dragging', '');
      drag = { kind: 'w', d: d, id: e.pointerId, x: e.clientX, w: el.getBoundingClientRect().width };
      return;
    }
    var g = e.target.closest && e.target.closest('.p2-grip[role="slider"]');
    if (g && e.isPrimary && e.button === 0) {
      var host = g.closest('.p2-drawer'), parent = host.offsetParent || host.parentNode;
      g.setPointerCapture(e.pointerId);
      drag = { kind: 'y', g: g, host: host, id: e.pointerId, y: e.clientY, start: host.offsetTop, room: Math.max(1, parent.clientHeight - host.offsetHeight) };
    }
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.kind === 'w') setWidth(drag.d, drag.w + e.clientX - drag.x);
    else setGrip(drag.g, drag.host, (drag.start + e.clientY - drag.y) / drag.room);
  });
  function endDrag(e) { if (drag && drag.id === e.pointerId) { if (drag.d) drag.d.removeAttribute('data-dragging'); drag = null; } }
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  function setGrip(g, host, frac) {
    frac = Math.max(0, Math.min(1, frac));
    host.style.setProperty('--p2-top', (frac * 100) + '%');
    host.style.transform = frac > 0 ? 'translateY(-' + (frac * host.offsetHeight) + 'px)' : '';
    g.setAttribute('aria-valuenow', Math.round(frac * 100)); g.setAttribute('aria-valuetext', Math.round(frac * 100) + '% from the top');
  }
  function nudgeGrip(g, e) {
    var host = g.closest('.p2-drawer'), parent = host.offsetParent || host.parentNode;
    var room = Math.max(1, parent.clientHeight - host.offsetHeight), cur = host.offsetTop / room;
    var map = { ArrowUp: cur - 24 / room, ArrowDown: cur + 24 / room, Home: 0, End: 1 };
    if (map[e.key] === undefined) return; e.preventDefault(); setGrip(g, host, map[e.key]);
  }

  /* ---------- init ---------- */
  function init() {
    all('.p2-range').forEach(syncRange);
    all('.p2-stepper').forEach(syncStepper);
    all('input[data-indeterminate]').forEach(function (i) { i.indeterminate = true; });
    all('.p2-drop').forEach(function (d) {
      ['dragenter', 'dragover'].forEach(function (n) { d.addEventListener(n, function (ev) { ev.preventDefault(); d.setAttribute('data-over', ''); }); });
      ['dragleave', 'drop'].forEach(function (n) { d.addEventListener(n, function (ev) { ev.preventDefault(); d.removeAttribute('data-over'); }); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
