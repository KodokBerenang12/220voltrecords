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
    if (!hasFinePointer) return;

    root.classList.add('ttvr-gyro-on');
    var tx = 0, ty = 0, cx = 0, cy = 0, rafId = 0;

    function tick() {
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      root.style.setProperty('--gx', cx.toFixed(4));
      root.style.setProperty('--gy', cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.0006 || Math.abs(ty - cy) > 0.0006) {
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
      wakeGyro();
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      tx = 0;
      ty = 0;
      wakeGyro();
    });

    // Subtle Apple-TV / PS5 local card 3D tilt + specular sheen
    var TILT_SEL = '.uiv-phantom-card, .division-card, .stat-box, .mv-dock-grid .mv-card, .admin-kpi';
    var activeCard = null;

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var card = e.target && e.target.closest ? e.target.closest(TILT_SEL) : null;
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove('ttvr-tilting');
        activeCard.style.removeProperty('--rx');
        activeCard.style.removeProperty('--ry');
      }
      activeCard = card;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      var py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      var rx = ((0.5 - py) * 6.5).toFixed(2) + 'deg';
      var ry = ((px - 0.5) * 7.5).toFixed(2) + 'deg';
      card.classList.add('ttvr-tilting');
      card.style.setProperty('--rx', rx);
      card.style.setProperty('--ry', ry);
      card.style.setProperty('--sx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      if (activeCard && (!e.relatedTarget || !activeCard.contains(e.relatedTarget))) {
        activeCard.classList.remove('ttvr-tilting');
        activeCard.style.removeProperty('--rx');
        activeCard.style.removeProperty('--ry');
        activeCard = null;
      }
    }, { passive: true });
  }

  function init() {
    watchLoader();
    watchPanels();
    initGyroMotion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
