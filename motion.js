/* ============================================================
   TapCard v3.5 — Motion layer (vanilla, zero dependencies)
   ------------------------------------------------------------
   - Bézier easing tokens + WAAPI spring helpers (Motion-style)
   - FLIP layout transitions (filtering / reorder / search)
   - NumberFlow-style rolling digits
   - Word-by-word reveal (React Bits style)
   - View Transitions wrapper (theme lens circle / language slide)
   - Button loading → success state flow (Animate UI style)
   ============================================================ */
(function () {
  'use strict';

  const EASE = {
    spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
    soft: 'cubic-bezier(0.4, 0, 0.2, 1)'
  };

  const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  const EN_DIGITS = '0123456789';
  let digits = FA_DIGITS;

  function reduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function setLang(lang) { digits = lang === 'fa' ? FA_DIGITS : EN_DIGITS; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---- WAAPI animate wrapper ---- */
  function animate(el, keyframes, options) {
    if (!el || !el.animate || reduced()) return null;
    try {
      return el.animate(keyframes, Object.assign({ duration: 460, easing: EASE.spring, fill: 'backwards' }, options || {}));
    } catch (e) { return null; }
  }

  /* ---- NumberFlow-style rolling digits ---- */
  function digitIndex(ch) {
    const i = digits.indexOf(ch);
    if (i >= 0) return i;
    return '0123456789'.indexOf(ch);
  }
  function nfInner(str) {
    return Array.from(String(str)).map((ch) => {
      const d = digitIndex(ch);
      if (d >= 0) {
        let strip = '';
        for (let k = 0; k < 10; k++) strip += '<span>' + (digits[k] || EN_DIGITS[k]) + '</span>';
        return '<span class="nf-col" aria-hidden="true"><span class="nf-strip" data-d="' + d + '" style="transform:translateY(-' + (d * 10) + '%)">' + strip + '</span></span>';
      }
      if (ch === ' ') return '<span class="nf-sep nf-space" aria-hidden="true">&nbsp;</span>';
      return '<span class="nf-sep" aria-hidden="true">' + esc(ch) + '</span>';
    }).join('');
  }
  function nf(str, cls) {
    return '<span class="nf' + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + esc(str) + '">' + nfInner(str) + '</span>';
  }
  const nfPrev = new WeakMap();
  function nfUpdate(el, str) {
    if (!el) return;
    str = String(str);
    const prev = nfPrev.get(el);
    if (!prev || Array.from(prev).length !== Array.from(str).length) {
      el.innerHTML = nfInner(str);
      el.setAttribute('aria-label', str);
      nfPrev.set(el, str);
      return;
    }
    if (prev === str) { el.setAttribute('aria-label', str); return; }
    el.setAttribute('aria-label', str);
    const strips = el.querySelectorAll('.nf-strip');
    const chars = Array.from(str);
    chars.forEach((ch, i) => {
      const strip = strips[i];
      if (!strip) return;
      const d = digitIndex(ch);
      if (d < 0) return;
      const oldD = parseInt(strip.getAttribute('data-d'), 10);
      if (oldD === d) return;
      strip.setAttribute('data-d', String(d));
      const from = 'translateY(-' + (oldD * 10) + '%)';
      const to = 'translateY(-' + (d * 10) + '%)';
      strip.style.transform = to;
      animate(strip, [{ transform: from }, { transform: to }], { duration: 680, easing: EASE.bounce, fill: 'backwards' });
    });
    nfPrev.set(el, str);
  }

  /* ---- FLIP: First · Last · Invert · Play ---- */
  function capture(container, selector, keyAttr) {
    const map = new Map();
    if (!container) return map;
    container.querySelectorAll(selector).forEach((el) => {
      const k = el.getAttribute(keyAttr || 'data-flip');
      if (k == null) return;
      map.set(k, el.getBoundingClientRect());
    });
    return map;
  }
  function play(container, prev, selector, keyAttr, opts) {
    const o = opts || {};
    if (!container) return;
    container.querySelectorAll(selector).forEach((el, idx) => {
      const k = el.getAttribute(keyAttr || 'data-flip');
      const after = el.getBoundingClientRect();
      const before = prev && prev.get(k);
      const delay = o.stagger ? Math.min(idx * o.stagger, 180) : 0;
      if (before) {
        const dx = before.left - after.left;
        const dy = before.top - after.top;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          animate(el, [{ transform: 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)' }, { transform: 'translate(0px,0px)' }], {
            duration: o.duration || 480, delay: delay, easing: EASE.spring, fill: 'backwards'
          });
        }
      } else if (o.enter !== false) {
        animate(el, [{ opacity: 0, transform: 'translateY(12px) scale(.97)' }, { opacity: 1, transform: 'none' }], {
          duration: o.enterDuration || 380, delay: delay, easing: EASE.spring, fill: 'backwards'
        });
      }
    });
  }

  /* ---- Word reveal ---- */
  function reveal(text, cls) {
    let i = 0;
    return String(text == null ? '' : text).split(/(\s+)/).map((w) => {
      if (!w.trim()) return w;
      return '<span class="rv' + (cls ? ' ' + cls : '') + '" style="--i:' + (i++) + '">' + esc(w) + '</span>';
    }).join('');
  }

  /* ---- View Transitions ---- */
  let vtSeq = 0;
  let vtBusy = false;
  function transition(mutate, opts) {
    const o = opts || {};
    const root = document.documentElement;
    if (!document.startViewTransition || reduced() || vtBusy) {
      mutate();
      return null;
    }
    vtBusy = true;
    const seq = ++vtSeq;
    const done = () => {
      if (seq === vtSeq) {
        vtBusy = false;
        root.removeAttribute('data-vt');
      }
    };
    if (o.mode) root.setAttribute('data-vt', o.mode);
    let t;
    try {
      t = document.startViewTransition(() => { mutate(); });
    } catch (e) {
      vtBusy = false;
      root.removeAttribute('data-vt');
      mutate();
      return null;
    }
    if (o.mode === 'theme' && t.ready && t.ready.then) {
      t.ready.then(() => {
        if (!root.animate) return;
        const vw = window.innerWidth || 390;
        const vh = window.innerHeight || 800;
        const x = o.x != null ? o.x : vw / 2;
        const y = o.y != null ? o.y : 0;
        const r = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
        try {
          root.animate(
            { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] },
            { duration: 640, easing: EASE.spring, pseudoElement: '::view-transition-new(root)' }
          );
        } catch (e) { /* noop */ }
      }).catch(() => {});
    }
    if (t.finished && t.finished.then) t.finished.then(done, done);
    else done();
    setTimeout(done, 1500);
    return t;
  }

  /* ---- Button loading → success flow ---- */
  function buttonFlow(btn, opts) {
    if (!btn) return Promise.resolve();
    const o = opts || {};
    if (btn.getAttribute('data-busy') === '1') return Promise.resolve();
    btn.setAttribute('data-busy', '1');
    btn.classList.remove('is-success');
    btn.classList.add('is-loading');
    btn.setAttribute('aria-busy', 'true');
    return new Promise((resolve) => {
      setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.classList.add('is-success');
        setTimeout(() => {
          btn.classList.remove('is-success');
          btn.removeAttribute('data-busy');
          btn.removeAttribute('aria-busy');
          resolve();
        }, o.successMs != null ? o.successMs : 440);
      }, o.loadingMs != null ? o.loadingMs : 380);
    });
  }

  window.TapMotion = {
    EASE: EASE,
    animate: animate,
    reduced: reduced,
    setLang: setLang,
    nf: nf,
    nfUpdate: nfUpdate,
    capture: capture,
    play: play,
    reveal: reveal,
    transition: transition,
    buttonFlow: buttonFlow
  };
})();
