// OpenAlex + College Scorecard + Wikidata → veri/uni.json (telifsiz/açık veri)
import fs from 'fs';
const J=f=>JSON.parse(fs.readFileSync(f)),W=(f,o)=>fs.writeFileSync(f,JSON.stringify(o));
const UA={'User-Agent':'static-site-build/1.0 (static site data build)'};
const get=async(u,n=4)=>{for(let k=0;k<n;k++){try{const r=await fetch(u,{headers:UA,signal:AbortSignal.timeout(25000)});if(r.ok)return r.json();if(r.status==429)await new Promise(z=>setTimeout(z,2500*(k+1)))}catch{}}console.log('HATA',u.slice(0,120));return null};
const hav=async(is,n,f)=>{const q=[...is];await Promise.all(Array.from({length:n},async()=>{while(q.length)await f(q.shift())}))};
const oa=J('veri/ham-openalex.json'),abd=J('veri/ham-abd.json');
const N={DE:40,GB:60,NL:13,IT:32,FR:26,ES:22,CH:11,AT:11,SE:14,NO:8,DK:8,FI:10,BE:9,IE:9,PL:18,CZ:10,HU:10,PT:9,CA:32,AU:32,NZ:8,JP:20,KR:20,SG:4,HK:8};
const YOK=/Pierre-et-Marie|Paris-Sud|Paris Diderot|Paris Descartes|Université de Lyon$|^University of London$|University of Tampere|Tampere University of Technology|Paul Sabatier|The University of Adelaide|Queen Square|University of Wales$|St George's, University|Duke-NUS|Open University of the Neth|University of South Australia|Institut National de la Recherche/;
// ABD araştırma verisi (ilk 600)
if(!fs.existsSync('veri/ham-us.json')){const t=[];await hav([1,2,3,4,5,6],3,async p=>{const r=await get(`https://api.openalex.org/institutions?filter=type:education,country_code:US&per-page=100&page=${p}&sort=works_count:desc&select=id,ror,display_name,country_code,homepage_url,works_count,cited_by_count,summary_stats,geo,ids,topics`);if(r)t.push(...r.results)});W('veri/ham-us.json',t)}
const us=J('veri/ham-us.json');
// IPEDS → Wikidata/ROR
if(!fs.existsSync('veri/ham-ipeds.json')){const r=await get('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent('SELECT ?i ?p ?r WHERE{?i wdt:P1771 ?p. OPTIONAL{?i wdt:P6782 ?r}}'));W('veri/ham-ipeds.json',r.results.bindings.map(b=>[b.p.value,b.i.value.split('/').pop(),b.r?.value]))}
const ip={};for(const [p,q,r] of J('veri/ham-ipeds.json'))if(!ip[p]||r)ip[p]={q,r};
const usR=Object.fromEntries(us.map(i=>[i.ror?.split('/').pop(),i]));
const L=[];
for(const c in N){let n=0;for(const i of oa[c]){if(n>=N[c])break;if(YOK.test(i.display_name))continue;n++;L.push({c,ad:i.display_name,oa:i,q:i.ids?.wikidata?.split('/').pop()})}}
for(const s of abd){const m=ip[s.id]||{};L.push({c:'US',ad:s['school.name'],s,oa:m.r&&usR[m.r],q:m.q})}
console.log('toplam',L.length,'wikidata yok',L.filter(x=>!x.q).length,'ABD OpenAlex',L.filter(x=>x.s&&x.oa).length);
// Wikidata varlıkları
const wd=fs.existsSync('veri/ham-wd.json')?J('veri/ham-wd.json'):{};
const ek=[...new Set(L.map(x=>x.q).filter(q=>q&&!wd[q]))],pk=[];for(let i=0;i<ek.length;i+=25)pk.push(ek.slice(i,i+25));
await hav(pk,1,async p=>{const r=await get(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|claims|sitelinks&languages=tr|en&sitefilter=trwiki|enwiki&ids=${p.join('|')}`);for(const q in r?.entities||{}){const e=r.entities[q],cl=e.claims||{},v=(P)=>(cl[P]||[]).filter(x=>x.rank!='deprecated'&&x.mainsnak.datavalue);
 const og=v('P2196').map(x=>({n:+x.mainsnak.datavalue.value.amount,y:x.qualifiers?.P585?.[0]?.datavalue?.value.time.slice(1,5)})).filter(x=>x.y).sort((a,b)=>b.y-a.y)[0];
 wd[q]={tr:e.labels?.tr?.value,en:e.labels?.en?.value,img:v('P18')[0]?.mainsnak.datavalue.value,kur:v('P571')[0]?.mainsnak.datavalue.value.time.slice(1,5),og,site:v('P856')[0]?.mainsnak.datavalue.value,trw:e.sitelinks?.trwiki?.title,bit:!!v('P576').length,ko:v('P625')[0]?.mainsnak.datavalue.value}}});
W('veri/ham-wd.json',wd);
const sl=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ł/g,'l').replace(/ø/g,'o').replace(/ß/g,'ss').replace(/&/g,'and').replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const gor=new Set(),out=[];
for(const x of L){const w=wd[x.q]||{},s=x.s,o=x.oa;let id=sl(x.ad);if(gor.has(id))id+='-'+(s?sl(s['school.city']):x.c.toLowerCase());if(gor.has(id))continue;gor.add(id);
 const top={};for(const t of (o?.topics||[]).slice(0,25)){const f=t.field?.display_name;if(f)top[f]=(top[f]||0)+t.count}
 const u={id,ad:x.ad,c:x.c,q:x.q,sehir:s?`${s['school.city']}, ${s['school.state']}`:o.geo?.city,la:s?s['location.lat']:o.geo?.latitude,lo:s?s['location.lon']:o.geo?.longitude,
  web:(s?.['school.school_url']?'https://'+s['school.school_url'].replace(/^https?:\/\//,''):o?.homepage_url||w.site),kur:w.kur&&+w.kur,tr:w.tr,img:w.img,kapali:w.bit||undefined,
  ogr:s?{n:s['latest.student.size'],lis:1}:w.og,oa:o&&{id:o.id.split('/').pop(),w:o.works_count,h:o.summary_stats?.h_index,m:o.summary_stats&&+o.summary_stats['2yr_mean_citedness'].toFixed(2),a:Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5).map(e=>e[0])}};
 if(s){const g=k=>s['latest.'+k]??undefined;u.abd={id:s.id,kabul:g('admissions.admission_rate.overall'),ucret:g('cost.tuition.out_of_state'),yurt:g('cost.roomboard.oncampus'),kitap:g('cost.booksupply'),tur:s['school.ownership'],orn:g('student.demographics.student_faculty_ratio'),mez:g('completion.completion_rate_4yr_150nt'),
  sat:g('admissions.sat_scores.25th_percentile.math')?[g('admissions.sat_scores.25th_percentile.critical_reading')+g('admissions.sat_scores.25th_percentile.math'),g('admissions.sat_scores.75th_percentile.critical_reading')+g('admissions.sat_scores.75th_percentile.math')]:undefined,
  act:g('admissions.act_scores.25th_percentile.cumulative')?[g('admissions.act_scores.25th_percentile.cumulative'),g('admissions.act_scores.75th_percentile.cumulative')]:undefined,
  bol:Object.entries(s).filter(([k,v])=>k.includes('program_percentage')&&v>.03).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>[k.split('.').pop(),+v.toFixed(3)])}}
 out.push(u)}
W('veri/uni.json',out);
console.log(out.length,'resimli',out.filter(u=>u.img).length,'TR ad',out.filter(u=>u.tr).length,'kapalı',out.filter(u=>u.kapali).map(u=>u.ad).join('; '),'koordinatsız',out.filter(u=>u.la==null).length);
console.log(JSON.stringify(out.find(u=>u.ad.includes('Munich'))),JSON.stringify(out.find(u=>/^Massachusetts Institute/.test(u.ad))));
