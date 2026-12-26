// ham-z-*.json → veri/zengin.json + veri/iklim.json (üniversite sayfası ek bölümleri)
import fs from 'fs';import KISI,{AD} from '../veri/kisiler.mjs';
const J=f=>JSON.parse(fs.readFileSync('veri/'+f)),U=J('uni.json'),nb=J('ham-z-nobel.json'),uy=J('ham-z-uye.json'),mz=J('ham-z-mezun.json'),ks=J('ham-z-kisi.json'),yy=J('ham-z-yayin.json'),ik=J('ham-z-iklim.json'),abd=J('ham-abd.json');
const DAL={Q38104:'Fizik',Q44585:'Kimya',Q80061:'Tıp',Q37922:'Edebiyat',Q35637:'Barış',Q47170:'Ekonomi'};
const AG={'Coimbra Grubu':'Coimbra Grubu','Russell Group':'Russell Group','Avrupa Araştırma Üniversiteleri Birliği':'LERU','Amerikan Üniversiteler Birliği':'AAU (Amerikan Üniversiteler Birliği)','Association of Pacific Rim Universities':'APRU','YERUN':'YERUN','U15 Canada':'U15 Kanada','German U15':'German U15','TU9':'TU9','Group of Eight':'Group of Eight','Una Europa':'Una Europa','Universitas 21':'Universitas 21','Worldwide Universities Network':'Worldwide Universities Network','4EU+ Alliance':'4EU+','CIVIS':'CIVIS','Eutopia Alliance':'EUTOPIA','Arqus European University Alliance':'Arqus','Enlight Alliance':'ENLIGHT','ENHANCE Alliance':'ENHANCE','Uluslararası Araştırma Üniversiteleri Birliği':'IARU','Unica Network':'UNICA','CESAER Association':'CESAER','Avrupa Araştırma Odaklı Üniversiteler Birliği':'The Guild'};
const SIRA=Object.values(AG),gid=x=>x.id??x['id'],ka={};for(const a of (Array.isArray(abd)?abd:Object.values(abd))){const k=a['latest.earnings.10_yrs_after_entry.median'];if(k)ka[gid(a)]=k}
const Q=p=>ks[p]?.[0],o={};let say={nb:0,km:0,y:0,ag:0,kz:0,ik:0};
const nm=new Map();for(const r of nb){const k=r.u,A=nm.get(k)||nm.set(k,new Map()).get(k);/* yılı olmayan kayıt gerçek ödül değildir (kurgu kişiler) */if(r.y&&!A.has(r.p)&&r.pLabel&&!/^Q\d/.test(r.pLabel))A.set(r.p,[r.pLabel,+r.y,DAL[r.a]])}
for(const u of U){const z={},N=nm.get(u.q);if(N?.size){z.nb=[...N.values()].sort((a,b)=>b[1]-a[1]);say.nb++}
 const K=(mz[u.q]||[]).filter(([p])=>!N?.has(p)&&ks[p]?.[3]==='Q5'&&KISI[Q(p)]&&!(u.id==='stanford-university'&&Q(p)==='Elon Musk')&&!(u.id==='harvard-university'&&/Chomsky|Keller/.test(Q(p)))).slice(0,6).map(([p])=>[AD[Q(p)]||Q(p),KISI[Q(p)]]);if(K.length){z.km=K;say.km++}
 const y=yy[u.oa?.id]?.y;if(y){const m=Object.fromEntries(y.map(x=>[x[0],x[1]])),A=[];for(let t=2014;t<=2025;t++)A.push(m[t]||0);if(A.every(x=>x>0)&&A.at(-1)>=100){z.y=A;say.y++}}
 const g=[...new Set(uy.filter(x=>x.k==='uye'&&x.u===u.q&&AG[x.vLabel]).map(x=>AG[x.vLabel]))].sort((a,b)=>SIRA.indexOf(a)-SIRA.indexOf(b));if(g.length){z.ag=g.slice(0,5);say.ag++}
 if(u.abd&&ka[u.abd.id]){z.kz=ka[u.abd.id];say.kz++}
 const k=(Math.round(u.la*4)/4)+','+(Math.round(u.lo*4)/4);if(ik[k]){z.ik=k;say.ik++}
 if(Object.keys(z).length)o[u.id]=z}
fs.writeFileSync('veri/zengin.json',JSON.stringify(o));fs.writeFileSync('veri/iklim.json',JSON.stringify(Object.fromEntries(Object.entries(ik).map(([k,v])=>[k,[v.t,v.y]]))));console.log(say,Object.keys(o).length);
const ad=new Set(Object.values(ks).map(x=>x[0]));console.log('listede olup veride olmayan:',Object.keys(KISI).filter(a=>!ad.has(a)).join(', '));
for(const i of ['university-of-bonn','harvard-university','politecnico-di-milano','university-of-tokyo','the-university-of-tokyo','stanford-university','university-of-bologna'])if(o[i])console.log(i,JSON.stringify({nb:o[i].nb?.length,km:o[i].km,ag:o[i].ag,y:o[i].y}));
