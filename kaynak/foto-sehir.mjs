// Kampüs fotoğrafı olmayan okula, bulunduğu şehrin kendi Wikidata kaydındaki fotoğraf. ID → İngilizce Vikipedi'deki şehir maddesi (elle).
// node kaynak/foto-sehir.mjs → adlar, lisans ve küçük resim: veri/ham-fc/ID-n.jpg + veri/ham-fc.json; seçim gözle veri/foto-sehir.json'a
import fs from 'fs';const J=(f,d={})=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):d;
const S=JSON.parse(fs.readFileSync('veri/ham-sehir-ad.json')),T=[...new Set(Object.values(S))];
const q=`SELECT ?n ?p ?i WHERE { VALUES ?n { ${T.map(t=>JSON.stringify(t)+'@en').join(' ')} } ?a schema:name ?n; schema:isPartOf <https://en.wikipedia.org/>; schema:about ?c. VALUES ?p { wdt:P18 wdt:P8592 wdt:P5775 wdt:P8517 wdt:P3451 wdt:P948 } ?c ?p ?i }`;
const r=await fetch('https://query.wikidata.org/sparql?format=json',{method:'POST',headers:{'User-Agent':'static-site-build/1.0','Content-Type':'application/sparql-query; charset=utf-8',Accept:'application/sparql-results+json'},body:q});if(!r.ok)throw Error(r.status+' '+(await r.text()).slice(0,200));
const G={};for(const b of (await r.json()).results.bindings)(G[b.n.value]??=[]).push([b.p.value.split('/').pop(),decodeURIComponent(b.i.value.split('/').pop())]);
for(const [id,t] of Object.entries(S))console.log(id,'|',t,'|',(G[t]||[]).map(x=>x.join(':')).join(' ; ')||'YOK');fs.writeFileSync('veri/ham-sehir-bul.json',JSON.stringify(G));
if(process.argv[2]==='ad')process.exit(0);
const {al,api,tem,serbest}=await import('./commons.mjs'),K='veri/ham-fc',O=J(K+'.json'),SB=J('veri/foto-sehir.json');fs.mkdirSync(K,{recursive:true});
// `ara`: Wikidata'da uygun fotoğrafı olmayan şehirler için şehrin Vikipedi maddesinde kullanılan fotoğraflar
if(process.argv[2]==='ara'){for(const [id,t] of Object.entries(S).filter(([id])=>!SB[id]&&!O[id]?.length)){const d={};
  const r=await al('https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',titles:t,redirects:1,generator:'images',gimlimit:50,prop:'imageinfo',iiprop:'url|extmetadata|size|mime',iiurlwidth:330}));if(r)for(const p of Object.values(JSON.parse(r).query?.pages||{})){const b=p.imageinfo?.[0];if(b&&/jpe?g/.test(b.mime)&&b.descriptionurl.includes('commons.')&&b.width>=1100&&serbest(tem(b.extmetadata?.LicenseShortName?.value))&&b.width/b.height>1.15&&b.width/b.height<2.6)d[p.title.slice(5)]=b}
  O[id]=[];for(const [f,b] of Object.entries(d).slice(0,9)){const r=await al(b.thumburl);if(r){fs.writeFileSync(`${K}/${id}-${O[id].length}.jpg`,r);O[id].push(f)}}console.log(id,O[id].length);fs.writeFileSync(K+'.json',JSON.stringify(O))}console.log('ARAMA BİTTİ');process.exit(0)}
const V=Object.entries(S).filter(([id])=>!SB[id]&&!O[id]?.length),D=[...new Set(V.flatMap(([,t])=>(G[t]||[]).filter(x=>x[0]!=='P948').map(x=>x[1])))],B={};
for(let i=0;i<D.length;i+=50){const g=await api({titles:D.slice(i,i+50).map(x=>'File:'+x).join('|'),iiurlwidth:330});for(const p of Object.values(g?.pages||{}))if(p.imageinfo?.[0])B[p.title.slice(5)]=p.imageinfo[0]}
for(const [id,t] of V){O[id]=[];for(const [,f] of G[t]||[]){const b=B[f.replace(/_/g,' ')];if(!b||b.width<1000||!serbest(tem(b.extmetadata?.LicenseShortName?.value))||b.width/b.height<1.05||b.width/b.height>3.2||O[id].length>2)continue;
 for(let k=0;k<4;k++){const r=await fetch(b.thumburl,{headers:{'User-Agent':'static-site-build/1.0'}});if(r.ok){fs.writeFileSync(`${K}/${id}-${O[id].length}.jpg`,Buffer.from(await r.arrayBuffer()));O[id].push(f.replace(/_/g,' '));break}await new Promise(z=>setTimeout(z,((+r.headers.get('retry-after')||5)+1)*1000))}}}
fs.writeFileSync(K+'.json',JSON.stringify(O));console.log('BİTTİ',Object.values(O).filter(x=>x.length).length,'/',V.length,'yok:',V.filter(([i])=>!O[i].length).map(x=>x[0]).join(' '));
