// Birleşik Krallık lisans programları: Discover Uni (HESA/Jisc, CC BY 4.0). Çıktı: veri/ham-prog/gb.json {id:[{a,g,s,m}]}
import fs from 'fs';
const B='https://search-api-v2-prod-hxhpghhdg3dqdhft.uksouth-01.azurewebsites.net/api/v2',UA={'User-Agent':'static-site-build/1.0','Content-Type':'application/json'},bek=ms=>new Promise(z=>setTimeout(z,ms)),F='veri/ham-prog/gb-ham.json';
const post=async(u,b)=>{for(let i=0;i<4;i++){try{const r=await fetch(B+u,{method:'POST',headers:UA,body:JSON.stringify(b),signal:AbortSignal.timeout(40000)});if(r.ok)return await r.json();console.log(u,r.status);await bek(5000*(i+1))}catch(e){await bek(4000)}}return null};
const uni=JSON.parse(fs.readFileSync('veri/uni.json')).filter(u=>u.c==='GB'),I=await (await fetch(B+'/institutions',{headers:UA})).json();
const n=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,'and').replace(/\b(the|of|university|college london)\b/g,m=>m==='college london'?m:'').replace(/[^a-z0-9]/g,'');
const H={};for(const i of I)for(const a of [i.name,i.first_trading_name,i.legal_name,...i.other_names])if(a)H[n(a)]??=i.name;
const EL=JSON.parse(fs.existsSync('veri/prog-gb-ad.json')?fs.readFileSync('veri/prog-gb-ad.json'):'{}');
const D=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{};
const es=u=>EL[u.id]||H[n(u.ad)]||H[n((u.ad.match(/^(.*?),/)||[])[1])];console.log('eşleşmeyen:',uni.filter(u=>!es(u)).map(u=>u.id+' = '+u.ad).join(' ; '));
if(process.argv[2]!=='dene')for(const u of uni){const ad=es(u);if(!ad||D[u.id])continue;
 const L=await post('/search/',{query:'',selectedInstitutions:[ad],modeFullTime:true,modePartTime:false,locOnCampus:false,locDistanceLearning:false,regionScotland:false,regionWales:false,regionNorthernIreland:false,regionEngland:false,postcodeQuery:null,cityQuery:null});if(!L){console.log(u.id,'yok');continue}
 const ids=[...new Set(L.map(x=>x.courseId))],C=[];for(let i=0;i<ids.length;i+=100){await bek(500);const c=await post('/search/courses/',{courseIds:ids.slice(i,i+100)});if(c)C.push(...c)}
 D[u.id]=C.map(k=>({i:k.courseId,n:k.name,l:k.length,p:+(k.placementYear?.en!=='Not available'),y:+(k.abroad?.en!=='Not available'),s:(k.subjects||[]).map(x=>x.en)}));fs.writeFileSync(F,JSON.stringify(D));console.log(u.id,ids.length,C.length);await bek(400)}
