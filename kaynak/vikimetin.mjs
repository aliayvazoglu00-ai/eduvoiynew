// Üniversitelerin İngilizce Wikipedia maddelerinin kaynak metni (sıralama, öğrenci ve kadro sayıları için). Çıktı: veri/ham-prog/viki.json {id:{t,m}}
import fs from 'fs';import {al} from './commons.mjs';
const F='veri/ham-prog/viki.json',D=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{},uni=JSON.parse(fs.readFileSync('veri/uni.json')).filter(u=>u.q&&!D[u.id]);
for(let i=0;i<uni.length;i+=50){const p=uni.slice(i,i+50),r=await al('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks&sitefilter=enwiki&ids='+p.map(u=>u.q).join('|'));if(!r)continue;const E=JSON.parse(r).entities,T={};
 for(const u of p){const t=E[u.q]?.sitelinks?.enwiki?.title;if(t)T[t]=u.id;else D[u.id]={yok:1}}
 let c={};for(let k=0;k<6;k++){const w=await al('https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,prop:'revisions',rvprop:'content|timestamp',rvslots:'main',titles:Object.keys(T).join('|'),...c}));if(!w)break;const j=JSON.parse(w);for(const g of j.query?.pages||[]){const m=g.revisions?.[0];if(m&&T[g.title])D[T[g.title]]={t:g.title,z:m.timestamp.slice(0,10),m:m.slots.main.content}}if(!j.continue)break;c=j.continue}
 fs.writeFileSync(F,JSON.stringify(D));console.log(i+p.length,Object.values(D).filter(x=>x.m).length)}
console.log('BİTTİ');
