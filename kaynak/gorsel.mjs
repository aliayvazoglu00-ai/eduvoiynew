// Büyük fotoğraf (1280x800) ve logolar: Wikimedia Commons, yalnız serbest lisans. Kaldığı yerden sürer.
import fs from 'fs';import sharp from 'sharp';import {al,tem,serbest} from './commons.mjs';
sharp.concurrency(2);const ham=process.env.HAM||'veri/ham';
const uni=JSON.parse(fs.readFileSync('veri/uni.json')),J=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};
const bilgi=async(ad,gen)=>{const b={};for(let i=0;i<ad.length;i+=25){const r=await al('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth='+gen+'&titles='+encodeURIComponent(ad.slice(i,i+25).map(x=>'File:'+x).join('|')));if(!r)continue;const j=JSON.parse(r),h={};for(const n of j.query.normalized||[])h[n.to]=n.from;for(const g of Object.values(j.query.pages))b[(h[g.title]||g.title).replace(/_/g,' ').slice(5)]=g.imageinfo?.[0]}return b};
const sira=async(A,n,f)=>{const q=[...A];await Promise.all(Array.from({length:n},async()=>{while(q.length)await f(q.shift())}))};
fs.mkdirSync('public/logo',{recursive:true});
// ---- logolar
const LF='veri/logo.json',logo=J(LF),lk=process.env.YALNIZ==='foto'?[]:uni.filter(u=>u.q&&!logo[u.id]);console.log('logo kalan',lk.length);
for(let i=0;i<lk.length;i+=50){const p=lk.slice(i,i+50),r=await al('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids='+p.map(u=>u.q).join('|'));if(!r)continue;
 const E=JSON.parse(r).entities,ad=new Map;for(const u of p){const v=k=>(E[u.q]?.claims?.[k]||[]).filter(c=>c.rank!=='deprecated').sort((a,b)=>(b.rank==='preferred')-(a.rank==='preferred')).map(c=>c.mainsnak?.datavalue?.value).filter(Boolean);ad.set(u,[...v('P154'),...v('P158')].slice(0,4))}
 const b=await bilgi([...new Set([...ad.values()].flat())],250);
 await sira(p,3,async u=>{const A=ad.get(u).map(n=>b[n.replace(/_/g,' ')]).filter(g=>g&&serbest(tem(g.extmetadata?.LicenseShortName?.value))&&g.thumburl).sort((x,y)=>{const o=g=>Math.max(g.width/g.height,g.height/g.width);return(o(x)>1.7)-(o(y)>1.7)});
  for(const g of A){if(g.width/g.height>4)continue;const k=await al(g.thumburl);if(!k)continue;try{const t=await sharp(k).trim({threshold:12}).toBuffer().catch(()=>null);if(!t)continue;
   const st=await sharp(t).flatten({background:'#fff'}).greyscale().stats();if(st.channels[0].mean>247&&st.channels[0].min>200)continue; // beyaz üstüne beyaz
   await sharp(t).resize(112,112,{fit:'inside',withoutEnlargement:false}).webp({quality:82}).toFile(`public/logo/${u.id}.webp`);logo[u.id]={s:g.descriptionurl,l:tem(g.extmetadata.LicenseShortName.value)};return}catch{}}
  logo[u.id]={yok:1}});fs.writeFileSync(LF,JSON.stringify(logo));console.log('logo',i+p.length,Object.values(logo).filter(x=>!x.yok).length)}
// ---- fotoğraflar
const F='veri/foto.json',foto=J(F),YF=ham+'-buyuk.json',bitti=J(YF),SEH=J('veri/foto-sehir.json'),SEC={...SEH,...J('veri/foto-secim.json')},yaz=()=>{fs.writeFileSync(F,JSON.stringify(foto));fs.writeFileSync(YF,JSON.stringify(bitti))};for(const u of uni)if(SEC[u.id]&&u.img!==SEC[u.id])u.img=SEC[u.id],foto[u.id]?.yok&&delete bitti[u.id],foto[u.id]?.yok&&delete foto[u.id];const guc=uni.filter(u=>u.img).sort((a,b)=>(b.oa?.h||0)-(a.oa?.h||0)),eksik=u=>!foto[u.id];
// eksikler, gözle yeniden seçilenler (ham-yenile.json) ve küçük boy inmiş dosyalar; tanınan üniversiteler önce
const YEN=new Set(fs.existsSync('veri/ham-yenile.json')?J('veri/ham-yenile.json'):[]),dar=new Set;for(const u of guc){const f=`public/foto/${u.id}.webp`;if(foto[u.id]?.w>1000&&fs.existsSync(f)&&(await sharp(f).metadata()).width<1000)dar.add(u.id)}
const sec=guc.filter(u=>!process.env.SECIM||SEC[u.id]).filter(u=>YEN.has(u.id)||dar.has(u.id)||(eksik(u)&&!bitti[u.id])).sort((a,b)=>YEN.has(b.id)-YEN.has(a.id)||!!(foto[a.id]?.w)-!!(foto[b.id]?.w));console.log('foto kalan',sec.length);
for(let i=0;i<sec.length;i+=25){const p=sec.slice(i,i+25),b=await bilgi(p.map(x=>x.img),1920);
 await sira(p,1,async x=>{const g=b[x.img.replace(/_/g,' ')];if(!g)return;const m=g.extmetadata||{},li=tem(m.LicenseShortName?.value);
  if(!serbest(li)||!/jpe?g|png|webp/.test(g.mime)||g.width<1000||g.width/g.height<.7){if(!foto[x.id]||foto[x.id].yok)foto[x.id]={yok:li||g.mime};bitti[x.id]=1;return}
  const k=await al(g.width>1920?g.thumburl:g.url);if(!k)return;try{const o=await sharp(k).rotate().toBuffer({resolveWithObject:true}),w=Math.min(1600,Math.floor(Math.min(o.info.width,o.info.height*1.6)/16)*16);await sharp(o.data).resize(w,w*.625,{fit:'cover',position:'attention'}).webp({quality:62,effort:5}).toFile(`public/foto/${x.id}.webp.t`);fs.renameSync(`public/foto/${x.id}.webp.t`,`public/foto/${x.id}.webp`);
   foto[x.id]={w,y:tem(m.Artist?.value).slice(0,90)||'Bilinmiyor',l:li,lu:m.LicenseUrl?.value,s:g.descriptionurl,...(SEH[x.id]===x.img?{sehir:1}:{})};bitti[x.id]=1;if(YEN.delete(x.id)){fs.writeFileSync('veri/ham-yenile.json',JSON.stringify([...YEN]));const e=J('veri/foto-ele.json');if(e.includes(x.id))fs.writeFileSync('veri/foto-ele.json',JSON.stringify(e.filter(y=>y!==x.id)))}yaz()}catch(e){console.log(x.id,e.message.slice(0,60))}});
 yaz();console.log('foto',i+p.length,Object.values(foto).filter(f=>!f.yok).length)}
console.log('BİTTİ');
