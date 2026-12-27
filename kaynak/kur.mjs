// Avrupa Merkez Bankası günlük kuru (Frankfurter üzerinden) → veri/kur.json. Kullanım: npm run kur
// Bankanın yayımlamadığı para birimleri eski değerinde kalır; sitede kullanılan biri eksikse yazmadan durur.
import fs from 'fs';import ULKE from '../veri/ulkeler.mjs';import UCRET from '../veri/ucretler.mjs';import {GIDER} from '../veri/tahmin.mjs';
const Y=process.env.KUR_DOSYA||'veri/kur.json',eski=JSON.parse(fs.readFileSync('veri/kur.json','utf8'));
const r=await fetch(process.env.KUR_URL||'https://api.frankfurter.dev/v1/latest?base=EUR',{signal:AbortSignal.timeout(20000)});
if(!r.ok)throw Error('kur alınamadı: '+r.status);const v=await r.json();
if(v.base!=='EUR'||!/^\d{4}-\d\d-\d\d$/.test(v.date)||v.date<eski.date)throw Error('beklenmeyen kur yanıtı: '+v.base+' '+v.date);
const kul=new Set(['TRY','USD','GBP',...Object.values(UCRET).map(u=>u[2])]);
for(const c in ULKE){const u=ULKE[c],g=u.gecim||GIDER[c];if(u.ucret||g){kul.add(u.para);if(g?.p)kul.add(g.p)}}
kul.delete('EUR');
const eksik=[...kul].filter(p=>!(v.rates?.[p]>0));if(eksik.length)throw Error('kuru eksik: '+eksik.join(', '));
// tek seferde %20'den büyük değişim büyük olasılıkla hatalı veridir
const sicra=[...kul].filter(p=>Math.abs(v.rates[p]/eski.rates[p]-1)>.2);if(sicra.length&&!process.env.ZORLA)throw Error('olağan dışı değişim (doğruysa ZORLA=1): '+sicra.join(', '));
fs.writeFileSync(Y,JSON.stringify({amount:1,base:'EUR',date:v.date,rates:{...eski.rates,...v.rates}}));
console.log(eski.date,'→',v.date,'güncellenen',Object.keys(v.rates).length,'eski kalan',Object.keys(eski.rates).filter(p=>!v.rates[p]).join(' ')||'yok');
