// Büyük üniversitelere kampüs galerisi. 1) node kaynak/galeri.mjs aday [N | kimlikler.json]  → veri/ham-gal/ID-n.jpg  2) gözle seçim: veri/galeri-secim.json {id:[dosya adları]}  3) node kaynak/galeri.mjs indir → public/foto/g + veri/galeri.json
import fs from 'fs';import sharp from 'sharp';import {al,api,tem,serbest} from './commons.mjs';
const J=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{},Y=(f,o)=>fs.writeFileSync(f,JSON.stringify(o)),K='veri/ham-gal',uni=J('veri/uni.json').sort((a,b)=>(b.oa?.h||0)-(a.oa?.h||0));
const KOTU=/logo|seal|coat|map|plan\b|portrait|professor|medal|book|diagram|chart|\b1[89]\d\d\b|postcard|engraving|team|football|soccer|basketball|ceremon|conference|protest|visit|president|statue|bust|plaque|\bsign\b|flag|poster|concert|meeting|award|speech|lecture by|hospital|museum|grave|bird|squirrel|flower|insect/i;
if(process.argv[2]==='aday'){fs.mkdirSync(K,{recursive:true});const A=J(K+'.json'),N=process.argv[3]||'60',I=/json$/.test(N)?new Set(J(N)):null,L=(I?uni.filter(u=>I.has(u.id)):uni.slice(0,+N)).filter(u=>u.q&&!A[u.id]);console.log('aranacak',L.length);
 // önce İngilizce Wikipedia maddesinin fotoğrafları, yoksa okulun kendi dilindeki madde
 const DIL={DE:'de',AT:'de',CH:'de',FR:'fr',IT:'it',ES:'es',PL:'pl',JP:'ja',KR:'ko',NL:'nl',BE:'nl',SE:'sv',DK:'da',NO:'no',FI:'fi',PT:'pt',CZ:'cs',HU:'hu'};
 for(let i=0;i<L.length;i+=50){const p=L.slice(i,i+50),r=await al('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks&ids='+p.map(u=>u.q).join('|'));if(!r)continue;const E=JSON.parse(r).entities;
  for(const u of p){const gor=new Set,G=[];for(const d of ['en',DIL[u.c]]){const t=d&&E[u.q]?.sitelinks?.[d+'wiki']?.title;if(!t||G.length>=4)continue;
    const q=await al(`https://${d}.wikipedia.org/w/api.php?`+new URLSearchParams({action:'query',format:'json',generator:'images',titles:t,gimlimit:150,prop:'imageinfo',iiprop:'url|extmetadata|size|mime',iiurlwidth:330}));if(!q)continue;
    for(const g of Object.values(JSON.parse(q).query?.pages||{})){const b=g.imageinfo?.[0],ad=g.title.replace(/^[^:]+:/,'');if(!b||!/commons\.wikimedia/.test(b.descriptionurl)||!/jpeg/.test(b.mime)||b.width<1500||b.width/b.height<1.2||b.width/b.height>2.4||KOTU.test(ad)||!serbest(tem(b.extmetadata?.LicenseShortName?.value)))continue;
     const k=ad.replace(/[\d_().-]+|jpe?g/gi,'').trim().slice(0,28);if(gor.has(k))continue;gor.add(k);G.push({t:ad,p:(/campus|building|hall|library|quad|tower|college|main|aerial|court|gebäude|university|palazzo|house|cent(er|re)/i.test(ad)?1:0),u:b.thumburl})}}
   G.sort((a,b)=>b.p-a.p);const S=[];for(const [n,g] of G.slice(0,+process.env.EN||6).entries()){const d=await al(g.u);if(d){fs.writeFileSync(`${K}/${u.id}-${n}.jpg`,d);S.push(g.t)}}
   A[u.id]=S;Y(K+'.json',A);console.log(u.id,S.length)}}}
if(process.argv[2]==='indir'){fs.mkdirSync('public/foto/g',{recursive:true});const S=J('veri/galeri-secim.json'),V=J('veri/galeri.json');
 for(const [id,T] of Object.entries(S)){const L=T.filter(t=>!V[id]?.some(x=>x.t===t));if(!L.length)continue;const r=await api({titles:L.map(t=>'File:'+t).join('|'),iiurlwidth:1280});if(!r)continue;V[id]??=[];
  for(const g of Object.values(r.pages||{})){const b=g.imageinfo?.[0];if(!b)continue;const d=await al(b.thumburl);if(!d)continue;const n=1+Math.max(0,...V[id].map(x=>x.n)),m=b.extmetadata||{};
   try{await sharp(d).rotate().resize(960,600,{fit:'cover',position:'attention'}).webp({quality:64,effort:5}).toFile(`public/foto/g/${id}-${n}.webp`)}catch(e){console.log(id,e.message.slice(0,60));continue}
   V[id].push({n,t:g.title.slice(5),y:tem(m.Artist?.value).slice(0,90)||'Bilinmiyor',l:tem(m.LicenseShortName?.value),lu:m.LicenseUrl?.value,s:b.descriptionurl});Y('veri/galeri.json',V)}
  console.log(id,V[id].length)}}
console.log('BİTTİ');
