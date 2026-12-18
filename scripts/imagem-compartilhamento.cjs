// Gera as imagens de compartilhamento (WhatsApp, Facebook etc.): public/og/<idioma>.jpg
// e o ícone quadrado public/apple-touch-icon.png. Rodar: node scripts/imagem-compartilhamento.cjs
const { chromium } = require('playwright');
const path = require('path');

const raiz = path.join(__dirname, '..');
const fs = require('fs');
const fonte = (p) =>
  'data:font/woff2;base64,' + fs.readFileSync(path.join(raiz, 'node_modules', p)).toString('base64');
const SERIF = fonte('@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2');
const SANS = fonte('@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2');

const idiomas = {
  pt: ['Boas Notícias de Brasília', 'Boas notícias e curiosidades sobre a capital, divulgadas pelos jornais da cidade.'],
  en: ['Good News from Brasília', 'Good news and curiosities about the capital, published by the city’s newspapers.'],
  es: ['Buenas Noticias de Brasilia', 'Buenas noticias y curiosidades sobre la capital, publicadas por los periódicos de la ciudad.'],
  fr: ['Bonnes Nouvelles de Brasília', 'Bonnes nouvelles et curiosités sur la capitale, publiées par les journaux de la ville.'],
  it: ['Buone Notizie di Brasília', 'Buone notizie e curiosità sulla capitale, pubblicate dai giornali della città.'],
  de: ['Gute Nachrichten aus Brasília', 'Gute Nachrichten und Kuriositäten über die Hauptstadt aus den Zeitungen der Stadt.'],
};

const sol = (t) => `<svg width="${t}" height="${t}" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1E4FA0"/><circle cx="32" cy="34" r="17" fill="#F2C12E"/><path d="M6 46c8-6 44-6 52 0v18H6z" fill="#14223F"/></svg>`;
// O WhatsApp recorta a imagem num quadrado central: marca e nome ficam no meio (≈ 560px).
const css = `
@font-face { font-family: S; src: url(${SERIF}); font-weight: 200 900; }
@font-face { font-family: N; src: url(${SANS}); font-weight: 200 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #173c69; color: #fff; font-family: N; position: relative; }
.ceu { position: absolute; inset: 0; background: linear-gradient(160deg, #1e4fa0, #173c69 70%); }
.cidade { position: absolute; left: 0; right: 0; bottom: 0; height: 120px; background: #14223f; clip-path: ellipse(80% 100% at 50% 100%); }
.faixa { position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background: #f2c12e; }
.centro { position: absolute; left: 50%; top: 52px; width: 560px; transform: translateX(-50%); text-align: center; }
.centro svg { display: block; margin: 0 auto 26px; border-radius: 34px; box-shadow: 0 10px 40px rgba(0,0,0,.35); }
h1 { font: 650 64px/1.05 S; letter-spacing: -.01em; }
.local { margin-top: 18px; font: 600 24px N; letter-spacing: .16em; text-transform: uppercase; color: #f2c12e; }`;

// Duas linhas equilibradas: "Boas Notícias" / "de Brasília".
const quebra = (nome) => {
  const p = nome.split(' ');
  let melhor = 1;
  for (let i = 1; i < p.length; i++) {
    const d = Math.abs(p.slice(0, i).join(' ').length - p.slice(i).join(' ').length);
    if (d < Math.abs(p.slice(0, melhor).join(' ').length - p.slice(melhor).join(' ').length)) melhor = i;
  }
  return [p.slice(0, melhor).join(' '), p.slice(melhor).join(' ')];
};

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [lang, [nome, frase]] of Object.entries(idiomas)) {
    const [a, b2] = quebra(nome);
    await pg.setContent(`<style>${css}</style><div class="ceu"></div><div class="cidade"></div><div class="faixa"></div>
      <div class="centro">${sol(210)}<h1>${a}<br>${b2}</h1><p class="local">Brasília · DF</p></div>`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(raiz, 'public/og', `${lang}.jpg`), type: 'jpeg', quality: 88 });
  }
  const ic = await b.newPage({ viewport: { width: 180, height: 180 } });
  await ic.setContent(`<style>*{margin:0}body{width:180px;height:180px}</style>${sol(180).replace('rx="14"', 'rx="0"')}`);
  await ic.screenshot({ path: path.join(raiz, 'public/apple-touch-icon.png') });
  await b.close();
})();
