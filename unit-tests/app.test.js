const test = require('node:test');
const assert = require('node:assert');
const server = require('../app/server');

let base;
test.before(() => new Promise(r => server.listen(0, () => { base = `http://localhost:${server.address().port}`; r(); })));
test.after(() => server.close());

test('every route responds', async () => {
  for (const [path, code] of [['/', 200], ['/health', 200], ['/api/add?a=1&b=1', 200],
    ['/api/login?user=student&pass=lab123', 200], ['/api/login?user=x&pass=y', 401], ['/nope', 404]]) {
    assert.strictEqual((await fetch(base + path)).status, code, path);
  }
});
