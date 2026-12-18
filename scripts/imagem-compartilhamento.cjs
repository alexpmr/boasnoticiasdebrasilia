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
const css = `
@font-face { font-family: S; src: url(${SERIF}); font-weight: 200 900; }
@font-face { font-family: N; src: url(${SANS}); font-weight: 200 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #173c69; color: #fff; font-family: N; position: relative; }
.ceu { position: absolute; inset: 0; background: radial-gradient(circle at 88% 18%, #f2c12e 0 95px, rgba(242,193,46,.18) 96px 150px, transparent 151px), linear-gradient(160deg, #1e4fa0, #173c69 70%); }
.cidade { position: absolute; left: 0; right: 0; bottom: 0; height: 150px; background: #14223f; clip-path: ellipse(75% 100% at 50% 100%); }
.faixa { position: absolute; left: 0; right: 0; bottom: 0; height: 14px; background: #f2c12e; }
.texto { position: absolute; left: 90px; top: 96px; width: 820px; }
.marca { display: flex; align-items: center; gap: 22px; margin-bottom: 40px; }
.marca span { font: 600 30px N; letter-spacing: .14em; text-transform: uppercase; color: #f2c12e; }
h1 { font: 650 84px/1.02 S; letter-spacing: -.01em; }
p { margin-top: 28px; font: 400 32px/1.35 N; color: #dce5ee; }
.url { position: absolute; left: 90px; bottom: 44px; font: 600 28px N; color: #fff; }`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [lang, [nome, frase]] of Object.entries(idiomas)) {
    await pg.setContent(`<style>${css}</style><div class="ceu"></div><div class="cidade"></div><div class="faixa"></div>
      <div class="texto"><div class="marca">${sol(64)}<span>Brasília · DF</span></div><h1>${nome}</h1><p>${frase}</p></div>
      <div class="url">boasnoticiasdebrasilia.com.br</div>`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(raiz, 'public/og', `${lang}.jpg`), type: 'jpeg', quality: 88 });
  }
  const ic = await b.newPage({ viewport: { width: 180, height: 180 } });
  await ic.setContent(`<style>*{margin:0}body{width:180px;height:180px}</style>${sol(180).replace('rx="14"', 'rx="0"')}`);
  await ic.screenshot({ path: path.join(raiz, 'public/apple-touch-icon.png') });
  await b.close();
})();
