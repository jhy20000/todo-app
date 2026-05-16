const fs = require('fs');
const p = JSON.parse(fs.readFileSync('package.json', 'utf8'));
p.devDependencies.tailwindcss = '^3.4.0';
fs.writeFileSync('package.json', JSON.stringify(p, null, 2) + '\n');
console.log('done');
