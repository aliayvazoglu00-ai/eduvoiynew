// Siteyi üç dilde kurar. Kaynaklar .dil/<dil>/ altına çevrilerek yazılır, uret.mjs her birinden ayrı süreçte çalışır.
import fs from 'fs';import path from 'path';import {spawn} from 'child_process';import {DILLER,DOSYA,sozluk,cevir,rakam} from './kaynak/dil.mjs';
const S=sozluk(),eksik=new Map(),i={en:0,de:1};
fs.writeFileSync('dil/ceviri.json',JSON.stringify(Object.fromEntries(S)));
for(const d of DILLER)for(const f of DOSYA){let s=fs.readFileSync(f,'utf8');
 if(d!=='tr')s=cevir(s,S,i[d],(p)=>eksik.set(p.k,f),f);
 if(d==='en'&&f==='veri/sart.mjs')s=s.replace(/'(\d[\d.,]*(?: – \d[\d.,]*)?(?: [€£¥]| [A-Z]{3})?)'/g,(m,x)=>`'${rakam(x)}'`);
 if(f==='src/dil.mjs')s=s.replace("DIL='tr'",`DIL='${d}'`);
 const y=path.join('.dil',d,f);fs.mkdirSync(path.dirname(y),{recursive:true});fs.writeFileSync(y,s)}
if(eksik.size){console.error(`çevrilmemiş ${eksik.size} parça:`);for(const [k,f] of [...eksik].slice(0,15))console.error(' ',f,k);if(!process.env.EKSIK)process.exit(1)}
const calis=(d,ortak)=>new Promise((r,x)=>spawn(process.execPath,[`.dil/${d}/uret.mjs`],{stdio:'inherit',env:{...process.env,ORTAK:ortak?'1':''}}).on('exit',k=>k?x(Error(d+' kurulamadı')):r()));
await calis('en',1);await Promise.all(['tr','de'].map(d=>calis(d)));
