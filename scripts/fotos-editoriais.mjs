// Busca fotos temáticas, sem afirmar que retratam os fatos históricos.
// Arquivos locais, créditos e licenças obrigatórios; fallback SVG se indisponível.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const config = JSON.parse(await readFile(new URL('src/data/temas-fotograficos.json', root), 'utf8'));
const folder = new URL('public/media/fotos-tematicas/', root);
await mkdir(folder, {recursive:true});
const result = {};
const hero = {};
const used = new Set();
const ua = 'BoasNoticiasDeBrasilia/1.0 (https://boasnoticiasdebrasilia.com.br; contato editorial)';
const api = 'https://commons.wikimedia.org/w/api.php';
const get = async url => {
  const r = await fetch(url, {headers:{'User-Agent':ua},signal:AbortSignal.timeout(10000)});
  if (!r.ok) throw Error('HTTP '+r.status);
  return r;
};
const clean = x => String(x??'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const stop = new Set(['brazil','brasilia','brazilian','public','city','brasil','the','and','of','de','do','da','school','office']);
const license = m => {
  const name=clean(m.LicenseShortName?.value);
  const url=clean(m.LicenseUrl?.value);
  if (/^CC BY(?:-SA)? [234]\.[05](?: [A-Z]{2})?$/i.test(name) && /^https?:\/\/creativecommons\.org\/licenses\/by(?:-sa)?\//i.test(url)) return {name,url:url.replace(/^http:/,'https:')};
  if (/^(CC0|Public domain)$/i.test(name)) return {name,url:name.toUpperCase()==='CC0'?'https://creativecommons.org/publicdomain/zero/1.0/':'https://creativecommons.org/publicdomain/mark/1.0/'};
  return null;
};
async function search(query, exact=false) {
  const p=new URLSearchParams({action:'query',format:'json',formatversion:'2',prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:'960',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl|ImageDescription|Credit',maxlag:'5'});
  if(exact)p.set('titles','File:'+query);
  else {p.set('generator','search');p.set('gsrsearch',query+' filetype:bitmap');p.set('gsrnamespace','6');p.set('gsrlimit','8');}
  const j=await (await get(api+'?'+p)).json();
  if(j.error)throw Error(j.error.code);
  return (j.query?.pages??[]).sort((a,b)=>(a.index??0)-(b.index??0));
}
async function select(query, id, exact=false){
  const pages=await search(query,exact);
  const words=norm(query).split(/\W+/).filter(w=>w.length>3&&!stop.has(w));
  for(const p of pages){
    const i=p.imageinfo?.[0];if(!i||!['image/jpeg','image/png','image/webp'].includes(i.mime)||i.width<640||i.height<350||i.width/i.height<.9)continue;
    const m=i.extmetadata??{},lic=license(m),author=clean(m.Artist?.value||m.Credit?.value);
    if(!lic||!author||author.length>240)continue;
    const title=norm(p.title+' '+clean(m.ImageDescription?.value));
    if(!exact && (!words.length||!words.some(w=>title.includes(w))))continue;
    if(!exact && /(?:logo|flag of|coat of arms|map of|screenshot|pornograph|nude|obituary|grave|tombstone)/i.test(p.title))continue;
    if(!exact&&used.has(p.title))continue;
    const u=i.thumburl??i.url;if(!u||!u.startsWith('https://upload.wikimedia.org/'))continue;
    const r=await get(u);const mime=r.headers.get('content-type')??'';if(!/^image\/(jpeg|png|webp)(;|$)/i.test(mime))continue;
    const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length<4000||bytes.length>2_500_000)continue;
    const ext=mime.includes('png')?'png':mime.includes('webp')?'webp':'jpg';
    const file=id+'.'+ext;
    await writeFile(new URL(file,folder),bytes);used.add(p.title);
    return {src:'/media/fotos-tematicas/'+file,alt:clean(p.title.replace(/^File:/,'').replace(/\.[^.]+$/,'').replace(/_/g,' ')),credito:author,licenca:lic.name,licencaUrl:lic.url,fonte:'https://commons.wikimedia.org/wiki/'+encodeURIComponent(p.title.replace(/ /g,'_')),largura:i.thumbwidth??i.width,altura:i.thumbheight??i.height};
  }
}
let failed=0;
for(const h of config.hero){
  try{const item=await select(h.title,'banner-'+h.id,true);if(item)hero[h.id]={...item,alt:h.alt};else failed++;}
  catch(e){console.log('Banner '+h.id+': '+e.message);failed++;}
}
let count=0, errors=0, consecutive=0;
for(const [slug,query] of Object.entries(config.noticias)){
  if(consecutive>=8){console.log('Wikimedia indisponível; restantes mantêm arte local.');break;}
  try{const item=await select(query,slug);consecutive=0;if(item){result[slug]={...item,tema:query};count++;}}
  catch(e){errors++;consecutive++;console.log('Foto '+slug+': '+e.message);}
  if((count+errors)%25===0&&count+errors>0)console.log('Fotos obtidas: '+count);
  await new Promise(r=>setTimeout(r,150));
}
await writeFile(new URL('src/data/fotos-tematicas.json',root),JSON.stringify({noticias:result,hero},null,2)+'\n');
console.log('COBERTURA_FOTOGRAFICA: '+count+'/'+Object.keys(config.noticias).length+'; BANNER: '+Object.keys(hero).length+'/'+config.hero.length+'; erros: '+errors);
if(process.env.GITHUB_STEP_SUMMARY)await writeFile(process.env.GITHUB_STEP_SUMMARY,'## Fotos editoriais\n\n'+count+' fotos temáticas locais de '+Object.keys(config.noticias).length+' matérias; '+Object.keys(hero).length+' fotos de monumentos. As demais mantêm SVGs locais.\n',{flag:'a'});
