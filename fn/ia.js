// Netlify Function — ponte entre o painel da Continental Locação e a IA (Anthropic).
// A chave fica só aqui no servidor: Netlify → Project configuration → Environment variables → ANTHROPIC_API_KEY
// Só aceita quem está logado no painel (token do Firebase Auth dos projetos continental-loc / continental-estetica).
const { webcrypto } = require('crypto');
const subtle = webcrypto.subtle;
const PROJETOS = (process.env.FIREBASE_PROJETOS || 'continental-loc,continental-estetica').split(',').map(x => x.trim());
const JWKS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let cache = { t: 0, keys: null };

const resp = (s, o) => ({ statusCode: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, body: JSON.stringify(o) });
const b64u = s => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

async function chaves() {
  if (cache.keys && Date.now() - cache.t < 3600e3) return cache.keys;
  const r = await fetch(JWKS); const j = await r.json();
  cache = { t: Date.now(), keys: j.keys || [] };
  return cache.keys;
}
async function verificar(tok) {
  const p = (tok || '').split('.');
  if (p.length !== 3) throw new Error('token');
  const h = JSON.parse(b64u(p[0]).toString()), pl = JSON.parse(b64u(p[1]).toString());
  if (h.alg !== 'RS256') throw new Error('alg');
  const k = (await chaves()).find(x => x.kid === h.kid);
  if (!k) throw new Error('kid');
  const key = await subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(p[2]), new TextEncoder().encode(p[0] + '.' + p[1]));
  const agora = Date.now() / 1000;
  if (!ok || !PROJETOS.includes(pl.aud) || pl.iss !== 'https://securetoken.google.com/' + pl.aud || !pl.sub || pl.exp < agora || pl.iat > agora + 300) throw new Error('inválido');
  return pl;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return resp(405, { erro: 'Use POST' });
  try { await verificar(((event.headers.authorization || event.headers.Authorization || '').replace(/^Bearer\s+/i, ''))); }
  catch (e) { return resp(401, { erro: 'Entre no painel de novo para usar a Secretária.' }); }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return resp(503, { erro: 'sem_chave' });
  if ((event.body || '').length > 1500000) return resp(413, { erro: 'Mensagem grande demais.' });
  let b; try { b = JSON.parse(event.body || '{}'); } catch (e) { return resp(400, { erro: 'JSON inválido' }); }
  const corpo = {
    model: process.env.IA_MODELO || 'claude-haiku-5-5',
    max_tokens: Math.min(parseInt(b.max_tokens) || 1500, 2500),
    system: String(b.system || '').slice(0, 60000),
    messages: Array.isArray(b.messages) ? b.messages : [],
  };
  if (Array.isArray(b.tools) && b.tools.length) corpo.tools = b.tools;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify(corpo),
    });
    const j = await r.json();
    if (!r.ok) return resp(r.status === 529 ? 503 : 502, { erro: (j.error && j.error.message) || 'Falha na IA', tipo: j.error && j.error.type });
    return resp(200, { content: j.content, stop_reason: j.stop_reason, usage: j.usage });
  } catch (e) { return resp(502, { erro: 'Não consegui falar com a IA agora.' }); }
};
