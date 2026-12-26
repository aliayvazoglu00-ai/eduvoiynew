// node kaynak/kurs.mjs "ad||liste adresleri||bağlantı regex||tutar regex(1 grup)||eski=>yeni ($=>sonek)" ... → bölüm sayfalarını gezer, yabancı öğrenci ücretlerinin dağılımını verir; aralık elle yazılır
// ADET: site başına bölüm sayısı (listeye eşit aralıkla dağıtılır), her siteye aynı anda en fazla 4 istek
import {execFile} from 'child_process';
const al=u=>new Promise(ok=>execFile('curl',['-sL','--compressed','-m','20','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/141.0',u],{maxBuffer:3e7},(e,o)=>ok(o||'')));
const duz=t=>t.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;|&#xA0;/gi,' ').replace(/&pound;|&#163;|&#xA3;/gi,'£').replace(/&euro;/g,'€').replace(/\s+/g,' ');
const N=+process.env.ADET||40;
await Promise.all(process.argv.slice(2).map(async a=>{const [ad,liste,bag,tut,dgs]=a.split('||'),L=new Set(),[d1,d2]=(dgs||'').split('=>');
 for(const l of liste.split(' ')){const t=await al(l);for(const m of t.matchAll(new RegExp(bag,'g')))try{const h=new URL(m[1].replace(/&amp;/g,'&'),l).href;L.add(d1==="$"?h+d2:d1?h.replace(d1,d2):h)}catch{}}
 let H=[...L];const top=H.length,ad2=Math.max(1,H.length/N);H=Array.from({length:Math.min(N,H.length)},(_,i)=>H[Math.floor(i*ad2)]);
 const D={};let bos=0,ornek='';const q=[...H];await Promise.all([1,2,3,4].map(async()=>{while(q.length){const u=q.shift(),x=await al(u),r=new RegExp(tut,'i'),m=duz(x).match(r)||x.match(r);if(!m){bos++;ornek||=u;continue}const n=+m[1].replace(/\D/g,'');(D[n]??=[]).push(u.replace(/\/$/,'').split('/').slice(-2).join('/'))}}));
 console.log(`## ${ad}: ${top} bölüm, ${H.length} bakıldı, ${bos} boş ${ornek}\n`+Object.keys(D).map(Number).sort((x,y)=>x-y).map(n=>`  ${n} ×${D[n].length} ${D[n].slice(0,4).join(', ')}`).join('\n'))}));
