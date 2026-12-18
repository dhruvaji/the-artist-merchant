// The Artist Merchant portal back end (Cloudflare Worker).
// Holds the secrets the portal page must never see: the passcode, the Claude key and the GitHub token.
//   GET  /pieces   the catalogue as it is in the repository right now
//   POST /read     photos in, drafted listing out (Claude reads the tags)
//   POST /publish  add a piece: commits pieces.js and the photo, GitHub Pages rebuilds the site
//   POST /update   mark sold / available, or remove a piece
import Anthropic from '@anthropic-ai/sdk';

export const CATS = ['outerwear', 'denim', 'shirts', 'knitwear', 'footwear'];
export const DEPTS = ['womens', 'mens'];
export const GRADES = ['Deadstock', 'Excellent', 'Very good', 'Worn in'];
const MAX_PHOTO_B64 = 2_800_000; // about 2 MB of image

const DRAFT_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['name', 'dept', 'cat', 'era', 'origin', 'material', 'tagged', 'fits', 'grade', 'note', 'check'],
  properties: {
    name: { type: 'string', description: 'Plain listing name in sentence case, six words or fewer. Lead with the maker only if a brand label is clearly legible.' },
    dept: { type: 'string', enum: DEPTS, description: 'Whether the piece was made as womenswear or menswear, judged from the label, the sizing system, the cut and which side the buttons are on.' },
    cat: { type: 'string', enum: CATS },
    era: { type: 'string', description: 'Decade, like "1970s". Empty if there is no evidence.' },
    origin: { type: 'string', description: 'Country the piece was made in, as the label states it. Empty if not shown.' },
    material: { type: 'string', description: 'Fabric content from the label, without percentages, like "Wool, nylon". If no label shows it, what it visibly is.' },
    tagged: { type: 'string', description: 'Size exactly as printed on the tag. "None" if there is no size tag.' },
    fits: { type: 'string', description: 'Modern equivalent size, like "M" or "W32 L32". Empty if you cannot tell.' },
    grade: { type: 'string', enum: GRADES },
    note: { type: 'string', description: 'One or two plain sentences on visible condition: fades, repairs, flaws. No sales language.' },
    check: { type: 'array', items: { type: 'string' }, description: 'Short notes for the seller on anything estimated, unreadable or missing.' },
  },
};

const SYSTEM = `You draft listings for The Artist Merchant, a shop selling one-of-one vintage clothing.
You are given photos of one garment and of its tags and labels. The seller checks your draft before it is published, and buyers rely on it, so accuracy matters more than completeness.

Read tags and labels exactly as printed. Never guess a brand, size or fabric that you cannot see: leave the field empty and add a line to "check" saying what was unreadable or missing.
Date the piece by decade from the evidence in the photos: label design and typography, care-label conventions, union labels, registration numbers, country-of-origin wording, zips and hardware. This is an estimate, so always add a "check" line naming the evidence you used.
Grades: Deadstock is never worn, often with original tags. Excellent is worn lightly with no repairs. Very good shows clear signs of wear such as fades or one tidy repair. Worn in is heavy wear that suits the piece. Grade from what the photos show, and say in "check" that the seller should confirm it in hand.
Write the condition note the way the shop does, for example: "Strong fades at the elbows and along the seams. Collar edge lightly frayed."
Say whether the piece was made as womenswear or menswear. When that is a judgement and not stated on a label, add a "check" line saying so.
You cannot measure the garment or price it. Leave both to the seller.`;

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });
class Bad extends Error { constructor(message, status = 400) { super(message); this.status = status; } }

async function sameSecret(a, b) { // compare digests so neither length nor content leaks through timing
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([a, b].map(s => crypto.subtle.digest('SHA-256', enc.encode(s))));
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

/* ---------- validation: everything the portal sends is checked here before it reaches the site ---------- */
const text = (v, max, name, required = true) => {
  if (typeof v !== 'string') v = '';
  v = v.trim();
  if (required && !v) throw new Bad(`${name} is missing.`);
  if (v.length > max) throw new Bad(`${name} is too long (${max} characters at most).`);
  if (/[<>]/.test(v)) throw new Bad(`${name} cannot contain < or >.`); // the storefront writes these into the page as HTML
  return v;
};

export function cleanPiece(p) {
  if (!p || typeof p !== 'object') throw new Bad('No piece was sent.');
  if (!DEPTS.includes(p.dept)) throw new Bad("Pick women's or men's.");
  if (!CATS.includes(p.cat)) throw new Bad('Pick a category.');
  if (!GRADES.includes(p.grade)) throw new Bad('Pick a condition grade.');
  if (!Number.isInteger(p.price) || p.price < 1 || p.price > 100000) throw new Bad('Price must be a whole number of euros.');
  const measures = {};
  for (const [k, v] of Object.entries(p.measures && typeof p.measures === 'object' ? p.measures : {}).slice(0, 8)) {
    if (typeof v !== 'number' || !(v > 0 && v < 400)) throw new Bad(`Measurement "${k}" must be a number of centimetres.`);
    measures[text(k, 30, 'Measurement name')] = Math.round(v * 10) / 10;
  }
  return {
    name: text(p.name, 80, 'Name'), cat: p.cat, dept: p.dept, era: text(p.era, 20, 'Era'), origin: text(p.origin, 40, 'Origin'), price: p.price,
    fits: text(p.fits, 20, 'Fits'), tagged: text(p.tagged, 20, 'Size on tag', false) || 'None', grade: p.grade, ...(p.hero === true ? { hero: true } : {}),
    note: text(p.note, 400, 'Condition note'), material: text(p.material, 120, 'Material'), measures, pairs: [],
  };
}

const slugify = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'piece';

export function addPiece(list, piece) { // gives the piece a unique slug and the next lot number
  let slug = slugify(piece.name);
  for (let n = 2; list.some(p => p.slug === slug); n++) slug = `${slugify(piece.name)}-${n}`;
  const next = Math.max(0, ...list.map(p => +String(p.lot).replace(/\D/g, '') || 0)) + 1;
  const { name, cat, dept, era, origin, price, ...rest } = piece;
  return { slug, name, cat, dept, era, origin, price, lot: 'TAM-' + String(next).padStart(4, '0'), ...rest };
}

function photoKind(b64) { // the first bytes say what the file really is
  if (typeof b64 !== 'string' || !b64 || b64.length > MAX_PHOTO_B64 || !/^[A-Za-z0-9+/]+=*$/.test(b64)) throw new Bad('The photo is missing or too large.');
  const head = atob(b64.slice(0, 16));
  if (head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP') return 'webp';
  if (head.startsWith('\x89PNG')) return 'png';
  throw new Bad('The photo must be a WebP or PNG cutout.');
}

/* ---------- the catalogue file ---------- */
const HEAD = '// The catalogue. Written by the portal (worker/): keep it as strict JSON, one piece per line.\nconst PIECES = [\n';
export const parsePieces = js => JSON.parse(js.slice(js.indexOf('['), js.lastIndexOf(']') + 1));
export const formatPieces = list => HEAD + list.map(p => '  ' + JSON.stringify(p)).join(',\n') + '\n];\n';

/* ---------- GitHub: the repository is the database ---------- */
function github(env) {
  const api = async (path, init = {}) => {
    const r = await fetch(`${env.GITHUB_API || 'https://api.github.com'}/repos/${env.GITHUB_REPO}${path}`, { // GITHUB_API is only set by the local test rig
      ...init, body: init.body && JSON.stringify(init.body),
      headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'tam-portal', 'x-github-api-version': '2022-11-28' },
    });
    if (!r.ok) throw new Bad(r.status === 422 || r.status === 409 ? 'The site changed while you were saving. Try again.' : `GitHub refused the change (${r.status}).`, r.status === 422 || r.status === 409 ? 409 : 502);
    return r.json();
  };
  return {
    async pieces() {
      const f = await api('/contents/pieces.js?ref=main');
      const bytes = Uint8Array.from(atob(f.content.replace(/\s/g, '')), c => c.charCodeAt(0));
      return parsePieces(new TextDecoder().decode(bytes));
    },
    // one commit for the whole change, so the site rebuilds once
    async commit(message, files) { // files: [{ path, content } | { path, base64 } | { path, remove: true }]
      const ref = await api('/git/ref/heads/main');
      const parent = await api(`/git/commits/${ref.object.sha}`);
      const tree = [];
      for (const f of files) {
        const sha = f.remove ? null : f.base64 ? (await api('/git/blobs', { method: 'POST', body: { content: f.base64, encoding: 'base64' } })).sha : undefined;
        tree.push({ path: f.path, mode: '100644', type: 'blob', ...(sha === undefined ? { content: f.content } : { sha }) });
      }
      const t = await api('/git/trees', { method: 'POST', body: { base_tree: parent.tree.sha, tree } });
      const c = await api('/git/commits', { method: 'POST', body: { message, tree: t.sha, parents: [ref.object.sha] } });
      await api('/git/refs/heads/main', { method: 'PATCH', body: { sha: c.sha } });
    },
  };
}

/* ---------- Claude reads the tags ---------- */
async function readTags(env, photos) {
  if (!Array.isArray(photos) || photos.length < 1 || photos.length > 5) throw new Bad('Send between one and five photos.');
  const images = photos.map(p => {
    if (typeof p !== 'string' || p.length > MAX_PHOTO_B64 || !/^[A-Za-z0-9+/]+=*$/.test(p) || !atob(p.slice(0, 4)).startsWith('\xff\xd8')) throw new Bad('Photos must be JPEGs under 2 MB.');
    return { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: p } };
  });
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL }); // base URL is only set by the local test rig
  let res;
  try {
    res = await client.beta.messages.create({
      model: 'claude-opus-5-5', max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', // if a safety filter declines, another model retries
      output_config: { format: { type: 'json_schema', schema: DRAFT_SCHEMA } },
      system: SYSTEM,
      messages: [{ role: 'user', content: [...images, { type: 'text', text: 'The first photo is the garment. The others are its tags, labels and details. Draft the listing.' }] }],
    });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new Bad('The Claude key on the server is not valid.', 502);
    if (e instanceof Anthropic.RateLimitError) throw new Bad('Too many requests right now. Try again in a minute.', 429);
    if (e instanceof Anthropic.APIError) throw new Bad(`The tag reader failed (${e.status ?? 'network'}). Fill the form in by hand or try again.`, 502);
    throw e;
  }
  const out = res.content.find(b => b.type === 'text');
  if (res.stop_reason !== 'end_turn' || !out) throw new Bad('The tag reader could not finish. Fill the form in by hand or try again.', 502);
  return JSON.parse(out.text);
}

/* ---------- routes ---------- */
async function route(req, env, path) {
  const gh = github(env);
  if (req.method === 'GET' && path === '/pieces') return { pieces: await gh.pieces() };
  if (req.method !== 'POST') throw new Bad('Not found.', 404);
  const body = await req.json().catch(() => { throw new Bad('The request was not valid JSON.'); });

  if (path === '/read') return { draft: await readTags(env, body.photos) };

  if (path === '/publish') {
    const ext = photoKind(body.photo);
    const list = await gh.pieces();
    const piece = addPiece(list, { ...cleanPiece(body.piece), ...(ext === 'webp' ? {} : { img: 'png' }) });
    await gh.commit(`Portal: add ${piece.lot} ${piece.name}`, [
      { path: 'pieces.js', content: formatPieces([piece, ...list]) }, // newest first
      { path: `assets/${piece.slug}.${ext}`, base64: body.photo },
    ]);
    return { piece };
  }

  if (path === '/update') {
    const list = await gh.pieces();
    const piece = list.find(p => p.slug === body.slug);
    if (!piece) throw new Bad('That piece is no longer on the site.', 404);
    if (body.action === 'remove') {
      const rest = list.filter(p => p !== piece).map(p => ({ ...p, pairs: (p.pairs || []).filter(s => s !== piece.slug) }));
      await gh.commit(`Portal: remove ${piece.lot} ${piece.name}`, [{ path: 'pieces.js', content: formatPieces(rest) }, { path: `assets/${piece.slug}.${piece.img || 'webp'}`, remove: true }]);
    } else if (body.action === 'sold' || body.action === 'available') {
      if (body.action === 'sold') piece.sold = true; else delete piece.sold;
      await gh.commit(`Portal: mark ${piece.lot} ${body.action}`, [{ path: 'pieces.js', content: formatPieces(list) }]);
    } else throw new Bad('Unknown action.');
    return { ok: true };
  }
  throw new Bad('Not found.', 404);
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim());
    const cors = allowed.includes(origin) ? { 'access-control-allow-origin': origin, vary: 'origin', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST', 'access-control-max-age': '86400' } : {};
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      // ponytail: one shared passcode, no lockout. It must be long and random; put Cloudflare Access in front if more people need in.
      if (!env.PORTAL_PASSCODE || env.PORTAL_PASSCODE.length < 16) throw new Bad('The portal is not set up yet: PORTAL_PASSCODE must be at least 16 characters.', 500);
      const sent = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
      if (!(await sameSecret(sent, env.PORTAL_PASSCODE))) throw new Bad('Wrong passcode.', 401);
      return json(await route(req, env, new URL(req.url).pathname), 200, cors);
    } catch (e) {
      if (!(e instanceof Bad)) console.error(e);
      return json({ error: e instanceof Bad ? e.message : 'Something went wrong on the server.' }, e instanceof Bad ? e.status : 500, cors);
    }
  },
};
