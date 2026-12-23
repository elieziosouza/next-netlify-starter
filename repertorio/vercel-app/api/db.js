import { get, put } from '@vercel/blob';
import seedGrupo from './_seed.js';

const REPS = {
  grupo: { arq: 'repertorio/db.json', seed: seedGrupo },
  vv: { arq: 'repertorio/voz-e-violao.json', seed: { cifras: {}, config: {}, live: { estado: { ativo: false, id: '', ts: 0 } } } }
};
const memo = {};
const rep = req => { const r = new URL(req.url).searchParams.get('r'); return REPS[r] ? r : 'grupo'; };
const COLS = ['cifras', 'config', 'live'];
const erros = new Map();

const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

async function ler(r, fresco) {
  const m = memo[r] || (memo[r] = { cache: null, etag: '', lidoEm: 0 });
  const { arq, seed } = REPS[r];
  if (!fresco && m.cache && Date.now() - m.lidoEm < 3000) return m.cache;
  try {
    const res = await get(arq, { access: 'private', useCache: false, ifNoneMatch: (!fresco && m.cache && m.etag) || undefined });
    if (!res) { m.cache = structuredClone(seed); m.etag = ''; }
    else if (res.statusCode === 304) { /* sem mudança */ }
    else { m.cache = JSON.parse(await new Response(res.stream).text()); m.etag = res.blob.etag; }
  } catch (e) {
    if (!m.cache) m.cache = structuredClone(seed);
  }
  m.lidoEm = Date.now();
  return m.cache;
}

function pinOk(req) {
  const esperado = String(process.env.CANTOR_PIN || '');
  const dado = String(req.headers.get('x-pin') || '');
  if (!esperado || dado.length !== esperado.length) return false;
  let d = 0; for (let i = 0; i < dado.length; i++) d |= dado.charCodeAt(i) ^ esperado.charCodeAt(i);
  return d === 0;
}

export async function GET(req) {
  // conserto único (será removido): título e tom de "Regras do Amor", a pedido do cantor
  if (new URL(req.url).searchParams.get('conserta') === 'regras1' && rep(req) === 'grupo') {
    const dados = structuredClone(await ler('grupo', true));
    const c = dados.cifras && dados.cifras['regraa-do-amor'];
    dados._migra = dados._migra || {};
    if (!c || dados._migra.regras1) return json({ ja: true });
    c.titulo = 'Regras do Amor';
    c.tom = 'G';
    c.texto = String(c.texto || '').replace(/^Tom: C$/m, 'Tom: G');
    const cat = dados.config && dados.config.ordem && dados.config.ordem.cat && dados.config.ordem.cat['regraa-do-amor'];
    if (cat) cat.t = 'Regras do Amor';
    dados._migra.regras1 = Date.now();
    dados._v = (Number(dados._v) || 0) + 1;
    await put(REPS.grupo.arq, JSON.stringify(dados), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });
    memo.grupo = { cache: dados, etag: '', lidoEm: Date.now() };
    return json({ ok: true, titulo: c.titulo, tom: c.tom, cat: cat ? cat.t : null, cab: (c.texto.match(/^Tom: .*$/m) || [''])[0], desl: c.desl, v: dados._v });
  }
  return json(await ler(rep(req), false));
}

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for') || 'x';
  const e = erros.get(ip) || { n: 0, t: 0 };
  if (e.n >= 8 && Date.now() - e.t < 10 * 60 * 1000) return json({ erro: 'Muitas tentativas. Espere alguns minutos.' }, 429);
  if (!pinOk(req)) {
    erros.set(ip, { n: e.n + 1, t: Date.now() });
    await new Promise(r => setTimeout(r, 600));
    return json({ erro: 'PIN errado' }, 403);
  }
  erros.delete(ip);
  let corpo; try { corpo = await req.json(); } catch { return json({ erro: 'pedido inválido' }, 400); }
  if (corpo.op === 'check') return json({ ok: true });
  const [col, id] = String(corpo.path || '').split('/');
  if (!COLS.includes(col) || !id || id.length > 120) return json({ erro: 'caminho inválido' }, 400);
  const r = rep(req);
  const dados = structuredClone(await ler(r, true));
  dados[col] = dados[col] || {};
  if (corpo.op === 'set') dados[col][id] = corpo.data;
  else if (corpo.op === 'update') dados[col][id] = { ...(dados[col][id] || {}), ...corpo.data };
  else if (corpo.op === 'delete') delete dados[col][id];
  else return json({ erro: 'operação inválida' }, 400);
  dados._v = (Number(dados._v) || 0) + 1;
  const texto = JSON.stringify(dados);
  if (texto.length > 3_000_000) return json({ erro: 'grande demais' }, 413);
  await put(REPS[r].arq, texto, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });
  memo[r] = { cache: dados, etag: '', lidoEm: Date.now() };
  return json({ ok: true, v: dados._v });
}
