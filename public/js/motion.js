/* ==========================================================================
   TWO-TWENTY VOLT RECORDS • ELEGANT MOTION SYSTEM
   - Boot intro (after loader), staggered reveal on tab / sub-tab switch,
     scroll-in reveal, "voltage line" sweep, and soft exit on reload.
   - Self-contained & defensive: never blocks the app, never leaves content hidden.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window) || !('MutationObserver' in window)) return;

  var REVEAL_SELECTOR = [
    '.section-head',
    '.releases-grid > *',
    '.artists-grid > *',
    '.filter-bar',
    '.form-card',
    '.portal-topbar',
    '.admin-kpi-grid > *',
    '.admin-card',
    '.about-grid > *',
    '.division-card',
    '.stats-row > *',
    '.contact-minimal-card',
    '.demo-banner-inner',
    '.footer-col'
  ].join(',');
  var MAX_TARGETS = 48;

  var introDone = false;
  root.classList.add('ttvr-booting');

  // ---------------------------------------------------------------- VOLTAGE LINE
  var volt = document.createElement('div');
  volt.className = 'ttvr-volt';
  volt.setAttribute('aria-hidden', 'true');
  function runVolt() {
    if (!volt.isConnected && document.body) document.body.appendChild(volt);
    volt.classList.remove('run');
    requestAnimationFrame(function () { volt.classList.add('run'); });
  }
  volt.addEventListener('animationend', function () { volt.classList.remove('run'); });

  // ---------------------------------------------------------------- SCROLL / ENTER REVEAL
  function cleanup(el) {
    el.classList.remove('ttvr-rv', 'ttvr-rv-in');
    el.style.removeProperty('--ttvr-d');
  }

  var io = new IntersectionObserver(function (entries) {
    var visible = entries.filter(function (en) { return en.isIntersecting; });
    visible.sort(function (a, b) {
      return (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
    });
    requestAnimationFrame(function () {
      visible.forEach(function (en, i) {
        var el = en.target;
        io.unobserve(el);
        var delay = Math.min(i * 65, 480);
        el.style.setProperty('--ttvr-d', delay + 'ms');
        el.classList.add('ttvr-rv-in');
        setTimeout(function () { cleanup(el); }, 1600 + delay);
      });
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });

  document.addEventListener('animationend', function (e) {
    var el = e.target;
    if (el && el.classList && el.classList.contains('ttvr-rv-in') && e.animationName === 'ttvrRise') cleanup(el);
  }, true);

  function revealIn(scope) {
    if (!scope || !scope.querySelectorAll) return;
    var all = Array.prototype.slice.call(scope.querySelectorAll(REVEAL_SELECTOR));
    // Skip nested targets, hidden elements and anything inside the MV stage (has fixed mini player)
    var targets = all.filter(function (el) {
      if (el.closest('#mvSpotlightSection')) return false;
      if (!el.getClientRects().length) return false;
      var p = el.parentElement;
      while (p && p !== scope) {
        if (p.matches && p.matches(REVEAL_SELECTOR)) return false;
        p = p.parentElement;
      }
      return true;
    }).slice(0, MAX_TARGETS);

    targets.forEach(function (el) {
      io.unobserve(el);
      el.classList.remove('ttvr-rv-in');
      el.classList.add('ttvr-rv');
      io.observe(el);
    });
  }

  // ---------------------------------------------------------------- BOOT INTRO
  function activeScope() {
    return document.querySelector('.tab-panel.active') || document.querySelector('.portal-shell') || document.body;
  }

  function startIntro() {
    if (introDone) return;
    introDone = true;
    requestAnimationFrame(function () {
      root.classList.add('ttvr-intro');
      root.classList.remove('ttvr-booting');
      runVolt();
      revealIn(activeScope());
      var footer = document.querySelector('.site-footer');
      if (footer) revealIn(footer);
      setTimeout(function () { root.classList.remove('ttvr-intro'); }, 1900);
    });
  }

  function watchLoader() {
    var loader = document.getElementById('globalPageLoader');
    if (!loader || !loader.classList.contains('is-active')) { startIntro(); return; }
    var mo = new MutationObserver(function () {
      if (!loader.classList.contains('is-active')) { mo.disconnect(); startIntro(); }
    });
    mo.observe(loader, { attributes: true, attributeFilter: ['class'] });
  }

  // Hard fallback: never leave the page hidden
  setTimeout(startIntro, 6000);

  // ---------------------------------------------------------------- TAB / SUB-TAB SWITCH
  function watchPanels() {
    var panels = document.querySelectorAll('.tab-panel, .subview-panel');
    var mo = new MutationObserver(function (muts) {
      if (!introDone) return;
      muts.forEach(function (m) {
        var el = m.target;
        var wasActive = (m.oldValue || '').split(/\s+/).indexOf('active') !== -1;
        var isActive = el.classList.contains('active');
        if (isActive && !wasActive) {
          if (el.classList.contains('tab-panel')) runVolt();
          requestAnimationFrame(function () { revealIn(el); });
        }
      });
    });
    Array.prototype.forEach.call(panels, function (p) {
      mo.observe(p, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
    });
  }

  // ---------------------------------------------------------------- SOFT EXIT ON RELOAD / LEAVE
  var leaveTimer = null;
  window.addEventListener('beforeunload', function () {
    root.classList.add('ttvr-leaving');
    runVolt();
    clearTimeout(leaveTimer);
    // If navigation is cancelled (mailto:, confirm dialog, etc.), restore the page
    leaveTimer = setTimeout(function () { root.classList.remove('ttvr-leaving'); }, 900);
  });
  window.addEventListener('pageshow', function () {
    root.classList.remove('ttvr-leaving');
  });

  // ---------------------------------------------------------------- APPLE / PS5 CURSOR GYRO PARALLAX
  function initGyroMotion() {
    var hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!hasFinePointer || ('ontouchstart' in window)) { initDeviceGyro(); }
    if (!hasFinePointer) return;
    initPointerGlow();

    root.classList.add('ttvr-gyro-on');
    var tx = 0, ty = 0, cx = 0, cy = 0;
    var htx = 0, hty = 0, hcx = 0, hcy = 0;
    var rafId = 0;

    function tick() {
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      hcx += (htx - hcx) * 0.065;
      hcy += (hty - hcy) * 0.065;
      root.style.setProperty('--gx', cx.toFixed(4));
      root.style.setProperty('--gy', cy.toFixed(4));
      root.style.setProperty('--hx', hcx.toFixed(4));
      root.style.setProperty('--hy', hcy.toFixed(4));
      if (
        Math.abs(tx - cx) > 0.0006 || Math.abs(ty - cy) > 0.0006 ||
        Math.abs(htx - hcx) > 0.0006 || Math.abs(hty - hcy) > 0.0006
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function wakeGyro() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      tx = Math.max(-1, Math.min(1, (e.clientX / w - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2));

      var heroEl = e.target && e.target.closest ? e.target.closest('.hero') : null;
      if (heroEl) {
        var hRect = heroEl.getBoundingClientRect();
        if (hRect.width && hRect.height) {
          htx = Math.max(-1, Math.min(1, ((e.clientX - hRect.left) / hRect.width - 0.5) * 2));
          hty = Math.max(-1, Math.min(1, ((e.clientY - hRect.top) / hRect.height - 0.5) * 2));
        }
      } else {
        htx = 0;
        hty = 0;
      }
      wakeGyro();
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      tx = 0;
      ty = 0;
      htx = 0;
      hty = 0;
      wakeGyro();
    });

    // Smooth rAF-lerped 3D perspective card tilt (no choppy CSS zone snapping)
    var TILT_SEL = '.uiv-phantom-card, .division-card, .stat-box, .mv-dock-grid .mv-card, .admin-kpi';
    var activeCard = null;
    var cardStates = new WeakMap();
    var activeCards = new Set();
    var cardRafId = 0;

    function tickCards() {
      activeCards.forEach(function (card) {
        var st = cardStates.get(card);
        if (!st) { activeCards.delete(card); return; }
        st.rx += (st.trx - st.rx) * 0.14;
        st.ry += (st.try - st.ry) * 0.14;
        card.style.setProperty('--rx', st.rx.toFixed(2) + 'deg');
        card.style.setProperty('--ry', st.ry.toFixed(2) + 'deg');
        if (!st.hover && Math.abs(st.rx) < 0.03 && Math.abs(st.ry) < 0.03) {
          card.classList.remove('ttvr-tilting');
          card.style.removeProperty('--rx');
          card.style.removeProperty('--ry');
          activeCards.delete(card);
        }
      });
      if (activeCards.size > 0) {
        cardRafId = requestAnimationFrame(tickCards);
      } else {
        cardRafId = 0;
      }
    }

    function wakeCards() {
      if (!cardRafId && activeCards.size > 0) cardRafId = requestAnimationFrame(tickCards);
    }

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var card = e.target && e.target.closest ? e.target.closest(TILT_SEL) : null;
      if (activeCard && activeCard !== card) {
        var prevSt = cardStates.get(activeCard);
        if (prevSt) { prevSt.hover = false; prevSt.trx = 0; prevSt.try = 0; }
      }
      activeCard = card;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      var py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      var st = cardStates.get(card);
      if (!st) {
        st = { rx: 0, ry: 0, trx: 0, try: 0, hover: true };
        cardStates.set(card, st);
      }
      st.hover = true;
      st.trx = (0.5 - py) * 14;
      st.try = (px - 0.5) * 16;
      card.classList.add('ttvr-tilting');
      card.style.setProperty('--sx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
      activeCards.add(card);
      wakeCards();
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      if (activeCard && (!e.relatedTarget || !activeCard.contains(e.relatedTarget))) {
        var st = cardStates.get(activeCard);
        if (st) { st.hover = false; st.trx = 0; st.try = 0; wakeCards(); }
        activeCard = null;
      }
    }, { passive: true });
  }

  // ---------------------------------------------------------------- APPLE GLASS POINTER GLOW (desktop)
  function initPointerGlow() {
    var GLOW_SEL = '.form-card, .contact-minimal-card, .admin-card, .site-header, .filter-bar, .uiv-social-dock';
    var glowEl = null;
    var pending = null;
    var raf = 0;
    function flush() {
      raf = 0;
      if (!pending) return;
      var el = pending.el;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (pending.x - r.left).toFixed(0) + 'px');
      el.style.setProperty('--my', (pending.y - r.top).toFixed(0) + 'px');
    }
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var el = e.target && e.target.closest ? e.target.closest(GLOW_SEL) : null;
      if (glowEl && glowEl !== el) glowEl.classList.remove('ttvr-glow');
      glowEl = el;
      if (!el) return;
      el.classList.add('ttvr-glow');
      pending = { el: el, x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(flush);
    }, { passive: true });
    document.addEventListener('mouseleave', function () {
      if (glowEl) glowEl.classList.remove('ttvr-glow');
      glowEl = null;
    });
  }

  // ---------------------------------------------------------------- MOBILE DEVICE GYRO PARALLAX
  function initDeviceGyro() {
    if (!('DeviceOrientationEvent' in window)) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, baseB = null, baseG = null, started = false;
    function tick() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      var sx = cx.toFixed(4), sy = cy.toFixed(4);
      root.style.setProperty('--gx', sx);
      root.style.setProperty('--gy', sy);
      root.style.setProperty('--hx', sx);
      root.style.setProperty('--hy', sy);
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
      else raf = 0;
    }
    var gotRealOrient = false;
    function onOrient(e) {
      if (e.beta == null || e.gamma == null) return;
      if (!gotRealOrient && e.beta === 0 && e.gamma === 0) return;
      gotRealOrient = true;
      if (!started) { started = true; root.classList.add('ttvr-gyro-device'); }
      if (baseB === null) { baseB = e.beta; baseG = e.gamma; }
      var dg = e.gamma - baseG;
      var db = e.beta - baseB;
      if (Math.abs(dg) > 80) { baseG = e.gamma; dg = 0; }
      if (Math.abs(db) > 80) { baseB = e.beta; db = 0; }
      baseB += db * 0.003;
      baseG += dg * 0.003;
      tx = Math.max(-1, Math.min(1, dg / 16));
      ty = Math.max(-1, Math.min(1, db / 16));
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function onMotion(e) {
      if (gotRealOrient) return;
      var ag = e.accelerationIncludingGravity;
      if (!ag || ag.x == null || ag.y == null) return;
      if (ag.x === 0 && ag.y === 0) return;
      if (!started) { started = true; root.classList.add('ttvr-gyro-device'); }
      var gx = -ag.x;
      var gy = ag.y;
      if (baseB === null) { baseB = gy; baseG = gx; }
      var dg = gx - baseG;
      var db = gy - baseB;
      baseB += db * 0.004;
      baseG += dg * 0.004;
      tx = Math.max(-1, Math.min(1, dg / 4.2));
      ty = Math.max(-1, Math.min(1, db / 4.2));
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function listen() {
      window.addEventListener('deviceorientation', onOrient, { passive: true });
      window.addEventListener('deviceorientationabsolute', onOrient, { passive: true });
      window.addEventListener('devicemotion', onMotion, { passive: true });
    }
    var DOE = window.DeviceOrientationEvent;
    if (typeof DOE.requestPermission === 'function') {
      // iOS Safari: try direct request first, then fall back to first touch gesture (no extra button)
      try {
        if (localStorage.getItem('ttvr_gyro_denied') === '1' || sessionStorage.getItem('ttvr_gyro_denied') === '1') return;
      } catch {}
      var asked = false;
      var handlePerm = function (s) {
        if (s === 'granted') {
          asked = true;
          listen();
        } else if (s === 'denied') {
          try {
            localStorage.setItem('ttvr_gyro_denied', '1');
            sessionStorage.setItem('ttvr_gyro_denied', '1');
          } catch {}
        }
      };
      var ask = function () {
        if (asked) return;
        asked = true;
        document.removeEventListener('touchend', ask);
        document.removeEventListener('click', ask);
        DOE.requestPermission().then(handlePerm).catch(function () {});
      };
      DOE.requestPermission().then(handlePerm).catch(function () {
        document.addEventListener('touchend', ask, { passive: true, once: true });
        document.addEventListener('click', ask, { passive: true, once: true });
      });
    } else {
      listen();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { tx = 0; ty = 0; baseB = null; }
    });
  }

  // ---------------------------------------------------------------- APPLE EDGE BLUR VIGNETTE
  function initEdgeBlur() {
    if (!document.body || document.querySelector('.ttvr-edge')) return;
    ['ttvr-edge ttvr-edge-b', 'ttvr-edge ttvr-edge-l', 'ttvr-edge ttvr-edge-r'].forEach(function (c) {
      var d = document.createElement('div');
      d.className = c;
      d.setAttribute('aria-hidden', 'true');
      document.body.appendChild(d);
    });
  }

  function init() {
    watchLoader();
    watchPanels();
    initGyroMotion();
    initEdgeBlur();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
