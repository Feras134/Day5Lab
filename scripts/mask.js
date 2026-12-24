const fs = require('fs');
const before = JSON.parse(fs.readFileSync('data/customers.json'));
const tail = (s, n) => '*'.repeat(s.length - n) + s.slice(-n);

const after = before.map((c, i) => ({
  name: `Customer-${i + 1}`,                               // substitution
  nationalId: tail(c.nationalId, 3),                       // character masking
  phone: c.phone.slice(0, 4) + tail(c.phone.slice(4), 2),  // partial masking
  email: c.email[0] + '***@' + c.email.split('@')[1],      // partial masking
}));

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/customers.masked.json', JSON.stringify(after, null, 2));
console.log('BEFORE'); console.table(before);
console.log('AFTER'); console.table(after);
