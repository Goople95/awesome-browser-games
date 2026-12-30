// The README of a game whose page is on GitHub Pages, and three similar games on hover (docs/adr/0006). The README is asked
// from GitHub by the visitor's browser and nothing is stored on our side. It is a stranger's text, so it goes into a frame
// that cannot run scripts or send forms (sandbox without allow-scripts) and may load only pictures and video (its own CSP),
// on top of GitHub's own cleaning.
// gel:no-site-chrome the HTML here is the inside of a frame in a box, not a page of the site

/** 'owner/name' for a game served by GitHub Pages, else ''. Any other address does not say where its code is. */
export function repoOf(game) {
  const { hostname, pathname } = new URL(game.url);
  const owner = /^([a-z0-9-]+)\.github\.io$/i.exec(hostname)?.[1];
  if (!owner) return '';
  const name = pathname.split('/')[1] || '';
  return `${owner}/${/^[\w.-]+$/.test(name) && !/\.html?$/i.test(name) ? name : hostname}`;
}

const full = (u, base) => {
  if (!u || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(u)) return u;
  try { return new URL(u.replace(/^\//, ''), base).href; } catch { return u; }
};
// "a.png 1x, b.png 2x": only the address of each choice changes.
const each = (set, fix) => set.split(/,\s+/).map((c) => { const [u, ...how] = c.trim().split(/\s+/); return [fix(u), ...how].join(' '); }).join(', ');
const clean = (html, repo) => {
  const d = new DOMParser().parseFromString(html, 'text/html');
  const home = `https://github.com/${repo}`;
  // The README may sit in .github/ or docs/: its links start from its own folder.
  const dir = (d.querySelector('[data-path]')?.getAttribute('data-path') || '').replace(/[^/]*$/, '');
  const rel = (u, kind) => full(u, `${home}/${kind}/HEAD/${u?.startsWith('/') ? '' : dir}`);
  d.querySelectorAll('script,style,link,meta,base,iframe,frame,object,embed,form').forEach((e) => e.remove());
  for (const e of d.querySelectorAll('*')) for (const a of [...e.attributes]) if (/^on/i.test(a.name)) e.removeAttribute(a.name);
  for (const e of d.querySelectorAll('img[src],source[src],video[src]')) e.setAttribute('src', rel(e.getAttribute('src'), 'raw'));
  for (const e of d.querySelectorAll('source[srcset],img[srcset]')) e.setAttribute('srcset', each(e.getAttribute('srcset'), (u) => rel(u, 'raw')));
  for (const e of d.querySelectorAll('a[href]')) {
    const h = e.getAttribute('href');
    e.setAttribute('href', h.startsWith('#') ? home + h : rel(h, 'blob'));
    e.setAttribute('target', '_blank');
    e.setAttribute('rel', 'nofollow noopener noreferrer ugc');
  }
  return d.body.innerHTML;
};

let box = null;
let now = '';
const had = new Map();

function frame(html, repo) {
  const f = document.createElement('iframe');
  f.title = `README · ${repo}`;
  f.setAttribute('sandbox', 'allow-popups allow-popups-to-escape-sandbox');
  f.setAttribute('referrerpolicy', 'no-referrer');
  const c = getComputedStyle(box);
  const css = `body{margin:0;padding:0 20px 20px;background:${c.backgroundColor};color:${c.color};font:14px/1.65 system-ui,sans-serif;overflow-wrap:break-word}a{color:inherit}img,video{max-width:100%;height:auto}pre{overflow:auto;padding:12px;border:1px solid #8884;border-radius:8px}table{display:block;overflow:auto;border-collapse:collapse}td,th{border:1px solid #8884;padding:6px 10px}blockquote{margin:0;padding-left:14px;border-left:3px solid #8884}.anchor,svg.octicon{display:none}`;
  f.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src https: data:; media-src https:; style-src 'unsafe-inline'"><style>${css}</style><body>${clean(html, repo)}`;
  return f;
}

/** `words` are the box's own texts, in the visitor's language. */
export async function openReadme(game, words) {
  const repo = repoOf(game);
  if (!box) {
    box = document.createElement('dialog');
    box.className = 'reader';
    box.innerHTML = '<div class="head"><h2></h2><a class="pill" rel="nofollow noopener" target="_blank"></a><button type="button" class="pill"></button></div><div class="body"></div>';
    document.body.append(box);
    addEventListener('popstate', () => box.close()); // Back and Forward leave the page the README was about
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); }); // a click beside the box
    box.querySelector('button').addEventListener('click', () => box.close());
  }
  const [title, link, close] = box.querySelector('.head').children;
  const body = box.querySelector('.body');
  now = repo;
  title.textContent = `${game.title} · README`;
  link.href = `https://github.com/${repo}#readme`;
  link.textContent = words.github;
  close.textContent = words.close;
  body.textContent = words.loading;
  box.showModal();
  if (had.has(repo)) return body.replaceChildren(frame(had.get(repo), repo));
  let text;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/readme`, { headers: { Accept: 'application/vnd.github.html+json' } });
    if (!res.ok) throw res.status;
    const html = await res.text();
    had.set(repo, html);
    if (now === repo) body.replaceChildren(frame(html, repo));
    return;
  } catch (status) {
    if (status === 404) text = words.none;
    else if (status === 403 || status === 429) text = words.limited;
    else text = words.failed;
  }
  if (now === repo) body.textContent = text;
}

/**
 * Resting the pointer or the keyboard on a card (`data-game`) shows what `content(id)` returns. Touch screens have no hover
 * and keep "Up next" on the game's page. Returns the function that puts the box away.
 */
export function hover(content) {
  if (!matchMedia('(hover:hover)').matches) return () => {};
  let pop = null, on = null, wait, gone;
  const hide = () => { clearTimeout(wait); clearTimeout(gone); on = null; pop?.remove(); pop = null; };
  // Leaving before the box is up forgets the card, so coming back starts the wait again.
  const later = () => { if (!pop) return hide(); clearTimeout(gone); gone = setTimeout(hide, 200); };
  const show = (at) => {
    if (on !== at || !at.isConnected) return;
    pop = content(at.dataset.game);
    pop.addEventListener('pointerenter', () => clearTimeout(gone));
    pop.addEventListener('pointerleave', later);
    document.body.append(pop);
    const b = at.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    const up = b.bottom + h > innerHeight && b.top - h > 0;
    pop.style.top = `${scrollY + (up ? b.top - h + 6 : b.bottom - 6)}px`;
    pop.style.left = `${scrollX + Math.max(8, Math.min(b.left, document.documentElement.clientWidth - w - 8))}px`;
  };
  const over = (e) => {
    const at = e.target.closest?.('[data-game]');
    if (!at) return;
    clearTimeout(gone);
    if (at === on) return;
    hide();
    on = at;
    wait = setTimeout(() => show(at), 350);
  };
  const out = (e) => {
    if (on && !(e.relatedTarget && (on.contains(e.relatedTarget) || pop?.contains(e.relatedTarget)))) later();
  };
  document.addEventListener('pointerover', over);
  document.addEventListener('pointerout', out);
  document.addEventListener('focusin', (e) => {
    if (pop?.contains(e.target)) return clearTimeout(gone);
    if (e.target.matches(':focus-visible')) over(e);
  });
  document.addEventListener('focusout', out);
  // The box sits at the end of the page, so Tab goes into it from its card and back.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return hide();
    if (e.key !== 'Tab' || !pop || !on) return;
    const inside = [...pop.querySelectorAll('a[href], button')], at = document.activeElement;
    if (!e.shiftKey && at === on) { e.preventDefault(); inside[0].focus(); }
    else if (e.shiftKey && at === inside[0]) { e.preventDefault(); on.focus(); }
    else if (!e.shiftKey && at === inside.at(-1)) on.focus();
  });
  return hide;
}
