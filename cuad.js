/* Pestaña Cuadernillos: enlaces oficiales anclados y hoja de respuestas con calificación.
   Todo se guarda en el navegador de cada persona. */
(() => {
const KEY = 'saberpro-cuadernillos-v1';
const MODN = { lc:'Lectura Crítica', rc:'Razonamiento Cuantitativo', cc:'Competencias Ciudadanas', en:'Inglés' };
const ORDER = ['lc', 'rc', 'cc', 'en'];
let D = { attempts:[], drafts:{}, keys:{}, sizes:{} };
let cur = null; // {c, n, ans, result}

function load(){ try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); D = Object.assign({ attempts:[], drafts:{}, keys:{}, sizes:{} }, d); } catch (e) {} }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} }

function el(tag, attrs, ...kids){
  const n = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k === 'style') n.setAttribute('style', v);
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) n.append(kid.nodeType ? kid : String(kid));
  return n;
}
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const list = () => window.CUADERNILLOS || [];
const byId = id => list().find(c => c.id === id);
const letters = c => (c.letras || 'ABCD').toUpperCase();
const sizeOf = c => D.sizes[c.id] || c.n || 25;
const attemptsOf = id => D.attempts.filter(a => a.cid === id);
const fmtDate = ts => new Date(ts).toLocaleDateString('es-CO', { day:'numeric', month:'short', year:'numeric' });

function root(){ return document.getElementById('v-cuad'); }

function link(url, text, cls){ return el('a', { href:url, target:'_blank', rel:'noopener', class:cls || null, text }); }

/* ---------- inicio de la pestaña ---------- */
function renderHome(){
  const v = root(); v.replaceChildren();
  v.append(el('div', null,
    el('div', { class:'eyebrow', text:'Material oficial del Icfes' }),
    el('h1', { text:'Cuadernillos' }),
    el('p', { class:'muted', style:'margin-top:10px;max-width:62ch', text:'Abre el cuadernillo oficial, responde en la hoja de esta página y al final escribe la clave que trae el mismo PDF. Te califico y guardo tus intentos. Los de Saber 11 y Saber TyT sirven porque evalúan las mismas competencias genéricas.' })));

  const pins = el('div', { class:'card' },
    el('h3', { style:'margin-bottom:8px', text:'📌 Enlaces anclados' }),
    el('div', { class:'row', style:'gap:8px' }, (window.CAJAS || []).map(x => link(x.url, x.titulo, 'btn'))));
  v.append(pins);

  const total = D.attempts.length;
  if (total) {
    const ok = D.attempts.reduce((s, a) => s + a.ok, 0), t = D.attempts.reduce((s, a) => s + a.total, 0);
    v.append(el('div', { class:'stats', style:'grid-template-columns:repeat(3,1fr)' },
      el('div', { class:'stat' }, el('b', { text:String(total) }), el('span', { text:'intentos' })),
      el('div', { class:'stat' }, el('b', { text:pct(ok, t) + '%' }), el('span', { text:'acierto general' })),
      el('div', { class:'stat' }, el('b', { text:String(t) }), el('span', { text:'preguntas calificadas' }))));
  }

  ORDER.forEach(m => {
    const cs = list().filter(c => c.m === m); if (!cs.length) return;
    v.append(el('h2', { style:'margin-top:6px', text:MODN[m] }));
    const grid = el('div', { class:'mods' });
    cs.forEach(c => {
      const at = attemptsOf(c.id), best = at.length ? Math.max(...at.map(a => pct(a.ok, a.total))) : null, draft = D.drafts[c.id];
      grid.append(el('div', { class:'card', style:'display:flex;flex-direction:column;gap:10px' },
        el('div', { class:'row', style:'justify-content:space-between' }, el('span', { class:'chip', text:c.examen }),
          best != null ? el('span', { class:'small', style:'font-weight:700;color:var(--ok)', text:'Mejor: ' + best + '%' }) : null),
        el('h3', { text:c.titulo }),
        c.nota ? el('p', { class:'small muted', text:c.nota }) : null,
        el('p', { class:'small muted', text:sizeOf(c) + ' preguntas · ' + (at.length ? at.length + (at.length === 1 ? ' intento' : ' intentos') : 'sin intentos') }),
        el('div', { class:'row', style:'margin-top:auto' },
          link(c.url, 'Abrir PDF ↗', 'btn'),
          el('button', { class:'btn primary', onclick:() => openSheet(c), text:draft ? 'Continuar hoja' : 'Responder' }),
          at.length ? el('button', { class:'btn ghost', onclick:() => renderHistory(c), text:'Historial' }) : null)));
    });
    v.append(grid);
  });
  v.append(el('p', { class:'small muted', text:'Las preguntas y claves pertenecen al Icfes y se consultan en sus PDF. Esta página solo guarda tus respuestas.' }));
}

/* ---------- hoja de respuestas ---------- */
function openSheet(c){
  const n = sizeOf(c), d = D.drafts[c.id];
  cur = { c, n, ans: d && d.ans && d.ans.length === n ? d.ans.slice() : Array(n).fill(null) };
  renderSheet();
  window.scrollTo(0, 0);
}
function saveDraft(){ D.drafts[cur.c.id] = { ans:cur.ans, ts:Date.now() }; save(); }

function renderSheet(){
  const { c, n } = cur, L = letters(c), v = root(); v.replaceChildren();
  const answered = () => cur.ans.filter(x => x != null).length;
  const counter = el('span', { class:'small muted' });
  const upd = () => counter.textContent = answered() + ' de ' + n + ' respondidas';
  upd();

  const sizeIn = el('input', { type:'number', min:'1', max:'200', value:String(n), style:'width:80px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit' });
  sizeIn.addEventListener('change', () => {
    const k = Math.max(1, Math.min(200, parseInt(sizeIn.value, 10) || n));
    D.sizes[c.id] = k; cur.n = k; cur.ans = Array.from({ length:k }, (_, i) => cur.ans[i] ?? null); saveDraft(); renderSheet();
  });

  v.append(el('div', { class:'row', style:'justify-content:space-between' },
    el('button', { class:'btn ghost', onclick:renderHome, text:'← Cuadernillos' }),
    link(c.url, 'Abrir PDF ↗', 'btn')));
  v.append(el('div', null, el('div', { class:'eyebrow', text:MODN[c.m] + ' · ' + c.examen }), el('h1', { text:c.titulo })));
  v.append(el('div', { class:'card row', style:'justify-content:space-between' },
    el('label', { class:'row small', style:'gap:8px' }, 'Número de preguntas', sizeIn), counter));

  const sheet = el('div', { style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(' + (L.length > 4 ? 300 : 220) + 'px,1fr));gap:6px 18px' });
  for (let i = 0; i < n; i++) {
    const row = el('div', { class:'row', style:'gap:6px;flex-wrap:nowrap;padding:4px 0;border-bottom:1px solid var(--line)' },
      el('b', { class:'mono', style:'width:30px;text-align:right', text:String(i + 1) }));
    [...L].forEach((ch, j) => {
      const b = el('button', { class:'bub', 'aria-pressed':String(cur.ans[i] === j), 'aria-label':'Pregunta ' + (i + 1) + ', opción ' + ch, text:ch,
        style:'width:32px;height:32px;border-radius:50%;border:1.5px solid var(--line);cursor:pointer;font-weight:700;font-size:13px;' + (cur.ans[i] === j ? 'background:var(--ink);color:var(--card);border-color:var(--ink)' : 'background:var(--card)') });
      b.addEventListener('click', () => {
        cur.ans[i] = cur.ans[i] === j ? null : j; saveDraft(); upd();
        row.querySelectorAll('.bub').forEach((x, k) => { const on = cur.ans[i] === k; x.setAttribute('aria-pressed', String(on)); x.style.background = on ? 'var(--ink)' : 'var(--card)'; x.style.color = on ? 'var(--card)' : 'var(--ink)'; x.style.borderColor = on ? 'var(--ink)' : 'var(--line)'; });
      });
      row.append(b);
    });
    sheet.append(row);
  }
  v.append(el('div', { class:'card' }, sheet));

  const keyIn = el('textarea', { rows:'3', placeholder:'Ejemplo: ABDC CBAD… o 1A 2B 3D…', style:'width:100%;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-family:var(--f-mono);text-transform:uppercase' });
  keyIn.value = D.keys[c.id] || '';
  const msg = el('p', { class:'small', style:'color:var(--bad)' });
  v.append(el('div', { class:'card', style:'display:flex;flex-direction:column;gap:10px' },
    el('h3', { text:'Clave de respuestas' }),
    el('p', { class:'small muted', text:'Escríbela tal como aparece al final del PDF. Puedes ponerla seguida o con números. Queda guardada en tu navegador para tus próximos intentos.' }),
    keyIn, msg,
    el('div', { class:'row' },
      el('button', { class:'btn gold', onclick:() => grade(keyIn.value, msg), text:'Calificar' }),
      el('button', { class:'btn ghost', onclick:() => { if (confirm('¿Borrar todas las respuestas de esta hoja?')) { cur.ans = Array(cur.n).fill(null); saveDraft(); renderSheet(); } }, text:'Borrar hoja' }))));
}

function parseKey(txt, L){
  const clean = String(txt).toUpperCase().replace(/\d+\s*[\.\-\)]?\s*/g, ' ');
  return [...clean].filter(ch => L.includes(ch)).map(ch => L.indexOf(ch));
}

function grade(txt, msg){
  const { c, n } = cur, L = letters(c), key = parseKey(txt, L);
  if (!key.length) { msg.textContent = 'No encontré letras válidas en la clave.'; return; }
  if (key.length < n) { msg.textContent = 'La clave tiene ' + key.length + ' respuestas y la hoja ' + n + '. Completa la clave o ajusta el número de preguntas.'; return; }
  D.keys[c.id] = txt;
  const k = key.slice(0, n);
  const res = k.map((a, i) => ({ i, a, y:cur.ans[i], ok:cur.ans[i] === a }));
  const ok = res.filter(r => r.ok).length;
  const att = { id:'a' + Date.now().toString(36), cid:c.id, m:c.m, ts:Date.now(), total:n, ok, blank:res.filter(r => r.y == null).length, ans:cur.ans.slice() };
  D.attempts.unshift(att); D.attempts = D.attempts.slice(0, 300);
  delete D.drafts[c.id]; save();
  renderResult(c, att, res);
}

function renderResult(c, att, res){
  const L = letters(c), v = root(); v.replaceChildren();
  const p = pct(att.ok, att.total);
  v.append(el('div', { class:'row', style:'justify-content:space-between' },
    el('button', { class:'btn ghost', onclick:renderHome, text:'← Cuadernillos' }), link(c.url, 'Abrir PDF ↗', 'btn')));
  v.append(el('div', null, el('div', { class:'eyebrow', text:'Resultado · ' + MODN[c.m] }), el('h1', { text:c.titulo })));
  v.append(el('div', { class:'stats', style:'grid-template-columns:repeat(3,1fr)' },
    el('div', { class:'stat' }, el('b', { text:p + '%' }), el('span', { text:'acierto' })),
    el('div', { class:'stat' }, el('b', { text:att.ok + '/' + att.total }), el('span', { text:'correctas' })),
    el('div', { class:'stat' }, el('b', { text:String(att.blank) }), el('span', { text:'sin responder' }))));
  const wrong = res.filter(r => !r.ok);
  if (wrong.length) {
    v.append(el('div', { class:'card' },
      el('h3', { style:'margin-bottom:6px', text:'Para revisar en el PDF' }),
      el('p', { class:'small muted', style:'margin-bottom:10px', text:'Busca estas preguntas en el cuadernillo y lee por qué la clave es la correcta.' }),
      el('div', { style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px' },
        wrong.map(r => el('div', { style:'padding:8px 10px;border-radius:8px;background:var(--bad-bg)' },
          el('b', { text:'Pregunta ' + (r.i + 1) }),
          el('div', { class:'small', text:'Tú: ' + (r.y == null ? '—' : L[r.y]) + ' · Clave: ' + L[r.a] }))))));
  } else v.append(el('div', { class:'card', style:'background:var(--ok-bg)' }, el('h3', { text:'¡Todas correctas!' })));
  v.append(el('div', { class:'row' },
    el('button', { class:'btn primary', onclick:() => openSheet(c), text:'Intentar de nuevo' }),
    el('button', { class:'btn', onclick:() => renderHistory(c), text:'Ver historial' })));
  window.scrollTo(0, 0);
}

function renderHistory(c){
  const v = root(); v.replaceChildren();
  const at = attemptsOf(c.id);
  v.append(el('button', { class:'btn ghost', style:'align-self:flex-start', onclick:renderHome, text:'← Cuadernillos' }));
  v.append(el('div', null, el('div', { class:'eyebrow', text:'Historial · ' + MODN[c.m] }), el('h1', { text:c.titulo })));
  if (!at.length) { v.append(el('p', { class:'muted', text:'Aún no tienes intentos.' })); return; }
  v.append(el('div', { class:'card', style:'display:flex;flex-direction:column;gap:8px' },
    at.map(a => el('div', { class:'row', style:'justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:6px' },
      el('span', { text:fmtDate(a.ts) }),
      el('span', { class:'mono', text:a.ok + '/' + a.total }),
      el('b', { style:'color:' + (pct(a.ok, a.total) >= 60 ? 'var(--ok)' : 'var(--bad)'), text:pct(a.ok, a.total) + '%' })))));
  v.append(el('div', { class:'row' }, el('button', { class:'btn primary', onclick:() => openSheet(c), text:'Nuevo intento' }),
    el('button', { class:'btn ghost', onclick:() => { if (confirm('¿Borrar el historial de este cuadernillo?')) { D.attempts = D.attempts.filter(a => a.cid !== c.id); save(); renderHome(); } }, text:'Borrar historial' })));
}

const st = document.createElement('style');
st.textContent = '#v-cuad a.btn{text-decoration:none;color:var(--ink)} #v-cuad textarea{min-height:0!important;height:88px}';
document.head.append(st);
load();
document.addEventListener('cuad:show', renderHome);
window.CUAD = { stats: () => D.attempts };
})();
