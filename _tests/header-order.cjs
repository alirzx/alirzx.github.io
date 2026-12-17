// Run from the repository root: node _tests/header-order.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html')).sort();
assert(pages.includes('resume.html') && pages.includes('index.html'), 'Expected the main site pages');

for (const name of pages) {
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  const nav = html.match(/<nav\b[^>]*\bid=["']navmenu["'][^>]*>([\s\S]*?)<\/nav>/i);
  assert(nav, name + ': missing main header navigation');
  const links = [...nav[1].matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)].map(match => match[1]);
  assert.equal(links.filter(link => link === 'portfolio.html').length, 1, name + ': expected one Projects link');
  assert.equal(links.filter(link => link === 'services.html').length, 1, name + ': expected one Publications link');
  assert(links.indexOf('portfolio.html') < links.indexOf('services.html'), name + ': Projects must appear before Publications');
  const menu = nav[1].match(/<button\b[^>]*\baria-controls=["']([^"']+)["']/i);
  assert(menu && nav[1].includes('id="' + menu[1] + '"'), name + ': mobile toggle must control the shared header menu');
}
console.log('Verified Projects before Publications in all ' + pages.length + ' shared headers.');
