// Fotoğrafı elenen bilinen üniversiteler için Commons'ta yatay adaylar arar; seçim gözle yapılıp veri/foto-secim.json'a yazılır
import fs from 'fs';import {al,api,tem,serbest} from './commons.mjs';
const J=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{},uni=J('veri/uni.json'),foto=J('veri/foto.json'),ele=new Set(J('veri/foto-ele.json')),K='veri/ham-aday',A=J(K+'.json'),ARA=J('veri/foto-ara.json');
fs.mkdirSync(K,{recursive:true});const N=+process.env.N||250;
const L=uni.sort((a,b)=>(b.oa?.h||0)-(a.oa?.h||0)).slice(0,N).filter(u=>(!foto[u.id]||foto[u.id].yok||ele.has(u.id))&&!A[u.id]?.length);if(process.env.KUCUK){const b=J('veri/ham-boy.json'),o=J('veri/ham-kucuk.json');L.length=0;L.push(...uni.filter(u=>{const s=foto[u.id]?.s;if(!s||o[u.id])return 0;const w=b[decodeURIComponent(s.split('File:')[1]).replace(/_/g,' ')];return w&&Math.min(w[0],w[1]*1.6)<1100}))}
console.log('aday aranacak',L.length);
for(const u of L){const q=await api({generator:'search',gsrsearch:(ARA[u.id]||u.ad.replace(/[-–].*Campus.*/,'')+' campus')+' filetype:bitmap',gsrnamespace:6,gsrlimit:20,iiurlwidth:330});
 if(!q){console.log(u.id,'arama yanıt vermedi');continue}
 const G=Object.values(q.pages||{}).sort((a,b)=>a.index-b.index).map(g=>({t:g.title.slice(5),...g.imageinfo?.[0]})).filter(g=>g.width>=(process.env.KUCUK?1600:1200)&&g.width/g.height>1.2&&g.width/g.height<2.2&&/jpeg/.test(g.mime)&&serbest(tem(g.extmetadata?.LicenseShortName?.value))).slice(0,3);
 const S=[];for(const [i,g] of G.entries()){const b=await al(g.thumburl);if(b){fs.writeFileSync(`${K}/${u.id}-${i}.jpg`,b);S.push(g.t)}}
 A[u.id]=S;fs.writeFileSync(K+'.json',JSON.stringify(A));if(process.env.KUCUK){const o=J('veri/ham-kucuk.json');o[u.id]=1;fs.writeFileSync('veri/ham-kucuk.json',JSON.stringify(o))}console.log(u.id,S.length)}
console.log('BİTTİ');
