const http = require('http');
const { add, login } = require('./logic');

const page = `<!doctype html><title>Lab App</title>
<h1 id="title">Lab Login</h1>
<input id="user"><input id="pass" type="password">
<button id="go">Login</button><p id="msg"></p>
<script>
document.getElementById('go').onclick = async () => {
  const r = await fetch('/api/login?user=' + user.value + '&pass=' + pass.value);
  msg.textContent = r.ok ? 'Welcome' : 'Invalid login';
};
</script>`;

function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const q = url.searchParams;
  const json = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(page);
  }
  if (url.pathname === '/health') return json(200, { status: 'ok' });
  if (url.pathname === '/api/add') return json(200, { result: add(Number(q.get('a')), Number(q.get('b'))) });
  if (url.pathname === '/api/login') {
    const ok = login(q.get('user'), q.get('pass'));
    return json(ok ? 200 : 401, { ok });
  }
  json(404, { error: 'not found' });
}

const server = http.createServer(handler);
if (require.main === module) server.listen(3000, () => console.log('http://localhost:3000'));
module.exports = server;
