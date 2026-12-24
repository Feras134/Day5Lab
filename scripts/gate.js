const fs = require('fs');
const path = require('path');

const walk = d => !fs.existsSync(d) ? [] : fs.readdirSync(d, { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

let total = 0, failed = 0, apiFound = false, uiFound = false;
for (const file of walk('reports').filter(f => f.endsWith('.xml'))) {
  const xml = fs.readFileSync(file, 'utf8');
  const cases = xml.match(/<testcase\b[^>]*?(\/>|>[\s\S]*?<\/testcase>)/g) || [];
  if (!cases.length) continue;
  if (file.endsWith('api.xml')) apiFound = true;
  if (path.basename(file).startsWith('TEST-')) uiFound = true;
  total += cases.length;
  failed += cases.filter(c => /<(failure|error|skipped)\b/.test(c)).length;
}
const summary = walk('reports').find(f => f.endsWith('coverage-summary.json'));
const coverage = summary ? JSON.parse(fs.readFileSync(summary)).total.lines.pct : 0;
const passRate = total ? (100 * (total - failed)) / total : 0;

console.log(`Pass rate: ${passRate.toFixed(1)}% (${total - failed}/${total}), minimum 95%`);
console.log(`Line coverage: ${coverage}%, minimum 70%`);
if (!apiFound || !uiFound || passRate < 95 || coverage < 70) {
  if (!apiFound || !uiFound) console.log('Missing API or UI report');
  console.log('QUALITY GATE FAILED');
  process.exit(1);
}
console.log('QUALITY GATE PASSED');
