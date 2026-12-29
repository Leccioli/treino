'use strict';
{
const D = window.DADOS, CHAVE = 'treino:v1', DIAS = ['A', 'B', 'C', 'D'];
const RPES = ['<5', '5', '5-6', '6', '6-7', '7', '7-8', '8', '8-9', '9', '9-10', '10'];
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => String(n).replace('.', ',');
const lerNum = s => { const n = parseFloat(String(s ?? '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : null; };
const hoje = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const dataBR = s => /^\d{4}-\d\d-\d\d$/.test(s || '') ? s.slice(8) + '/' + s.slice(5, 7) : 'sem data';
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

/* ---------- memória do aparelho ---------- */
let mem = { sessoes: [], corridas: [], rascunhos: {} }, gravou = true;
const limpar = o => ({ sessoes: Array.isArray(o?.sessoes) ? o.sessoes.filter(s => s && DIAS.includes(s.dia) && Number.isInteger(s.ciclo) && Array.isArray(s.itens)) : [],
  corridas: Array.isArray(o?.corridas) ? o.corridas.filter(c => c && c.data && c.km) : [], rascunhos: o?.rascunhos && typeof o.rascunhos === 'object' ? o.rascunhos : {} });
try { mem = limpar(JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch { gravou = false; }
const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(mem)); gravou = true; } catch { gravou = false; } };

/* ---------- dados: o oficial (dados.js) vale mais que o do aparelho ---------- */
const oficial = (c, d) => D.ciclos.find(x => x.n === c)?.sessoes.find(s => s.dia === d);
const local = (c, d) => mem.sessoes.find(s => s.ciclo === c && s.dia === d);
function ciclos() {
  const m = new Map(D.ciclos.map(c => [c.n, { ...c, sessoes: [...c.sessoes] }]));
  for (const s of mem.sessoes) {
    if (oficial(s.ciclo, s.dia)) continue;
    if (!m.has(s.ciclo)) m.set(s.ciclo, { n: s.ciclo, periodo: 'em andamento', sessoes: [] });
    m.get(s.ciclo).sessoes.push({ ...s, local: true });
  }
  return [...m.values()].sort((a, b) => a.n - b.n);
}
const corridas = () => [...D.corridas, ...mem.corridas.filter(c => !D.corridas.some(o => o.data === c.data && o.km === c.km)).map(c => ({ ...c, local: true }))].sort((a, b) => a.data < b.data ? 1 : -1);
const nomeEx = id => D.exercicios[id]?.nome || id;
const RX = /^(?:(\d+(?:\.\d+)?):)?(\d+)(s|m)?(?:@([\d<-]+))?([EDNA])?$/;
const lerSeries = (txt, carga) => String(txt || '').split(/\s+/).map(t => RX.exec(t)).filter(Boolean).map(m => ({ c: m[1] != null ? +m[1] : carga, r: +m[2], u: m[3] || '', rpe: m[4] || '', x: m[5] || '' }));
const cargaTxt = it => { const e = D.exercicios[it.ex]; if (!e || e.tipo !== 'reps' || it.carga == null) return ''; return it.carga === 0 ? 'peso do corpo' : num(it.carga) + ' ' + e.unidade; };
function seriesTxt(it) { return lerSeries(it.series, it.carga).map(s => (s.c != null && s.c !== it.carga ? num(s.c) + ' kg ' : '') + s.r + (s.u ? ' ' + s.u : '') + (s.rpe ? '@' + s.rpe : '') + (s.x ? '\u00a0' + s.x : '')).join(' · '); }
function pontos(id) {
  const tipo = D.exercicios[id].tipo, out = [];
  for (const c of ciclos()) {
    const its = c.sessoes.flatMap(s => s.itens.filter(i => i.ex === id).map(i => ({ ...i, dia: s.dia })));
    if (!its.length) continue;
    const vs = its.flatMap(i => { const l = lerSeries(i.series, i.carga); return tipo === 'reps' ? (l.length ? l.map(x => x.c) : [i.carga]) : l.map(x => x.r); }).filter(v => v != null);
    out.push({ n: c.n, v: vs.length ? Math.max(...vs) : null, its });
  }
  return out;
}
const ultimo = (id, dia) => { for (const c of ciclos().reverse()) for (const s of c.sessoes) if (s.dia === dia && !(s.local && c.n === D.plano.ciclo)) { const i = s.itens.find(x => x.ex === id); if (i) return { n: c.n, i }; } return null; };

/* ---------- treino ---------- */
let dia = null;
const feito = d => oficial(D.plano.ciclo, d) || local(D.plano.ciclo, d);
const cRasc = d => D.plano.ciclo + '-' + d;
const vazia = it => ({ c: it.carga == null || D.exercicios[it.ex].tipo !== 'reps' ? '' : num(it.carga), r: '', rpe: '', x: '' });
function rascunho(d) {
  let r = mem.rascunhos[cRasc(d)];
  if (!r) r = { data: '', obs: '', itens: {} };
  for (const it of D.plano.dias[d].itens) if (!r.itens[it.ex]) {
    const lados = it.lados ? ['E', 'D'] : [''];
    r.itens[it.ex] = { obs: '', s: Array.from({ length: it.series }, () => lados.map(l => ({ ...vazia(it), x: l }))).flat() };
  }
  return r;
}
function vTreino() {
  const P = D.plano;
  if (!dia) dia = DIAS.find(d => mem.rascunhos[cRasc(d)] && !feito(d)) || DIAS.find(d => !feito(d)) || 'A';
  const p = P.dias[dia], ja = feito(dia), todos = DIAS.every(feito);
  app.innerHTML = `<h1>Ciclo ${P.ciclo}</h1><p class="s">${esc(P.estrutura)}</p>
  <div class="dias">${DIAS.map(d => `<button data-dia="${d}" aria-pressed="${d === dia}"><b>${d}</b>${feito(d) ? 'feito' : esc(P.dias[d].curto)}</button>`).join('')}</div>
  ${todos ? `<div class="aviso v"><strong>Ciclo ${P.ciclo} fechado.</strong> <p>Copie o registro na aba Backup e cole no Kiro para montar o próximo.</p></div>` : ''}
  <h2 style="margin-top:0">${dia} · ${esc(p.titulo)}</h2><p class="s">${esc(p.foco)}. Cerca de ${p.min} min.</p>
  ${p.aviso ? `<div class="aviso v">${esc(p.aviso)}</div>` : ''}
  ${ja ? vFeito(ja) : vForm(p)}
  <details><summary>Regras do ciclo ${P.ciclo}</summary><ul>${P.regras.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>`;
}
const vFeito = s => `<div class="aviso"><strong>Dia ${s.dia} registrado em ${dataBR(s.data)}</strong>${s.obs ? `<p>${esc(s.obs)}</p>` : ''}
  ${local(D.plano.ciclo, s.dia) && !oficial(D.plano.ciclo, s.dia) ? '<button class="link" data-editar>Corrigir registro</button>' : ''}</div>${tabela(s)}`;
const tabela = s => `<table><thead><tr><th>Exercício</th><th>Séries</th></tr></thead><tbody>${s.itens.map(i => `<tr><td>${esc(nomeEx(i.ex))}<small>${esc(cargaTxt(i))}</small></td><td>${esc(seriesTxt(i)) || '–'}${i.obs ? `<small>${esc(i.obs)}</small>` : ''}</td></tr>`).join('')}</tbody></table>`;
function vForm(p) {
  const r = rascunho(dia); let corte = false;
  return `<div class="aviso"><strong>Aquecimento, 6 min</strong><p>${esc(p.aquecimento)}</p></div><ol class="ex">${p.itens.map((it, i) => {
    const u = ultimo(it.ex, dia), linha = it.acessorio && !corte ? (corte = true, '<li class="corte">Acessórios: 2 séries, nem uma a mais. Se faltar tempo ou energia, a sessão termina aqui.</li>') : '';
    return `${linha}<li data-ex="${it.ex}"><div class="cab"><strong>${i + 1}. ${esc(nomeEx(it.ex))}</strong><span>${esc(it.cargaTxt)}</span></div>
    <p>${esc(it.dose)}</p>${u ? `<p class="s">Ciclo ${u.n}: ${esc([cargaTxt(u.i), seriesTxt(u.i)].filter(Boolean).join(' · ')) || 'feito, sem séries anotadas'}</p>` : ''}<p class="s">${esc(it.nota)}</p>
    <div class="grade">${vSeries(it, r.itens[it.ex])}</div>
    <div class="acoes"><button data-desc="${it.descanso}">Descanso ${mmss(it.descanso)}</button><button class="link" data-mais>+ série</button></div></li>`;
  }).join('')}</ol>
  <div class="form" style="margin:16px 0"><label>Data<input type="date" id="f-data" value="${esc(r.data || hoje())}"></label>
  <label class="t">Observações<textarea id="f-obs" placeholder="Sono, energia, ajustes de carga, exercício pulado">${esc(r.obs)}</textarea></label></div>
  <p id="msg" role="alert" class="s"></p><button class="p" id="concluir" style="width:100%">Concluir dia ${dia}</button>
  <p class="s">${gravou ? 'O que você digita fica salvo neste aparelho.' : 'Este navegador não está deixando salvar. Copie o registro antes de fechar.'}</p>`;
}
function vSeries(it, q) {
  const e = D.exercicios[it.ex], comCarga = e.tipo === 'reps', tempo = it.ex === 'caminhada' ? 'm' : e.tipo === 'tempo' ? 's' : '', cls = it.lombar ? 'quatro' : comCarga ? '' : 'dois';
  const rot = `<div class="serie t ${cls}"><span></span>${comCarga ? '<span>kg</span>' : ''}<span>${tempo === 's' ? 'segundos' : tempo === 'm' ? 'metros' : 'reps'}</span><span>RPE</span>${it.lombar ? '<span>lombar</span>' : ''}</div>`;
  const nome = nomeEx(it.ex); let n = 0;
  return rot + q.s.map((s, k) => {
    if (!it.lados || s.x === 'E') n++;
    const r = it.lados ? n + s.x : n, al = c => `aria-label="${esc(nome)}, série ${r}, ${c}"`;
    return `<div class="serie ${cls} ${s.r ? 'cheia' : ''}" data-k="${k}"><b>${r}</b>${comCarga ? `<input data-c="c" inputmode="decimal" value="${esc(s.c)}" ${al('carga')}>` : ''}
    <input data-c="r" inputmode="numeric" value="${esc(s.r)}" placeholder="${esc(it.alvo ?? '')}" ${al('repetições')}>
    <select data-c="rpe" ${al('RPE')}><option value=""></option>${RPES.map(x => `<option ${x === s.rpe ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
    ${it.lombar ? `<select data-c="x" ${al('lombar')}><option value=""></option>${['N', 'A'].map(x => `<option ${x === s.x ? 'selected' : ''}>${x}</option>`).join('')}</select>` : ''}</div>`;
  }).join('');
}
function concluir() {
  const r = rascunho(dia), itens = [];
  for (const it of D.plano.dias[dia].itens) {
    const e = D.exercicios[it.ex], un = it.ex === 'caminhada' ? 'm' : e.tipo === 'tempo' ? 's' : '', q = r.itens[it.ex].s.filter(s => lerNum(s.r) > 0);
    if (!q.length) continue;
    const cs = q.map(s => lerNum(s.c)), carga = e.tipo === 'reps' ? Math.max(...cs.map(c => c ?? 0)) : null;
    itens.push({ ex: it.ex, carga, series: q.map((s, k) => (e.tipo === 'reps' && (cs[k] ?? 0) !== carga ? (cs[k] ?? 0) + ':' : '') + Math.round(lerNum(s.r)) + un + (s.rpe ? '@' + s.rpe : '') + (s.x || '')).join(' '), obs: '' });
  }
  const msg = document.getElementById('msg');
  if (!itens.length) { msg.textContent = 'Preencha as reps de pelo menos uma série antes de concluir.'; return; }
  mem.sessoes = mem.sessoes.filter(s => !(s.ciclo === D.plano.ciclo && s.dia === dia));
  mem.sessoes.push({ ciclo: D.plano.ciclo, dia, data: document.getElementById('f-data').value || hoje(), obs: r.obs.trim(), itens });
  delete mem.rascunhos[cRasc(dia)]; gravar(); parar(); desenhar(); scrollTo(0, 0);
}
function editar() {
  const s = local(D.plano.ciclo, dia); if (!s) return;
  delete mem.rascunhos[cRasc(dia)];
  const r = rascunho(dia); r.data = s.data; r.obs = s.obs || '';
  for (const i of s.itens) { const it = D.plano.dias[dia].itens.find(x => x.ex === i.ex); if (!it) continue;
    const l = lerSeries(i.series, i.carga).map(x => ({ c: x.c == null ? '' : num(x.c), r: String(x.r), rpe: x.rpe, x: x.x })), b = r.itens[i.ex].s;
    if (it.lados) for (const x of l) { const v = b.find(y => y.x === x.x && !y.r); v ? Object.assign(v, x) : b.push(x); } else l.forEach((x, k) => b[k] = x); }
  mem.rascunhos[cRasc(dia)] = r; mem.sessoes = mem.sessoes.filter(x => x !== s); gravar(); desenhar();
}

/* ---------- evolução ---------- */
let exSel = null;
const rotulo = id => { const e = D.exercicios[id]; return e.tipo === 'reps' ? 'kg' : e.tipo === 'tempo' ? 's' : 'reps'; };
function vEvolucao() {
  if (exSel) return vDetalhe();
  const cs = ciclos(), total = cs.reduce((n, c) => n + c.sessoes.length, 0), ids = Object.keys(D.exercicios);
  app.innerHTML = `<h1>${total} treinos em ${cs.length} ciclos</h1><p class="s">Maior carga usada em cada ciclo, do primeiro ao mais recente. Toque num exercício para ver todas as séries.</p>
  ${DIAS.map(d => `<h2>${d} · ${esc(D.plano.dias[d].titulo)}</h2>${ids.filter(i => D.exercicios[i].dia[0] === d).map(id => {
    const ps = pontos(id).filter(p => p.v != null); if (!ps.length) return '';
    const mx = Math.max(...ps.map(p => p.v)) || 1, n0 = cs[0].n, nn = Math.max(1, cs.at(-1).n - n0), X = n => 4 + (n - n0) / nn * 76, Y = v => 34 - v / mx * 29;
    return `<button class="ev" data-ev="${id}"><span>${esc(nomeEx(id))}</span><svg viewBox="0 0 84 38" aria-hidden="true"><polyline points="${ps.map(p => X(p.n) + ',' + Y(p.v)).join(' ')}" fill="none" stroke="var(--verde)" stroke-width="2" stroke-linejoin="round"/><circle cx="${X(ps.at(-1).n)}" cy="${Y(ps.at(-1).v)}" r="3.5" fill="var(--verde)"/></svg><i>${num(ps[0].v)} → <b>${num(ps.at(-1).v)}</b> ${rotulo(id)}</i></button>`;
  }).join('')}`).join('')}`;
}
function vDetalhe() {
  const e = D.exercicios[exSel], ps = pontos(exSel);
  app.innerHTML = `<button class="link" data-volta>‹ Todos os exercícios</button><h1>${esc(e.nome)}</h1><p class="s">${e.tipo === 'reps' ? 'Maior carga do ciclo, em ' + esc(e.unidade) : e.tipo === 'tempo' ? 'Maior tempo do ciclo, em segundos' : 'Mais reps numa série, com o peso do corpo'}</p>
  <svg id="graf" role="img" aria-label="Evolução por ciclo; os mesmos valores estão na tabela abaixo"></svg>
  <table><thead><tr><th>Ciclo</th><th>Carga</th><th>Séries (reps@RPE)</th></tr></thead><tbody>${[...ps].reverse().map(p => p.its.map(i => `<tr><td>${p.n}${e.dia.length > 1 ? ' ' + i.dia : ''}</td><td>${esc(cargaTxt(i)) || '–'}</td><td>${esc(seriesTxt(i)) || '–'}${i.obs ? `<small>${esc(i.obs)}</small>` : ''}</td></tr>`).join('')).join('')}</tbody></table>`;
  grafico(ps.filter(p => p.v != null));
}
function grafico(ps) {
  const g = document.getElementById('graf'); if (!g || !ps.length) return;
  const cs = ciclos(), W = g.clientWidth || 340, H = 230, E = 30, R = 18, T = 26, B = 28, n0 = cs[0].n, nn = Math.max(1, cs.at(-1).n - n0);
  const mx = Math.max(...ps.map(p => p.v)) || 1, passo = [1, 2, 5, 10, 20, 25, 50].find(x => mx / x <= 4) || 100, topo = Math.ceil(mx / passo) * passo;
  const X = n => E + 14 + (n - n0) / nn * (W - E - 14 - R), Y = v => H - B - v / topo * (H - T - B); let s = '';
  for (let v = 0; v <= topo; v += passo) s += `<line x1="${E}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--linha)"/><text x="${E - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  for (const c of cs) s += `<text x="${X(c.n)}" y="${H - 8}" text-anchor="middle">${c.n}</text>`;
  s += `<polyline points="${ps.map(p => X(p.n) + ',' + Y(p.v)).join(' ')}" fill="none" stroke="var(--verde)" stroke-width="2" stroke-linejoin="round"/>`;
  let ant = null;
  for (const p of ps) { s += `<circle cx="${X(p.n)}" cy="${Y(p.v)}" r="5" fill="var(--verde)" stroke="var(--fundo)" stroke-width="2"><title>Ciclo ${p.n}: ${num(p.v)} ${rotulo(exSel)}</title></circle>`;
    if (p.v !== ant) s += `<text class="v" x="${X(p.n)}" y="${Y(p.v) - 11}" text-anchor="middle">${num(p.v)}</text>`; ant = p.v; }
  g.setAttribute('viewBox', `0 0 ${W} ${H}`); g.innerHTML = s;
}

/* ---------- corrida ---------- */
function vCorrida() {
  const cs = corridas(), km = cs.reduce((n, c) => n + Number(c.km), 0);
  app.innerHTML = `<h1>${cs.length} corridas, ${num(km.toFixed(1))} km</h1><div class="aviso"><strong>Próxima corrida</strong><ul>${D.plano.corrida.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
  ${cs.map(c => `<div class="corr"><h3>${dataBR(c.data)} · ${num(c.km)} km em ${esc(c.tempo || '–')}</h3><dl>${[['Ritmo', c.ritmo ? c.ritmo + '/km' : '–'], ['FC média', c.fc || '–'], ['Cadência', c.cadencia || '–'], ['Passada', c.passada ? num(c.passada) + ' m' : '–']].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${c.obs ? `<p class="s">${esc(c.obs)}</p>` : ''}${c.local ? `<button class="link" data-apagar="${esc(c.id)}">Apagar</button>` : ''}</div>`).join('')}
  <h2>Registrar corrida</h2><form class="form" id="f-corr"><label>Data<input type="date" name="data" value="${hoje()}" required></label><label>Distância (km)<input name="km" inputmode="decimal" placeholder="5,0" required></label>
  <label>Tempo (min:seg)<input name="tempo" inputmode="text" placeholder="31:44" required></label><label>FC média<input name="fc" inputmode="numeric"></label><label>Cadência<input name="cadencia" inputmode="numeric" placeholder="170"></label><label>Passada (m)<input name="passada" inputmode="decimal"></label>
  <label class="t">Observações<textarea name="obs"></textarea></label><p id="msg" role="alert" class="s t" style="margin:0"></p><button class="p t">Salvar corrida</button></form>`;
}
function salvarCorrida(f) {
  const v = Object.fromEntries(new FormData(f)), km = lerNum(v.km), t = /^(?:(\d+):)?(\d{1,3}):([0-5]\d)$/.exec(v.tempo.trim()), msg = document.getElementById('msg');
  if (!km) return msg.textContent = 'Confira a distância: use só o número, como 5,0.';
  if (!t) return msg.textContent = 'Confira o tempo: use minutos e segundos, como 31:44.';
  const seg = (+(t[1] || 0)) * 3600 + t[2] * 60 + +t[3];
  mem.corridas.push({ id: String(Date.now()), data: v.data || hoje(), km, tempo: v.tempo.trim(), ritmo: mmss(Math.round(seg / km)), fc: lerNum(v.fc), cadencia: lerNum(v.cadencia), passada: lerNum(v.passada), obs: v.obs.trim() });
  gravar(); desenhar(); scrollTo(0, 0);
}

/* ---------- ciclos e backup ---------- */
function vCiclos() {
  const cs = ciclos().reverse();
  app.innerHTML = `<h1>Todos os ciclos</h1><p class="s">Cada ciclo fecha quando os quatro dias são feitos, não pela semana.</p>${cs.map((c, i) => `<details ${i ? '' : 'open'}><summary>Ciclo ${c.n}<small>${esc(c.periodo)}</small></summary>${[...c.sessoes].sort((a, b) => a.dia < b.dia ? -1 : 1).map(s => `<h3 style="margin:16px 0 4px">${s.dia} · ${esc(D.plano.dias[s.dia].titulo)} <small>${dataBR(s.data)}</small></h3>${s.obs ? `<p class="s">${esc(s.obs)}</p>` : ''}${tabela(s)}`).join('')}</details>`).join('')}`;
}
function textoKiro() {
  const n = D.plano.ciclo, ss = mem.sessoes.filter(s => !oficial(s.ciclo, s.dia)).sort((a, b) => a.ciclo - b.ciclo || (a.dia < b.dia ? -1 : 1)), rs = corridas().filter(c => c.local);
  if (!ss.length && !rs.length) return '';
  let t = `REGISTRO DO CICLO ${n}\nNotação: reps@RPE; E/D = lado; N/A = lombar neutra/arredondou.\n`;
  for (const s of ss) { t += `\nCICLO ${s.ciclo} · DIA ${s.dia} · ${s.data}\n` + s.itens.map(i => `- ${nomeEx(i.ex)} [${i.ex}]${i.carga ? ' ' + cargaTxt(i) : ''}: ${i.series}`).join('\n') + '\n';
    const fora = s.ciclo === n ? D.plano.dias[s.dia].itens.filter(i => !s.itens.some(x => x.ex === i.ex)) : []; if (fora.length) t += `Não feito: ${fora.map(i => nomeEx(i.ex)).join(', ')}\n`; if (s.obs) t += `Obs.: ${s.obs}\n`; }
  for (const c of rs) t += `\nCORRIDA · ${c.data}: ${num(c.km)} km em ${c.tempo}, ritmo ${c.ritmo}/km${c.fc ? ', FC média ' + c.fc : ''}${c.cadencia ? ', cadência ' + c.cadencia : ''}${c.passada ? ', passada ' + num(c.passada) + ' m' : ''}${c.obs ? '. ' + c.obs : ''}\n`;
  return t + '\nAtualize o histórico, me diga o que ficou bom, o que ajustar e a progressão de cada exercício.';
}
function vBackup() {
  const t = textoKiro();
  app.innerHTML = `<h1>Levar para o Kiro</h1>${t ? `<p>Copie e cole no Kiro. Ele atualiza o histórico e monta o próximo ciclo.</p><pre id="txt">${esc(t)}</pre><button class="p" id="copiar">Copiar registro</button>` : '<p>Nada novo por aqui. Quando você concluir um dia ou salvar uma corrida, o registro aparece pronto para copiar.</p>'}
  <h2>Cópia de segurança</h2><p>Os registros novos ficam só neste aparelho até entrarem no histórico. Baixe uma cópia de vez em quando, principalmente antes de trocar de celular ou limpar o navegador.</p>
  <div class="linha"><button id="baixar">Baixar cópia</button><button id="restaurar">Restaurar cópia</button><input type="file" id="arq" accept=".json,application/json" hidden></div><p id="msg" role="alert" class="s"></p>
  <p class="s">Histórico atualizado em ${dataBR(D.atualizado)}: ${D.ciclos.length} ciclos.</p>`;
}
async function restaurar(f) {
  const msg = document.getElementById('msg');
  try { const n = limpar(JSON.parse(await f.text())); if (!n.sessoes.length && !n.corridas.length && !Object.keys(n.rascunhos).length) throw 0;
    let q = 0; for (const s of n.sessoes) if (!local(s.ciclo, s.dia)) { mem.sessoes.push(s); q++; }
    for (const c of n.corridas) if (!mem.corridas.some(x => x.id === c.id)) { mem.corridas.push(c); q++; }
    mem.rascunhos = { ...n.rascunhos, ...mem.rascunhos }; gravar(); msg.textContent = q ? `${q} registro(s) restaurado(s).` : 'Tudo o que está na cópia já estava aqui.';
  } catch { msg.textContent = 'Este arquivo não é uma cópia deste app. Escolha o arquivo treino-copia baixado aqui.'; }
}

/* ---------- descanso ---------- */
let fim = 0, tick = 0, som = null; const tb = document.getElementById('timer');
function iniciar(s, nome) { try { som ??= new (window.AudioContext || window.webkitAudioContext)(); som.resume(); } catch { } fim = Date.now() + s * 1000; tb.hidden = false; tb.classList.remove('fim'); document.getElementById('t-nome').textContent = nome; clearInterval(tick); tick = setInterval(passo, 250); passo(); }
function passo() {
  const r = Math.max(0, Math.ceil((fim - Date.now()) / 1000)); document.getElementById('t-num').textContent = mmss(r);
  if (!r) { clearInterval(tick); tb.classList.add('fim'); document.getElementById('t-num').textContent = 'Vai'; try { navigator.vibrate?.([200, 100, 200]); const o = som.createOscillator(), g = som.createGain(); o.connect(g).connect(som.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); o.stop(som.currentTime + .4); } catch { } }
}
function parar() { clearInterval(tick); tb.hidden = true; }
document.getElementById('t-fim').onclick = parar;
document.getElementById('t-mais').onclick = () => iniciar(Math.max(0, Math.ceil((fim - Date.now()) / 1000)) + 30, document.getElementById('t-nome').textContent);

/* ---------- navegação e eventos ---------- */
const VISTAS = { treino: vTreino, evolucao: vEvolucao, corrida: vCorrida, ciclos: vCiclos, backup: vBackup };
const vista = () => VISTAS[location.hash.slice(1)] ? location.hash.slice(1) : 'treino';
function desenhar() { const v = vista(); document.querySelectorAll('#abas a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); VISTAS[v](); }
addEventListener('hashchange', () => { exSel = null; desenhar(); scrollTo(0, 0); });
document.getElementById('abas').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.hash === '#' + vista() && exSel) { exSel = null; desenhar(); } });
let larg = innerWidth; addEventListener('resize', () => { if (innerWidth !== larg) { larg = innerWidth; if (exSel) grafico(pontos(exSel).filter(p => p.v != null)); } });
app.addEventListener('input', e => {
  if (vista() !== 'treino' || feito(dia)) return;
  const r = rascunho(dia), t = e.target, l = t.closest('.serie'), li = t.closest('[data-ex]');
  if (l && li) { r.itens[li.dataset.ex].s[l.dataset.k][t.dataset.c] = t.value; if (t.dataset.c === 'r') l.classList.toggle('cheia', !!t.value); }
  else if (t.id === 'f-obs') r.obs = t.value; else if (t.id === 'f-data') r.data = t.value; else return;
  mem.rascunhos[cRasc(dia)] = r; gravar();
});
app.addEventListener('change', e => { if (e.target.id === 'arq' && e.target.files[0]) restaurar(e.target.files[0]); });
app.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'f-corr') salvarCorrida(e.target); });
app.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, li = b.closest('[data-ex]');
  if (d.dia) { dia = d.dia; desenhar(); }
  else if (d.desc) iniciar(+d.desc, nomeEx(li.dataset.ex));
  else if ('mais' in d) { const it = D.plano.dias[dia].itens.find(x => x.ex === li.dataset.ex), r = rascunho(dia); for (const x of it.lados ? ['E', 'D'] : ['']) r.itens[it.ex].s.push({ ...vazia(it), x }); mem.rascunhos[cRasc(dia)] = r; gravar(); li.querySelector('.grade').innerHTML = vSeries(it, r.itens[it.ex]); }
  else if (b.id === 'concluir') concluir();
  else if ('editar' in d) editar();
  else if (d.ev) { exSel = d.ev; desenhar(); scrollTo(0, 0); }
  else if ('volta' in d) { exSel = null; desenhar(); scrollTo(0, 0); }
  else if (d.apagar) { if (b.dataset.certo) { mem.corridas = mem.corridas.filter(c => c.id !== d.apagar); gravar(); desenhar(); } else { b.dataset.certo = 1; b.textContent = 'Toque de novo para apagar'; } }
  else if (b.id === 'copiar') { try { await navigator.clipboard.writeText(textoKiro()); b.textContent = 'Copiado'; } catch { getSelection().selectAllChildren(document.getElementById('txt')); b.textContent = 'Texto selecionado: copie pelo menu'; } }
  else if (b.id === 'baixar') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(mem, null, 1)], { type: 'application/json' })); a.download = `treino-copia-${hoje()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  else if (b.id === 'restaurar') document.getElementById('arq').click();
});
desenhar();
document.fonts?.ready.then(() => { if (exSel) desenhar(); });
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => { });
navigator.storage?.persist?.().catch(() => { });
}
