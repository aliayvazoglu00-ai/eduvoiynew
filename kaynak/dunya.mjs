// OpenAlex (CC0) → ülke başına en çok yayın yapan eğitim kurumları
import fs from 'fs';
const U={DE:40,GB:60,NL:14,IT:32,FR:26,ES:22,CH:12,AT:12,SE:14,NO:8,DK:8,FI:10,BE:9,IE:9,PL:18,CZ:10,HU:10,PT:9,CA:32,AU:32,NZ:8,JP:20,KR:20,SG:4,HK:8,US:100};
const s='id,ror,display_name,display_name_alternatives,country_code,homepage_url,works_count,cited_by_count,summary_stats,geo,ids,type,topics,counts_by_year';
const h={};let x=Object.entries(U);
await Promise.all([0,1,2,3].map(async()=>{while(x.length){const [c,n]=x.shift();
 for(let k=0;k<3;k++){const r=await fetch(`https://api.openalex.org/institutions?filter=type:education,country_code:${c}&per-page=${Math.min(100,n*2)}&sort=works_count:desc&select=${s}`,{signal:AbortSignal.timeout(20000)}).catch(()=>0);
 if(r&&r.ok){h[c]=(await r.json()).results;break}console.log(c,r&&r.status);await new Promise(z=>setTimeout(z,1500))}}}));
fs.writeFileSync('veri/ham-openalex.json',JSON.stringify(h));for(const c in h)console.log(c,h[c].length,h[c].slice(0,U[c]).map(i=>i.display_name).join(' | ').slice(0,c=='US'?200:2500));
