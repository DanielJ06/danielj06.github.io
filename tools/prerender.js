// Fills every [data-i18n] element with its text from translations.js, so search
// engines and AI crawlers see the content without running JS.
// Run after editing translations.js:  node tools/prerender.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root + '/translations.js', 'utf8') + ';this.T=TRANSLATIONS;', ctx);

function fill(html, t) {
  const re = /<(\w+)\b[^>]*\bdata-i18n="([\w-]+)"[^>]*>/g; let out = '', last = 0, m;
  while ((m = re.exec(html))) {
    const [open, tag, key] = m, start = m.index + open.length;
    const tok = new RegExp(`<${tag}\\b[^>]*>|</${tag}>`, 'g'); tok.lastIndex = start;
    let depth = 1, t2; while (depth && (t2 = tok.exec(html))) depth += t2[0][1] === '/' ? -1 : 1;
    const end = t2.index;
    out += html.slice(last, start) + (typeof t[key] === 'string' ? t[key] : html.slice(start, end));
    last = end; re.lastIndex = end;
  }
  return out + html.slice(last);
}
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const src = fs.readFileSync(root + '/index.html', 'utf8');
fs.writeFileSync(root + '/index.html', fill(src, ctx.T.en));

const pt = ctx.T.pt;
let p = fill(src, pt)
  .replace('<html lang="en" data-lang="en">', '<html lang="pt-BR" data-lang="pt">')
  .replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  <base href="/">')
  .replace(/<title>[^<]*<\/title>/, `<title>${pt.page_title}</title>`)
  .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, `$1${esc(pt.page_description)}`)
  .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, `$1${esc(pt.page_title)}`)
  .replace('<link rel="canonical" href="https://danieljesus.dev/">', '<link rel="canonical" href="https://danieljesus.dev/pt/">')
  .replace('<meta property="og:url" content="https://danieljesus.dev/">', '<meta property="og:url" content="https://danieljesus.dev/pt/">')
  .replace('content="en_US">', 'content="pt_BR">').replace('og:locale:alternate" content="pt_BR"', 'og:locale:alternate" content="en_US"')
  .replace(/Daniel_Rodrigues_CV_EN/g, 'Daniel_Rodrigues_CV_PT');
fs.mkdirSync(root + '/pt', { recursive: true });
fs.writeFileSync(root + '/pt/index.html', p);
console.log('ok');
