// Arayüz testleri: npm run test:arayuz (önce npm run build, ayrı pencerede npm run serve; bilgisayarda Chrome kurulu olmalı)
// Tek betik: npm run test:arayuz -- dil
import fs from 'fs';import {chromium} from 'playwright-core';
const sahte={context:()=>({browser:()=>({browserType:()=>({launch:o=>chromium.launch({channel:'chrome',...o})})})})};
// her betiğin çıktısı → [hatalar, açıklama]
const OKU={hepsi:c=>{const [s,n]=JSON.parse(c);return[s.filter(x=>!/^konsol:? temiz$/i.test(x)),n+' denetim']},
 dil:c=>{const [ilk,...h]=c.split('\n');return[h.filter(Boolean),ilk]},
 kart:c=>[c.split('\n').filter(x=>/kart\/|etiket\/|HATA/.test(x)),'küre kartı çakışması'],
 ust:c=>[c.split('\n').filter(x=>!/ 0\/(açık|kapalı)$/.test(x)),'üst çubuk taşması']};
try{await fetch('http://localhost:4391/')}catch{console.error('Yerel sunucu kapalı: npm run serve');process.exit(1)}
const sec=process.argv.slice(2),ad=sec.length?sec:Object.keys(OKU);let kotu=0;
for(const a of ad){const [h,b]=OKU[a](await (0,eval)('('+fs.readFileSync(new URL(a+'.js',import.meta.url),'utf8')+')')(sahte));kotu+=h.length;console.log([(h.length?'HATA ':'OK   ')+a+': '+b,...h].join('\n  '))}
process.exit(kotu?1:0);
