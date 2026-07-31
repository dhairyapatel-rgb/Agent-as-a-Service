/* ============================================================
   IndiaNIC Design System — gallery interaction
   ----------------------------------------------------------
   - The manifest of preview cards (grouped by section)
   - Iframe theme broadcast (parent ⇆ child)
   - A tiny markdown → HTML renderer for the fact sheets
   - Fact-sheet routing + sticky rail
   ============================================================ */

/* ── Manifest ─────────────────────────────────────────────
   `lock` = "dark" | "light" | null    locked-mode previews
   `h`    = iframe height in CSS px (width is responsive)
   ──────────────────────────────────────────────────────── */
const PREVIEWS = {
  type: [
    { src: 'preview/type-display.html',      title: 'Display type',        sub: 'Inter Tight 800, -0.035em', h: 280 },
    { src: 'preview/type-body.html',         title: 'Body',                sub: 'Inter 400/500/600',         h: 220 },
    { src: 'preview/type-scale.html',        title: 'Type scale',          sub: 'Fluid clamp() targets',     h: 280 },
    { src: 'preview/type-serif-italic.html', title: 'Serif italic',        sub: 'Fraunces — the counterweight', h: 220 },
    { src: 'preview/type-mono-kicker.html',  title: 'Mono kicker',         sub: 'JetBrains Mono ALL CAPS',   h: 180 },
    { src: 'preview/type-mono-chip.html',    title: 'Tech chip',           sub: 'Bordered mono tag',         h: 180 },
  ],
  colors: [
    { src: 'preview/theme-modes.html',       title: 'Dark / light overview', sub: 'Semantic tokens flip via [data-theme]', h: 360, span: 2 },
    { src: 'preview/theme-tokens.html',      title: 'Theme tokens',         sub: 'Semantic token map', h: 460, span: 2 },
    { src: 'preview/color-flame.html',       title: 'Flame',                sub: 'The brand accent',          h: 220 },
    { src: 'preview/color-ink.html',         title: 'Ink scale',            sub: 'Dark surfaces',             h: 220, lock: 'dark' },
    { src: 'preview/color-ivory.html',       title: 'Ivory scale',          sub: 'Light surfaces',            h: 220, lock: 'light' },
    { src: 'preview/color-fg-on-dark.html',  title: 'Ink on dark',          sub: 'Foreground levels',         h: 280, lock: 'dark' },
    { src: 'preview/color-ai-duo.html',      title: 'AI duo',               sub: 'Violet + cyan, used sparingly', h: 200 },
    { src: 'preview/color-semantic.html',    title: 'Status colours',       sub: 'OK / warn / err',           h: 200 },
  ],
  spacing: [
    { src: 'preview/spacing-scale.html',     title: 'Spacing scale',        sub: '8-pt base, editorial scale', h: 260 },
    { src: 'preview/radii.html',             title: 'Radii',                sub: 'sm 4 → 3xl 24 → pill',      h: 240 },
    { src: 'preview/shadows.html',           title: 'Shadows',              sub: 'Card · mega · flame',       h: 240 },
    { src: 'preview/mesh-grid.html',         title: 'Mesh + noise + glow',  sub: 'Hero texture system',       h: 280 },
  ],
  components: [
    { src: 'preview/btn-flame.html',         title: 'Primary CTA',          sub: 'btn-flame (filled pill)',   h: 220 },
    { src: 'preview/btn-flame-modes.html',   title: 'Buttons — dark & light', sub: 'CTA + ghost + link',      h: 300, span: 2 },
    { src: 'preview/btn-link.html',          title: 'Link CTA',             sub: 'Animated underline',        h: 180 },
    { src: 'preview/service-card.html',      title: 'Service card',         sub: 'Default + hover',           h: 320 },
    { src: 'preview/service-card-modes.html',title: 'Service card — both modes', sub: 'Same construction',    h: 320, span: 2 },
    { src: 'preview/nav-pill.html',          title: 'Nav pill',             sub: 'Default → scrolled pill',   h: 220, lock: 'dark' },
    { src: 'preview/nav-pill-modes.html',    title: 'Nav pill — both modes', sub: 'Translucent chrome',       h: 360, span: 2 },
    { src: 'preview/nav-feature-card.html',  title: 'Mega-menu feature',    sub: 'Tone variants',             h: 260 },
    { src: 'preview/menu-item.html',         title: 'Menu item',            sub: 'Icon + title + desc',       h: 260 },
    { src: 'preview/theme-toggle.html',      title: 'Theme toggle',         sub: 'Pill switch + live preview', h: 380, span: 2 },
    { src: 'preview/faq-row.html',           title: 'FAQ row',              sub: 'Open + closed',             h: 220 },
    { src: 'preview/testimonial-card.html',  title: 'Testimonial card',     sub: 'Italic serif quote',        h: 280 },
    { src: 'preview/stat-block.html',        title: 'Stat block',           sub: 'Big number + label + s',    h: 220 },
    { src: 'preview/avail-dot.html',         title: 'Avail dot',            sub: 'Pulsing flame badge',       h: 180 },
    { src: 'preview/brand-marquee.html',     title: 'Client marquee',       sub: 'Logo loop, 45s linear',     h: 200 },
  ],
  brand: [
    { src: 'preview/logo-marks.html',        title: 'Logo marks',           sub: 'Full + symbol, both surfaces', h: 280 },
    { src: 'preview/icons-lucide.html',      title: 'Lucide icons',         sub: 'Stroke 1.6, no tile',       h: 260 },
    { src: 'preview/social-icons.html',      title: 'Social icons',         sub: 'Monochrome, surface-adaptive', h: 200 },
  ],
};

const FACT_SHEETS = [
  { id: 'voice-and-tone',        title: 'Voice & tone',        path: 'fact-sheets/voice-and-tone.md' },
  { id: 'core-values',           title: 'Core values',         path: 'fact-sheets/core-values.md' },
  { id: 'about-and-numbers',     title: 'About & numbers',     path: 'fact-sheets/about-and-numbers.md' },
  { id: 'services-and-offerings',title: 'Services',            path: 'fact-sheets/services-and-offerings.md' },
  { id: 'industries',            title: 'Industries',          path: 'fact-sheets/industries.md' },
  { id: 'proof-points',          title: 'Proof points',        path: 'fact-sheets/proof-points.md' },
];

/* ── Render preview-card grids ────────────────────────────── */
function makePreviewCard(item, i) {
  const card = document.createElement('div');
  card.className = 'preview-card';
  if (item.span === 2) card.style.gridColumn = 'span 2';

  const frame = document.createElement('div');
  frame.className = 'frame loading';
  frame.style.height = item.h + 'px';
  if (item.lock === 'dark')  frame.classList.add('locked-dark');
  if (item.lock === 'light') frame.classList.add('locked-light');

  if (item.lock) {
    const lock = document.createElement('span');
    lock.className = 'lock';
    lock.textContent = item.lock + '-locked';
    frame.appendChild(lock);
  }

  const iframe = document.createElement('iframe');
  iframe.loading = 'lazy';
  iframe.title = item.title;
  iframe.src = item.src;
  iframe.dataset.lock = item.lock || '';
  iframe.addEventListener('load', () => {
    frame.classList.remove('loading');
    applyThemeTo(iframe, window.indianicTheme.getTheme());
  });
  frame.appendChild(iframe);

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.innerHTML =
    '<div><div class="ttl">' + escapeHtml(item.title) + '</div>' +
    '<div class="sub">' + escapeHtml(item.sub) + '</div></div>' +
    '<div class="num">' + String(i + 1).padStart(2, '0') + '</div>';

  card.appendChild(frame);
  card.appendChild(meta);
  return card;
}

function renderSection(id, items, cols) {
  const host = document.getElementById('grid-' + id);
  if (!host) return;
  if (cols === 3) host.classList.add('cols-3');
  items.forEach((it, i) => host.appendChild(makePreviewCard(it, i)));
}

/* ── Iframe theme broadcast ───────────────────────────────
   For each preview iframe, set its document.documentElement
   [data-theme] attribute. Iframes are same-origin under
   file:// or any single host, so this works directly. */
function applyThemeTo(iframe, mode) {
  try {
    const lock = iframe.dataset.lock;
    const m = lock ? lock : mode;
    const doc = iframe.contentDocument;
    if (doc && doc.documentElement) {
      doc.documentElement.setAttribute('data-theme', m);
      doc.documentElement.style.colorScheme = m;
    }
  } catch (e) { /* cross-origin iframe — ignore */ }
  // Also postMessage in case the child runs its own theme.js
  try {
    iframe.contentWindow.postMessage({ type: 'indianic-theme', mode: mode }, '*');
  } catch (e) {}
}

function broadcastTheme(mode) {
  document.querySelectorAll('.preview-card iframe').forEach((f) => applyThemeTo(f, mode));
}

/* ── Markdown renderer (no deps) ──────────────────────────
   Handles the subset used in our fact sheets: headings,
   bold, italic, inline code, fenced code, links, lists,
   tables, blockquotes, hr, paragraphs.            */
function renderMarkdown(src) {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;

  function inline(s) {
    // Order matters: code first (so inner markdown isn't reparsed)
    s = s.replace(/`([^`]+)`/g, (_, c) => '<code>' + escapeHtml(c) + '</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }

  function processBlockLine(line) {
    // Inline markdown but DON'T escape — block-level HTML has already been built
    return inline(line);
  }

  while (i < lines.length) {
    const line = lines[i];

    // fenced code
    if (/^```/.test(line)) {
      const lang = line.replace(/^```/, '').trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++; // skip closing fence
      out.push('<pre><code data-lang="' + escapeHtml(lang) + '">' + escapeHtml(buf.join('\n')) + '</code></pre>');
      continue;
    }

    // hr
    if (/^\s*---\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    // headings
    const h = line.match(/^(#{1,6})\s+(.+)$/);
    if (h) {
      const level = h[1].length;
      out.push('<h' + level + '>' + processBlockLine(escapeInline(h[2])) + '</h' + level + '>');
      i++;
      continue;
    }

    // blockquote
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      out.push('<blockquote><p>' + processBlockLine(escapeInline(buf.join(' '))) + '</p></blockquote>');
      continue;
    }

    // table
    if (/^\|.+\|\s*$/.test(line) && i + 1 < lines.length && /^\|[\s\-:|]+\|\s*$/.test(lines[i + 1])) {
      const header = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|.+\|\s*$/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
      let t = '<table><thead><tr>';
      header.forEach((c) => t += '<th>' + processBlockLine(escapeInline(c)) + '</th>');
      t += '</tr></thead><tbody>';
      rows.forEach((r) => {
        t += '<tr>';
        r.forEach((c) => t += '<td>' + processBlockLine(escapeInline(c)) + '</td>');
        t += '</tr>';
      });
      t += '</tbody></table>';
      out.push(t);
      continue;
    }

    // list (ul or ol)
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const isOl = /^\s*\d+\.\s+/.test(line);
      const tag = isOl ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/, ''));
        i++;
      }
      out.push('<' + tag + '>' + items.map((it) => '<li>' + processBlockLine(escapeInline(it)) + '</li>').join('') + '</' + tag + '>');
      continue;
    }

    // blank
    if (/^\s*$/.test(line)) { i++; continue; }

    // paragraph (collect contiguous non-blank, non-special lines)
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|>|```|---|\|.+\||\s*([-*+]|\d+\.)\s+)/.test(lines[i])) {
      para.push(lines[i]);
      i++;
    }
    if (para.length) {
      out.push('<p>' + processBlockLine(escapeInline(para.join(' '))) + '</p>');
    }
  }

  return out.join('\n');
}

function splitRow(line) {
  return line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
// Escape text but preserve already-rendered tags none — used before inline()
function escapeInline(s) {
  return s.replace(/[<>&]/g, (c) => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
}

/* ── Fact-sheet router ────────────────────────────────────── */
async function loadFactSheet(id) {
  const fs = FACT_SHEETS.find((f) => f.id === id);
  const host = document.getElementById('fs-content');
  if (!fs || !host) return;
  host.innerHTML = '<p style="color:var(--fg-dim);font-family:var(--font-mono);font-size:11px;letter-spacing:.1em;">— LOADING ' + fs.title.toUpperCase() + ' …</p>';
  try {
    const res = await fetch(fs.path);
    if (!res.ok) throw new Error('http ' + res.status);
    const md = await res.text();
    host.innerHTML = '<div class="md">' + renderMarkdown(md) + '</div>';
    host.scrollTop = 0;
  } catch (e) {
    host.innerHTML =
      '<div class="md"><h2>Couldn\'t load this fact sheet</h2>' +
      '<p>The browser blocked a local <code>fetch()</code> request — this happens when you open the file directly via <code>file://</code> in Chrome / Edge.</p>' +
      '<p><strong>Two fixes:</strong></p>' +
      '<ul>' +
      '<li>Open <code>fact-sheets/' + fs.id + '.md</code> directly in the file browser (markdown opens fine in any editor or VS Code preview).</li>' +
      '<li>Or serve this folder over <code>http</code>: <code>npx http-server .</code> or <code>python -m http.server</code> from this directory, then open <code>http://localhost:8080/</code>.</li>' +
      '</ul></div>';
  }
  document.querySelectorAll('.fs-rail button').forEach((b) => b.classList.toggle('active', b.dataset.id === id));
  history.replaceState(null, '', '#fs-' + id);
}

function mountFactRail() {
  const rail = document.getElementById('fs-rail');
  if (!rail) return;
  FACT_SHEETS.forEach((fs) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '— ' + fs.title;
    b.dataset.id = fs.id;
    b.addEventListener('click', () => loadFactSheet(fs.id));
    rail.appendChild(b);
  });
}

/* ── Boot ─────────────────────────────────────────────────── */
function boot() {
  // 1. Render preview grids
  renderSection('type',       PREVIEWS.type,       3);
  renderSection('colors',     PREVIEWS.colors,     2);
  renderSection('spacing',    PREVIEWS.spacing,    2);
  renderSection('components', PREVIEWS.components, 2);
  renderSection('brand',      PREVIEWS.brand,      3);

  // 2. Fact sheets
  mountFactRail();
  const hashFs = (location.hash || '').match(/^#fs-([\w-]+)/);
  const initial = hashFs ? hashFs[1] : FACT_SHEETS[0].id;
  loadFactSheet(initial);

  // 3. Theme toggle button (in topnav)
  const toggleBtn = document.getElementById('themeToggle');
  function renderToggle() {
    const t = window.indianicTheme.getTheme();
    const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5z"/></svg>';
    const sun  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>';
    toggleBtn.innerHTML = '<span class="ic">' + (t === 'dark' ? moon : sun) + '</span><span>' + (t === 'dark' ? 'Dark' : 'Light') + '</span>';
  }
  toggleBtn.addEventListener('click', () => window.indianicTheme.toggleTheme());
  window.indianicTheme.onChange((mode) => { renderToggle(); broadcastTheme(mode); });
  renderToggle();
  broadcastTheme(window.indianicTheme.getTheme());

  // 4. Nav active section on scroll
  const sections = ['overview','tokens','components','theme','factsheets'];
  const links = document.querySelectorAll('.topnav .links a');
  function onScroll() {
    let active = sections[0];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 120) active = id;
    }
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + active));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 5. Download menu
  mountDownloadMenu();
}

/* ── Download menu wiring ─────────────────────────────────── */
function mountDownloadMenu() {
  const btn       = document.getElementById('dlBtn');
  const menu      = document.getElementById('dlMenu');
  const promptEl  = document.getElementById('dlPrompt');
  const copyBtn   = document.getElementById('dlCopy');
  const copyLbl   = copyBtn && copyBtn.querySelector('.dl-copy-label');
  const zipLink   = document.getElementById('dlZip');
  if (!btn || !menu || !promptEl || !copyBtn) return;

  // Static design-file URL — do not derive from host
  const DESIGN_URL = 'https://api.anthropic.com/v1/design/h/f_TsqAl19niBD6PdYruAlg';

  // What gets copied is the plain-text command (no HTML)
  function buildPlain() {
    return 'Fetch this design file, read its readme, and implement the relevant aspects of the design. ' + DESIGN_URL;
  }

  // Backdrop so click-outside has a target on desktop too
  let backdrop = document.querySelector('.dl-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'dl-backdrop';
    document.body.appendChild(backdrop);
  }

  // Portal the menu to <body> so it escapes the topnav stacking context.
  // Without this, the backdrop (z-index 150) renders above the topnav
  // (z-index 100) and visually blurs the menu inside it.
  if (menu.parentNode !== document.body) {
    document.body.appendChild(menu);
  }

  function positionMenu() {
    // Mobile: CSS @media handles full-width bottom-sheet positioning.
    if (window.innerWidth <= 900) {
      menu.style.top = '';
      menu.style.right = '';
      return;
    }
    const r = btn.getBoundingClientRect();
    menu.style.top = (r.bottom + 14) + 'px';
    menu.style.right = (window.innerWidth - r.right) + 'px';
  }

  function open() {
    menu.removeAttribute('hidden');
    positionMenu();
    requestAnimationFrame(() => {
      menu.setAttribute('data-open', 'true');
      backdrop.setAttribute('data-open', 'true');
    });
    btn.setAttribute('aria-expanded', 'true');
  }
  function close() {
    menu.setAttribute('data-open', 'false');
    backdrop.setAttribute('data-open', 'false');
    btn.setAttribute('aria-expanded', 'false');
    setTimeout(() => { if (menu.getAttribute('data-open') !== 'true') menu.setAttribute('hidden', ''); }, 240);
  }
  function toggle() { (menu.getAttribute('data-open') === 'true') ? close() : open(); }

  btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', (e) => {
    if (menu.getAttribute('data-open') !== 'true') return;
    if (menu.contains(e.target) || btn.contains(e.target)) return;
    close();
  });
  // Keep position correct on resize / scroll while menu is open
  window.addEventListener('resize', () => { if (menu.getAttribute('data-open') === 'true') positionMenu(); });
  window.addEventListener('scroll', () => { if (menu.getAttribute('data-open') === 'true') positionMenu(); }, { passive: true });

  // Copy
  copyBtn.addEventListener('click', async () => {
    const text = buildPlain();
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      }
    } catch (e) { ok = false; }
    copyBtn.classList.add('copied');
    if (copyLbl) copyLbl.textContent = ok ? 'Copied' : 'Press ⌘C';
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      if (copyLbl) copyLbl.textContent = 'Copy command';
    }, 1800);
  });

  // Zip link — if the file isn't present at file:// time the browser
  // will 404; that's fine, it tells the user something is missing.
  if (zipLink) {
    zipLink.addEventListener('click', () => close());
  }
}

function escapeHtmlPlain(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
