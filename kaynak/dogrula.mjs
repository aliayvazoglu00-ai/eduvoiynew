// Elle girilen her rakamı kendi kaynak sayfasında arar. Sonuç: veri/dogrulama.json
// `node kaynak/dogrula.mjs yeni`: yalnız listede olmayan adresleri okur, öbür kayıtlara dokunmaz
import fs from 'fs';import os from 'os';import path from 'path';import {execFileSync} from 'child_process';
// PDF kaynaklar için: pdftotext ile düz metin
const pdf=async r=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'dg-'));try{fs.writeFileSync(d+'/a.pdf',Buffer.from(await r.arrayBuffer()));execFileSync('pdftotext',['-layout',d+'/a.pdf',d+'/a.txt'],{stdio:'ignore'});return fs.readFileSync(d+'/a.txt','latin1').replace(/ {2,}/g,' | ')}finally{fs.rmSync(d,{recursive:true})}};
import ULKE from '../veri/ulkeler.mjs';import UCRET from '../veri/ucretler.mjs';import {BURS,IHTIYAC} from '../veri/burslar.mjs';
const is={};const ek=(k,n,ad)=>{if(!k)return;const o=is[k]||={n:new Set(),ad:new Set()};o.ad.add(ad);n.filter(x=>x>0).forEach(x=>o.n.add(x))};
const metin=s=>[...(s||'').matchAll(/(?<![\d.,])\d{1,3}(?:\.\d{3})+(?:,\d\d)?|\d+,\d\d|\b\d{3}\b/g)].map(m=>+m[0].replaceAll('.','').replace(',','.'));
for(const [c,u] of Object.entries(ULKE)){if(u.ucret)ek(u.ucret.k,[...(u.ucret.a||[]),...(u.ucret.k2?[]:metin(u.ucret.y))],c+' ücret');if(u.gecim)ek(u.gecim.k,[u.gecim.ay,u.gecim.ay2,...metin(u.gecim.not)],c+' geçim');if(u.diploma)ek(u.diploma.k,[],c+' diploma');for(const t of u.tarih||[])ek(t.k,[],c+' tarih '+t.t)}
for(const [i,r] of Object.entries(UCRET))ek(r[5],[r[0],r[1],...metin(r[4])],i);
for(const b of BURS)for(const [,k] of b.k)ek(k,[],'burs '+b.id);for(const [i,,k] of IHTIYAC)ek(k,[],'destek '+i);
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36';
const YENI=process.argv[2]==='yeni',eski=YENI?JSON.parse(fs.readFileSync('veri/dogrulama.json','utf8')):{};
const sonuc={};await Promise.all(Object.entries(is).filter(([k])=>!eski[k]).map(async([k,o],i)=>{await new Promise(r=>setTimeout(r,i*150));let d;
 try{const r=await fetch(k,{headers:{'user-agent':UA,'accept-language':'en'},signal:AbortSignal.timeout(25000)});const t=(/pdf/.test(r.headers.get('content-type')||'')?await pdf(r):await r.text()).replace(/<script(?![^>]*json)[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ');
  const say=new Set([...t.matchAll(/\d+(?:[.,’'\s\u00a0\u202f]\d{3})*(?:[.,]\d{1,2})?/g)].map(m=>{let x=m[0].replace(/[’'\s\u00a0\u202f]/g,'');const e=x.match(/[.,](\d{1,2})$/);x=x.replace(/[.,]\d{1,2}$/,'').replace(/[.,]/g,'');return +(x+(e?'.'+e[1]:''))}));
  d={http:r.status,tip:r.headers.get('content-type')?.split(';')[0],uzun:t.length,var:[...o.n].filter(n=>say.has(n)),yok:[...o.n].filter(n=>!say.has(n))}}catch(e){d={http:0,hata:String(e.cause?.code||e.message)}}
 sonuc[k]={icin:[...o.ad],...d}}));
fs.writeFileSync('veri/dogrulama.json',JSON.stringify({...eski,...sonuc},null,1));
for(const [k,s] of Object.entries(sonuc))console.log(s.http===200&&!s.yok?.length?'OK ':'BAK',s.http,s.icin.slice(0,2).join('+'),'var',(s.var||[]).join(' '),'YOK',(s.yok||[]).join(' ')||'-',s.uzun<3000?'KISA '+s.uzun:'',s.hata||'',k.slice(0,95));
