// Fotoğrafı olmayan üniversitelere Commons kategorisinden (Wikidata P373) yatay adaylar. Arama sunucusunu kullanmaz. Seçim gözle yapılıp foto-secim.json'a yazılır
import fs from 'fs';import {al,api,tem,serbest} from './commons.mjs';
const J=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{},uni=J('veri/uni.json'),foto=J('veri/foto.json'),ele=new Set(J('veri/foto-ele.json')),SEC=J('veri/foto-secim.json'),K='veri/ham-aday',A=J(K+'.json');
fs.mkdirSync(K,{recursive:true});const N=+process.env.N||1200;
const L=uni.sort((a,b)=>(b.oa?.h||0)-(a.oa?.h||0)).slice(0,N).filter(u=>u.q&&(!foto[u.id]||foto[u.id].yok||ele.has(u.id))&&!SEC[u.id]&&!A[u.id]?.length&&A[u.id]!==0);const kucuk=process.env.KUCUK,ko=kucuk?J('veri/ham-kucuk.json'):{};if(kucuk){const b=J('veri/ham-boy.json');L.length=0;L.push(...uni.filter(u=>{const s=foto[u.id]?.s;if(!s||ko[u.id]||!u.q)return 0;const w=b[decodeURIComponent(s.split('File:')[1]).replace(/_/g,' ')];return w&&Math.min(w[0],w[1]*1.6)<1100}))}
if(process.env.IDS){const I=new Set(J(process.env.IDS));L.length=0;L.push(...uni.filter(u=>I.has(u.id)&&u.q&&!A[u.id]?.length&&!ko[u.id]))}
console.log('aranacak',L.length);
const KOTU=/logo|NARA|Colleges and Universities|News Photo|SLNSW|LCCN|homecoming|panetta|sarawak|malaysia|dubai|coat|seal|map|plan|portrait|professor|dr\.|prof|signature|medal|book|diagram|chart|19[0-6]\d|18\d\d|postcard|engraving|team|football|student|ceremon|conference|protest|visit|president|statue|bust|plaque|sign\b|flag|poster|concert|meeting|award/i,IYI=/campus|building|main|hall|library|aerial|tower|entrance|facade|college|palazzo|gebäude|haupt|edificio|rektorat|bâtiment|faculty|school|cent(er|re)|university|universit/i;
const uygun=q=>Object.values(q?.pages||{}).filter(g=>g.ns===6).map(g=>({t:g.title.slice(5),...g.imageinfo?.[0]})).filter(g=>g.width>=(process.env.KUCUK?1600:1200)&&g.width/g.height>1.2&&g.width/g.height<2.2&&/jpeg/.test(g.mime)&&!KOTU.test(g.t)&&serbest(tem(g.extmetadata?.LicenseShortName?.value))).map(g=>({...g,p:(g.t.match(new RegExp(IYI,'gi'))||[]).length+(/20[12]\d/.test(g.t)?.5:0)})).sort((a,b)=>b.p-a.p);
const kat=c=>api({generator:'categorymembers',gcmtitle:'Category:'+c,gcmtype:'file|subcat',gcmlimit:200,iiurlwidth:330});
for(let i=0;i<L.length;i+=50){const p=L.slice(i,i+50),r=await al('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims|sitelinks&sitefilter=commonswiki&ids='+p.map(u=>u.q).join('|'));if(!r)continue;const E=JSON.parse(r).entities;
 for(const u of p){const c=E[u.q]?.claims?.P373?.[0]?.mainsnak?.datavalue?.value||(E[u.q]?.sitelinks?.commonswiki?.title.match(/^Category:(.+)/)||[])[1];if(!c){A[u.id]=0;console.log(u.id,'kategori yok');continue}
  const q=await kat(c);if(!q){console.log(u.id,'yanıt yok');continue}let G=uygun(q);
  const alt=Object.values(q.pages||{}).filter(g=>g.ns===14).map(g=>g.title.slice(9)).map(t=>({t,p:/^(buildings|campus|exterior|architecture)|(buildings|campus)\b/i.test(t)?2:/main building|hauptgeb|old main|library|hall|campus|building/i.test(t)?1:0})).filter(x=>x.p&&!KOTU.test(x.t)).sort((a,b)=>b.p-a.p);
  if(alt[0]&&G.length<3){const q2=await kat(alt[0].t);G=[...uygun(q2),...G]}
  const S=[];for(const [n,g] of G.slice(0,3).entries()){const b=await al(g.thumburl);if(b){fs.writeFileSync(`${K}/${u.id}-${n}.jpg`,b);S.push(g.t)}}
  A[u.id]=S.length?S:0;if(kucuk){ko[u.id]=1;fs.writeFileSync('veri/ham-kucuk.json',JSON.stringify(ko))}fs.writeFileSync(K+'.json',JSON.stringify(A));console.log(u.id,S.length)}}
console.log('BİTTİ');
