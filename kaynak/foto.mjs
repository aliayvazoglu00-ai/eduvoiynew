// Wikimedia Commons fotoğrafları: serbest lisans + yazar bilgisi zorunlu. Kaldığı yerden sürer.
import fs from 'fs';import sharp from 'sharp';
const S=Date.now(),SURE=+(process.env.SURE||100)*1e3,D='public/foto';fs.mkdirSync(D,{recursive:true});
const F='veri/foto.json',foto=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{};
const uni=JSON.parse(fs.readFileSync('veri/uni.json'));
const sec=uni.filter(u=>u.img).sort((a,b)=>(b.oa?.w||0)-(a.oa?.w||0)).filter((u,i,A)=>u.c!='US'||A.filter(x=>x.c=='US').indexOf(u)<220);
const UA={'User-Agent':'static-site-build/1.0 (static site data build)'};
const kalan=sec.filter(u=>!foto[u.id]);console.log('hedef',sec.length,'kalan',kalan.length);
const tem=s=>(s||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();
for(let i=0;i<kalan.length&&Date.now()-S<SURE;i+=25){const p=kalan.slice(i,i+25);
 const u='https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=960&titles='+encodeURIComponent(p.map(x=>'File:'+x.img).join('|'));
 let r;try{r=await fetch(u,{headers:UA,signal:AbortSignal.timeout(20000)});if(!r.ok)throw r.status}catch(e){console.log('api',e);await new Promise(z=>setTimeout(z,5000));continue}
 const j=await r.json(),h={};for(const n of j.query.normalized||[])h[n.to]=n.from;
 const b={};for(const g of Object.values(j.query.pages))b[(h[g.title]||g.title).replace(/_/g,' ')]=g.imageinfo?.[0];
 const q=[...p];await Promise.all([0,1,2].map(async()=>{while(q.length){const x=q.shift(),g=b['File:'+x.img.replace(/_/g,' ')];if(!g)continue;const m=g.extmetadata||{},li=tem(m.LicenseShortName?.value);
  if(!/^(CC BY|CC0|Public domain|CC-BY|PD|No restrictions|Attribution)/i.test(li)||/NC|ND/.test(li)||!/jpe?g|png|webp/.test(g.mime)||g.width<700||g.width/g.height<1.1){foto[x.id]={yok:li||g.mime};continue}
  try{const k=await fetch(g.thumburl,{headers:UA,signal:AbortSignal.timeout(20000)});if(!k.ok){if(k.status==429)await new Promise(z=>setTimeout(z,4000));continue}
   await sharp(Buffer.from(await k.arrayBuffer())).resize(800,500,{fit:'cover',position:'attention'}).webp({quality:68}).toFile(`${D}/${x.id}.webp`);
   foto[x.id]={y:tem(m.Artist?.value).slice(0,90)||'Bilinmiyor',l:li,lu:m.LicenseUrl?.value,s:g.descriptionurl}}catch{}}}));
 fs.writeFileSync(F,JSON.stringify(foto))}
console.log('fotoğraf',Object.values(foto).filter(f=>!f.yok).length,'elenen',Object.values(foto).filter(f=>f.yok).length);
