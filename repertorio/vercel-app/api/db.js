import { get, put } from '@vercel/blob';
import seed from './_seed.js';

const ARQ = 'repertorio/db.json';
const COLS = ['cifras', 'config', 'live'];
let cache = null, etag = '', lidoEm = 0;
const erros = new Map();

const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

async function ler(fresco) {
  if (!fresco && cache && Date.now() - lidoEm < 3000) return cache;
  try {
    const r = await get(ARQ, { access: 'private', useCache: false, ifNoneMatch: (!fresco && cache && etag) || undefined });
    if (!r) { cache = structuredClone(seed); etag = ''; }
    else if (r.statusCode === 304) { /* sem mudança */ }
    else { cache = JSON.parse(await new Response(r.stream).text()); etag = r.blob.etag; }
  } catch (e) {
    if (!cache) cache = structuredClone(seed);
  }
  lidoEm = Date.now();
  return cache;
}

function pinOk(req) {
  const esperado = String(process.env.CANTOR_PIN || '');
  const dado = String(req.headers.get('x-pin') || '');
  if (!esperado || dado.length !== esperado.length) return false;
  let d = 0; for (let i = 0; i < dado.length; i++) d |= dado.charCodeAt(i) ^ esperado.charCodeAt(i);
  return d === 0;
}

export async function GET() {
  return json(await ler(false));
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
  const dados = structuredClone(await ler(true));
  dados[col] = dados[col] || {};
  if (corpo.op === 'set') dados[col][id] = corpo.data;
  else if (corpo.op === 'update') dados[col][id] = { ...(dados[col][id] || {}), ...corpo.data };
  else if (corpo.op === 'delete') delete dados[col][id];
  else return json({ erro: 'operação inválida' }, 400);
  dados._v = (Number(cache?._v) || Number(dados._v) || 0) + 1;
  const texto = JSON.stringify(dados);
  if (texto.length > 3_000_000) return json({ erro: 'grande demais' }, 413);
  await put(ARQ, texto, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' });
  cache = dados; etag = ''; lidoEm = Date.now();
  return json({ ok: true, v: dados._v });
}
