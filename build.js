/* build.js — bundles the multi-file app into one self-contained
   caio-fit.html for phone use (AirDrop/email, open in Safari, works offline).
   Run:  node build.js   */
const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const css  = fs.readFileSync('styles.css', 'utf8');
const data = fs.readFileSync('data.js', 'utf8');
const app  = fs.readFileSync('app.js', 'utf8');

let out = html
  .replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + css + '\n</style>')
  .replace(
    /<script src="data\.js"><\/script>\s*<script src="app\.js"><\/script>/,
    '<script>\n' + data + '\n' + app + '\n</script>'
  );

fs.writeFileSync('caio-fit.html', out);
console.log('Built caio-fit.html (' + Math.round(out.length / 1024) + ' KB) — single self-contained file.');
