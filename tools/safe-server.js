#!/usr/bin/env node
// Safe copy: serves the app and a stand-in for GitHub's file API at /fake-github.
// Shoots are copied from ./shoots into a throwaway folder at start; nothing here reaches GitHub.
// Open http://127.0.0.1:5311/?api=/fake-github   Test key: see CLAUDE.md
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), PORT = +process.env.PORT || 5311, KEY = 'test-key';
const DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'shot-planner-safe-'));
for (const f of fs.readdirSync(path.join(ROOT, 'shoots')).filter((f) => f.endsWith('.json'))) fs.copyFileSync(path.join(ROOT, 'shoots', f), path.join(DATA, f));
const sha = (b) => crypto.createHash('sha1').update(b).digest('hex');
const TYPES = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript', '.css': 'text/css', '.pdf': 'application/pdf' };
let down = false; // POST /fake-github/_down?on=1 makes the stand-in unreachable, to test offline

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), send = (code, body, h = {}) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...h }); res.end(body == null ? '' : JSON.stringify(body)); };
  if (u.pathname === '/fake-github/_down') { down = u.searchParams.get('on') === '1'; return send(200, { down }); }
  if (u.pathname.startsWith('/fake-github/')) {
    if (down) return req.socket.destroy();
    const auth = req.headers.authorization, authed = auth === 'Bearer ' + KEY;
    if (auth && !authed) return send(401, { message: 'Bad credentials' });
    const p = u.pathname.replace(/^\/fake-github\/repos\/[^/]+\/[^/]+/, '');
    let body = ''; for await (const c of req) body += c; body = body ? JSON.parse(body) : {};
    if (p === '') return send(200, { permissions: { push: authed } });
    if (p === '/contents/' && req.method === 'GET') {
      const list = fs.readdirSync(DATA).filter((f) => f.endsWith('.json')).map((f) => ({ name: f, path: f, type: 'file', sha: sha(fs.readFileSync(path.join(DATA, f))) }));
      const tag = '"' + sha(JSON.stringify(list)) + '"';
      return req.headers['if-none-match'] === tag ? send(304, null, { ETag: tag }) : send(200, list, { ETag: tag });
    }
    const m = p.match(/^\/contents\/([\w.-]+\.json)$/);
    if (!m) return send(404, { message: 'Not Found' });
    const file = path.join(DATA, m[1]), have = fs.existsSync(file) ? fs.readFileSync(file) : null;
    if (req.method === 'GET') return have ? send(200, { sha: sha(have), content: have.toString('base64'), encoding: 'base64' }) : send(404, { message: 'Not Found' });
    if (!authed) return send(401, { message: 'Requires authentication' });
    if ((have ? sha(have) : undefined) !== body.sha) return send(409, { message: 'sha does not match' });
    if (req.method === 'PUT') { const buf = Buffer.from(body.content, 'base64'); fs.writeFileSync(file, buf); return send(have ? 200 : 201, { content: { sha: sha(buf) } }); }
    if (req.method === 'DELETE') { fs.unlinkSync(file); return send(200, { content: null }); }
    return send(405, {});
  }
  const f = path.join(ROOT, path.normalize(decodeURIComponent(u.pathname)).replace(/^(\.\.[/\\])+/, ''), u.pathname.endsWith('/') ? 'index.html' : '');
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`Safe copy: http://127.0.0.1:${PORT}/?api=/fake-github  (data: ${DATA})`));
