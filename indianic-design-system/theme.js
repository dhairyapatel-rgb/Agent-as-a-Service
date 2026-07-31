/* ============================================================
   IndiaNIC Design System — theme.js
   ------------------------------------------------------------
   Drop-in dark/light helper. ZERO dependencies. Loads in <head>
   to prevent FOUC (flash of unthemed content).

   USAGE — anywhere you've linked `colors_and_type.css`:

     <link rel="stylesheet" href="colors_and_type.css">
     <script src="theme.js"></script>           <!-- inline-blocking -->
     <!-- ...your page... -->
     <script>indianicTheme.mountToggle()</script>   <!-- optional -->

   API (window.indianicTheme):
     getTheme()             → 'dark' | 'light'
     setTheme(mode)         → flip + persist + dispatch event
     toggleTheme()          → flip whatever the current is
     onChange(cb)           → subscribe; cb(mode); returns unsubscribe
     mountToggle(opts?)     → inject a floating pill toggle button
                              opts: { placement: 'br' | 'tr' | 'bl' | 'tl',
                                      el: HTMLElement,    // mount inside, instead of floating
                                      onClick: fn }
     followSystem()         → clear stored choice; follow OS preference

   Resolution order (highest wins):
     1. ?theme=dark | ?theme=light          URL param (sticky for session)
     2. localStorage('indianic-theme')      explicit user choice
     3. prefers-color-scheme                OS preference
     4. 'dark'                              dark-first fallback
   ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'indianic-theme';
  var ATTR = 'data-theme';
  var listeners = [];

  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function writeStored(mode) {
    try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
  }
  function clearStored() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  function readQueryParam() {
    try {
      var u = new URL(window.location.href);
      var v = u.searchParams.get('theme');
      if (v === 'dark' || v === 'light') return v;
    } catch (e) {}
    return null;
  }

  function systemPref() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function resolve() {
    return readQueryParam() || readStored() || systemPref() || 'dark';
  }

  function apply(mode) {
    var root = document.documentElement;
    root.setAttribute(ATTR, mode);
    // Native form / scrollbar colours
    root.style.colorScheme = mode;
  }

  function notify(mode) {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](mode); } catch (e) {}
    }
    try {
      window.dispatchEvent(new CustomEvent('themechange', { detail: { mode: mode } }));
    } catch (e) {}
  }

  // ── Apply IMMEDIATELY (before paint) to avoid FOUC ──
  apply(resolve());

  // ── Follow OS changes when user has not explicitly chosen ──
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)');
    var onMQ = function () {
      if (!readStored() && !readQueryParam()) {
        var m = mq.matches ? 'light' : 'dark';
        apply(m);
        notify(m);
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onMQ);
    else if (mq.addListener) mq.addListener(onMQ);
  }

  // ── Public API ──
  function getTheme() {
    var v = document.documentElement.getAttribute(ATTR);
    return v === 'light' ? 'light' : 'dark';
  }
  function setTheme(mode) {
    if (mode !== 'dark' && mode !== 'light') return;
    apply(mode);
    writeStored(mode);
    notify(mode);
  }
  function toggleTheme() {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }
  function onChange(cb) {
    if (typeof cb !== 'function') return function () {};
    listeners.push(cb);
    return function () {
      var i = listeners.indexOf(cb);
      if (i !== -1) listeners.splice(i, 1);
    };
  }
  function followSystem() {
    clearStored();
    var m = systemPref();
    apply(m);
    notify(m);
  }

  // ── Floating toggle button (opt-in) ──
  var MOON_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5z"/></svg>';
  var SUN_SVG  = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>';

  var STYLE_ID = 'indianic-theme-toggle-styles';
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent =
      '.indianic-theme-toggle{' +
        'position:fixed;z-index:9999;' +
        'display:inline-flex;align-items:center;gap:8px;' +
        'padding:8px 14px;border-radius:9999px;' +
        'font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;' +
        'font-size:10px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;' +
        'background:var(--surface,#0d0d0d);color:var(--fg,#fff);' +
        'border:1px solid var(--border,rgba(255,255,255,.08));' +
        'box-shadow:0 10px 30px -10px rgba(0,0,0,.4);' +
        'cursor:pointer;user-select:none;' +
        'transition:transform .25s cubic-bezier(.2,.8,.2,1),border-color .2s,box-shadow .2s,background-color .3s,color .3s;' +
      '}' +
      '.indianic-theme-toggle--inline{position:static;}' +
      '.indianic-theme-toggle[data-place="br"]{right:16px;bottom:16px;}' +
      '.indianic-theme-toggle[data-place="tr"]{right:16px;top:16px;}' +
      '.indianic-theme-toggle[data-place="bl"]{left:16px;bottom:16px;}' +
      '.indianic-theme-toggle[data-place="tl"]{left:16px;top:16px;}' +
      '.indianic-theme-toggle:hover{border-color:var(--flame,#FF6B1A);transform:translateY(-1px);}' +
      '.indianic-theme-toggle:focus-visible{outline:2px solid var(--flame,#FF6B1A);outline-offset:2px;}' +
      '.indianic-theme-toggle .indianic-theme-toggle__icon{' +
        'display:inline-flex;align-items:center;justify-content:center;' +
        'width:18px;height:18px;border-radius:50%;' +
        'background:var(--flame,#FF6B1A);color:#0A0A0A;' +
      '}';
    document.head.appendChild(s);
  }

  function mountToggle(opts) {
    opts = opts || {};
    injectStyles();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'indianic-theme-toggle';
    btn.setAttribute('aria-label', 'Toggle dark / light mode');
    if (opts.el) {
      btn.classList.add('indianic-theme-toggle--inline');
      opts.el.appendChild(btn);
    } else {
      btn.setAttribute('data-place', opts.placement || 'br');
      document.body.appendChild(btn);
    }
    function render() {
      var t = getTheme();
      var icon = t === 'dark' ? MOON_SVG : SUN_SVG;
      var label = t === 'dark' ? 'Dark' : 'Light';
      btn.innerHTML = '<span class="indianic-theme-toggle__icon">' + icon + '</span><span>' + label + '</span>';
      btn.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    }
    render();
    btn.addEventListener('click', function (e) {
      toggleTheme();
      if (typeof opts.onClick === 'function') opts.onClick(getTheme(), e);
    });
    onChange(render);
    return btn;
  }

  // ── Storage sync across tabs / preview iframes ──
  window.addEventListener('storage', function (e) {
    if (e.key !== STORAGE_KEY || !e.newValue) return;
    if (e.newValue !== getTheme()) {
      apply(e.newValue);
      notify(e.newValue);
    }
  });

  // ── postMessage support so a host frame can flip every iframe at once.
  //     Host sends:  iframe.contentWindow.postMessage({type:'indianic-theme', mode:'light'}, '*')
  window.addEventListener('message', function (e) {
    var d = e && e.data;
    if (!d || d.type !== 'indianic-theme') return;
    if (d.mode === 'dark' || d.mode === 'light') setTheme(d.mode);
  });

  window.indianicTheme = {
    getTheme: getTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    onChange: onChange,
    mountToggle: mountToggle,
    followSystem: followSystem
  };
})();
