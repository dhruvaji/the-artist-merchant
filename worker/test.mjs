// Run: node test.mjs   (GitHub and Claude are faked; nothing leaves this machine)
import assert from 'node:assert/strict';
import worker, { parsePieces, formatPieces, addPiece, cleanPiece } from './src/index.js';

const start = [{ slug: 'old-coat', name: 'Old coat', cat: 'outerwear', era: '1960s', origin: 'France', price: 100, lot: 'TAM-0444', fits: 'M', tagged: 'None', grade: 'Very good', note: 'n', material: 'm', measures: {}, pairs: [] }];
assert.deepEqual(parsePieces(formatPieces(start)), start, 'the catalogue file round-trips');

const calls = [];
let repoFile = formatPieces(start);
const b64 = s => Buffer.from(s, 'utf8').toString('base64');
globalThis.fetch = async (url, init = {}) => {
  url = String(url); const body = init.body ? JSON.parse(init.body) : null;
  calls.push({ url, method: init.method || 'GET', body });
  const ok = o => new Response(JSON.stringify(o), { status: 200, headers: { 'content-type': 'application/json' } });
  if (url.includes('api.anthropic.com')) {
    const draft = { name: 'Wool chore jacket', dept: 'mens', cat: 'outerwear', era: '1970s', origin: 'France', material: 'Wool', tagged: '48', fits: 'M', grade: 'Very good', note: 'Light fades.', check: ['Era estimated from the label.'] };
    return ok({ id: 'msg_1', type: 'message', role: 'assistant', model: 'claude-opus-5-5', content: [{ type: 'text', text: JSON.stringify(draft) }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 } });
  }
  if (url.endsWith('/contents/pieces.js?ref=main')) return ok({ content: b64(repoFile) });
  if (url.endsWith('/git/ref/heads/main')) return ok({ object: { sha: 'c0' } });
  if (url.endsWith('/git/commits/c0')) return ok({ tree: { sha: 't0' } });
  if (url.endsWith('/git/blobs')) return ok({ sha: 'blob1' });
  if (url.endsWith('/git/trees')) { const f = body.tree.find(e => e.path === 'pieces.js'); if (f) repoFile = f.content; return ok({ sha: 't1' }); }
  if (url.endsWith('/git/commits')) return ok({ sha: 'c1' });
  if (url.endsWith('/git/refs/heads/main')) return ok({});
  throw new Error('unexpected fetch ' + url);
};

const env = { PORTAL_PASSCODE: 'correct-horse-battery-staple', ANTHROPIC_API_KEY: 'test', GITHUB_TOKEN: 'test', GITHUB_REPO: 'o/r', ALLOWED_ORIGINS: 'http://localhost:4510' };
const call = async (path, body, pass = env.PORTAL_PASSCODE) => {
  const r = await worker.fetch(new Request('https://w.test' + path, { method: body ? 'POST' : 'GET', body: body && JSON.stringify(body), headers: { authorization: 'Bearer ' + pass, origin: 'http://localhost:4510' } }), env);
  return { status: r.status, cors: r.headers.get('access-control-allow-origin'), ...(await r.json()) };
};

assert.equal((await call('/pieces', null, 'nope')).status, 401, 'a wrong passcode is refused');
assert.equal((await call('/pieces', null, '')).status, 401, 'no passcode is refused');
const got = await call('/pieces');
assert.equal(got.status, 200); assert.equal(got.cors, 'http://localhost:4510'); assert.equal(got.pieces[0].slug, 'old-coat');

const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(32)]).toString('base64');
const read = await call('/read', { photos: [jpeg, jpeg] });
assert.equal(read.draft.name, 'Wool chore jacket', 'the draft comes back from the tag reader');
const sent = calls.find(c => c.url.includes('anthropic')).body;
assert.equal(sent.model, 'claude-opus-5-5'); assert.equal(sent.messages[0].content.filter(b => b.type === 'image').length, 2); assert.equal(sent.output_config.format.type, 'json_schema');
assert.equal((await call('/read', { photos: ['not-a-jpeg'] })).status, 400, 'a non-JPEG is refused');

const piece = { name: 'Old coat', dept: 'mens', cat: 'outerwear', era: '1970s', origin: 'France', price: 240, fits: 'M', tagged: '', grade: 'Very good', note: 'Light fades.', material: 'Wool', measures: { Length: 70.26 }, hero: true, slug: 'evil', lot: 'X', sold: true };
const webp = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4), Buffer.from('WEBPVP8 '), Buffer.alloc(16)]).toString('base64');
const pub = await call('/publish', { piece, photo: webp });
assert.equal(pub.status, 200, pub.error);
assert.equal(pub.piece.slug, 'old-coat-2', 'a clashing name gets its own slug');
assert.equal(pub.piece.lot, 'TAM-0445', 'the lot number follows the highest one');
assert.equal(pub.piece.tagged, 'None'); assert.equal(pub.piece.measures.Length, 70.3); assert.equal(pub.piece.sold, undefined, 'fields the portal does not own are dropped');
const tree = calls.findLast(c => c.url.endsWith('/git/trees')).body.tree;
assert.deepEqual(tree.map(e => e.path), ['pieces.js', 'assets/old-coat-2.webp']);
assert.equal(parsePieces(repoFile).length, 2); assert.equal(parsePieces(repoFile)[0].slug, 'old-coat-2', 'new pieces go first');

for (const bad of [{ ...piece, name: '<img src=x>' }, { ...piece, price: 12.5 }, { ...piece, cat: 'hats' }, { ...piece, dept: 'kids' }, { ...piece, measures: { Length: 'long' } }])
  assert.throws(() => cleanPiece(bad), 'bad input is refused');
assert.equal((await call('/publish', { piece, photo: jpeg })).status, 400, 'a photo that is not a cutout is refused');

assert.equal((await call('/update', { slug: 'old-coat-2', action: 'sold' })).status, 200);
assert.equal(parsePieces(repoFile)[0].sold, true);
assert.equal((await call('/update', { slug: 'old-coat-2', action: 'remove' })).status, 200);
assert.deepEqual(parsePieces(repoFile).map(p => p.slug), ['old-coat']);
assert.equal(calls.findLast(c => c.url.endsWith('/git/trees')).body.tree[1].sha, null, 'removing a piece deletes its photo');
assert.equal((await call('/update', { slug: 'gone', action: 'sold' })).status, 404);
assert.equal(addPiece([], cleanPiece(piece)).lot, 'TAM-0001');
console.log('worker checks passed');
