// Sıralama, öğrenci, kadro ve başvuru ücreti olguları -> veri/olgu.json
// Kaynaklar: Vikipedi (CC BY-SA 4.0), HESA (CC BY 4.0, Vikipedi şablonu üzerinden), IPEDS (kamu malı), Fransa Yükseköğretim Bakanlığı (Licence Ouverte), CWTS Leiden (CC0)
// Kullanım: HAM=<açık veri klasörü> node kaynak/olgu.mjs
import fs from 'fs';
const H=process.env.HAM||'veri/ham-prog/acik',J=f=>JSON.parse(fs.readFileSync(f)),uni=J('veri/uni.json'),V=J('veri/ham-prog/viki.json'),S=J('veri/ham-prog/sablon.json'),ROR=J('veri/ham-prog/ror.json');
const csv=(f)=>{const t=fs.readFileSync(H+'/'+f,'utf8').replace(/^﻿/,''),R=[];let r=[],c='',q=0;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=0}else c+=x}else if(x==='"')q=1;else if(x===','){r.push(c);c=''}else if(x==='\n'){r.push(c.replace(/\r$/,''));R.push(r);r=[];c=''}else c+=x}if(c||r.length){r.push(c);R.push(r)}const b=R[0].map(s=>s.trim());return R.slice(1).filter(r=>r.length>=b.length-1).map(r=>Object.fromEntries(b.map((k,i)=>[k,(r[i]??'').trim()])))};
const sab=k=>S['Template:'+k]||'';
const hesa=k=>{const m={};for(const x of sab(k).matchAll(/^\s*\|\s*(\d+)\s*=\s*([\d,]+)/gm))m[x[1]]=+x[2].replace(/,/g,'');return m};
const HE={s:hesa('HESA student population'),u:hesa('HESA undergraduate population'),p:hesa('HESA postgraduate population'),a:hesa('HESA academic staff population')};
const temiz=t=>t.replace(/<!--[\s\S]*?-->/g,'').replace(/<ref[^>]*\/>/gi,'').replace(/<ref[\s\S]*?(<\/ref>|$)/gi,'')
 .replace(/\{\{\s*HESA (student|undergraduate|postgraduate|academic staff) population\s*\|\s*INSTID\s*=\s*(\d+)[^}]*\}\}/gi,(_,k,i)=>HE[{student:'s',undergraduate:'u',postgraduate:'p','academic staff':'a'}[k.toLowerCase()]][i]||'')
 .replace(/\{\{\s*HESA (staff )?year\s*\}\}/gi,'2024/25').replace(/\{\{\s*(?:formatnum:|nowrap\||circa\||nobr\||small\||nts\||val\|)([^{}|]*)[^{}]*\}\}/gi,'$1').replace(/\{\{[^{}]*\}\}/g,'').replace(/\{\{[^{}]*\}\}/g,'').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,'$1').replace(/'{2,}/g,'').replace(/&nbsp;|&thinsp;/g,' ');
// parametre yalnız kendi satırında aranır; boşsa sonraki satıra taşmaz
const par=(m,ad)=>{const x=m.match(new RegExp('^[ \\t]*\\|[ \\t]*'+ad+'[ \\t]*=[ \\t]*(\\S.*)$','mi'));return x&&!/^\|/.test(x[1])?x[1]:null};
const yilOf=t=>{const y=[...t.matchAll(/\b(20[0-2]\d)(?:\s*[-–/]\s*(\d{4}|\d{2}))?\b/g)].map(x=>+x[1]);return y.length?Math.max(...y):null};
const sayi=(m,ad)=>{const h=par(m,ad);if(!h)return null;const t=temiz(h).split(/<br|\/ ?<|;/i)[0].replace(/<[^>]+>/g,' ');if(/million|lakh|%/i.test(t))return null;const x=t.match(/(?:^|[^\d.,])(\d{1,3}(?:[,.  ]\d{3})+|\d+)(?![\d%])/);if(!x)return null;const n=+x[1].replace(/\D/g,'');const k=t.slice(t.indexOf(x[1])+x[1].length);let y=yilOf(k);if(n>=1990&&n<=2030&&!y&&!/[,.]/.test(x[1]))return null;return {n,y}};
const sira=t=>{t=temiz(t).replace(/<[^>]+>/g,' ').replace(/\b(joint|tied|T-|th|st|nd|rd)\b/gi,'').replace(/[=*#~]/g,'').split('|')[0].trim();const x=t.match(/^(\d[\d,]*)\s*(?:[-–—]\s*(\d[\d,]*)|(\+))?/);if(!x)return null;const a=+x[1].replace(/,/g,''),b=x[2]&&+x[2].replace(/,/g,'');if(!a||a>2500||(b&&b<=a))return null;return b?a+'–'+b:a+(x[3]||'')};
const merkezYil=(t)=>{const o={};for(const [k,ad]of[['a','Academic Ranking of World Universities'],['q','QS World University Rankings'],['t','Times Higher Education World University Rankings']]){for(const l of t.split('\n'))if(/\|\s*label\d+/.test(l)&&l.includes('[['+ad)&&!/Asia|Reput|Employ|Young|Under/i.test(l.split('<ref')[0])){const y=l.match(/\]\]'*\s*\((20\d\d)\)/)||l.match(/title=\s*(20\d\d) /)||l.match(/title=[^|}]*?(20\d\d)/);if(y){o[k]=+y[1];break}}}return o};
const MY={US:merkezYil(sab('Infobox US university ranking')),GB:merkezYil(sab('Infobox UK university rankings')),CA:merkezYil(sab('Infobox Canadian university rankings')),KR:merkezYil(sab('Infobox South Korean university ranking')),JP:merkezYil(sab('Infobox Japanese university ranking'))};
// şablon metninde yazan yıllar (Kanada, Kore ve Japonya şablonlarında yıl yalnız kaynakçada geçiyor)
Object.assign(MY,{CA:{a:2024,q:2025,t:2025},KR:{a:2025,q:2026,t:2026},JP:{a:2025,q:2026,t:2026}});
// kutuda sıralama yoksa düz metinden: "The 2026 QS World University Rankings ranked the university 29th in the world"
const AD={q:'QS World University Rankings',t:'(?:Times Higher Education|THE) World University Rankings',a:'Academic Ranking of World Universities'};
// Yedek: sıralama kutusu olmayan maddelerde düz yazıdan okur. Cümlede tek sıralama adı, tek yıl ve tek dünya sırası varsa alınır.
const YER='in the world|globally|worldwide|internationally|overall|in the QS|in the Times|in the Academic';
const duz=m=>{const t=temiz(m).replace(/<[^>]+>/g,' ').replace(/\n+[*#:]*/g,'¶').replace(/[ \t]+/g,' '),o={};
 for(const c of t.split(/¶|(?<=[a-z)\]\d])[.;] (?=[A-Z])|; /)){
  if(c.length>420||/subject|sustainab|employab|young|under 50|reputation|\bimpact\b|by field|master.s|MSc|MBA|program/i.test(c))continue;
  const ad=Object.keys(AD).filter(k=>new RegExp(AD[k]).test(c));if(ad.length!==1||(c.match(/World University Rankings|Academic Ranking/g)||[]).length>1)continue;
  const yl=[...new Set([...c.matchAll(/\b(20\d\d)(?:[–/-]\d\d(?:\d\d)?)?\b/g)].map(x=>+x[1]))];if(yl.length!==1||yl[0]<2023||yl[0]>2027)continue;
  const sr=[...c.matchAll(new RegExp(`(top |best |among the )?\\b(\\d{1,4}(?:st|nd|rd|th)?(?:[–-]\\d{1,4})?)(?:st|nd|rd|th)?(?: place)?(?: \\(tied\\))?,? (?:${YER})`,'gi'))].filter(x=>!(parseInt(x[2])>=2000&&parseInt(x[2])<2100));
  if(sr.length!==1||sr[0][1])continue;const r=sira(sr[0][2].replace(/(st|nd|rd|th)/g,''));if(r&&(!o[ad[0]]||yl[0]>o[ad[0]][1]))o[ad[0]]=[r,yl[0]]}
 return o};
const PR={q:['QS_W','QS'],t:['THE_W','THES_W','THE'],a:['ARWU_W','ARWU']},O={},sorun=[];
const ipKok=J('veri/ham-ipeds.json');
for(const u of uni){const o={},v=V[u.id];if(v?.m){const m=v.m.replace(/<!--[\s\S]*?-->/g,'');o.w=[v.t,v.z];
 for(const k in PR){let e;for(const p of PR[k]){for(let y=2027;y>=2022;y--){const r=par(m,p+'_'+y);const s=r&&sira(r);if(s){e=[s,y];break}}if(e)break;
   const r=par(m,p),s=r&&sira(r);if(!s)continue;let y=par(m,p+'_year');y=y&&yilOf(temiz(y));
   if(!y){const f=par(m,p+'_ref')||(r.includes('<ref')?r:'');y=yilOf((f.match(/title\s*=\s*([^|}]*)/)?.[1]||'')+' '+(f.match(/rankings?\/(?:arwu\/)?(20\d\d)/)?.[1]||''))}
   if(!y)y=/Infobox US university ranking/i.test(m)?MY.US[k]:/Infobox UK university rank/i.test(m)?MY.GB[k]:/Infobox Canadian university rank/i.test(m)?MY.CA[k]:/Infobox South Korean university rank/i.test(m)?MY.KR[k]:/Infobox Japanese university rank/i.test(m)?MY.JP[k]:null;
   if(y>=2022&&y<=2027){e=[s,y];break}}
  if(e)o[k]=e}
 const dm=u.id==='university-of-rhode-island'?{}:duz(m);for(const k in dm)if(!o[k]){o[k]=dm[k];(globalThis.dz??=[]).push(u.id+' '+k+' '+dm[k].join('/'))}
 for(const k of ['q','t','a'])if(o[k]&&o[k][1]<2023)delete o[k];
 const s=sayi(m,'students'),l=sayi(m,'undergrad'),y=sayi(m,'postgrad'),d=sayi(m,'doctoral'),p=sayi(m,'academic_staff')||sayi(m,'faculty');
 if(s&&s.n>=30){o.o=[s.n,s.y];if(l&&l.n<=s.n*1.02)o.l=[l.n,l.y||s.y];if(y&&y.n<=s.n*1.02)o.y=[y.n,y.y||s.y];if(o.l&&o.y&&o.l[0]+o.y[0]>s.n*1.05){delete o.l;delete o.y;sorun.push(u.id+' alt toplam')}}
 else if(l&&y&&l.n+y.n>=50){o.o=[l.n+y.n,l.y||y.y];o.l=[l.n,l.y];o.y=[y.n,y.y]}
 for(const k of ['l','y'])if(o[k]?.[1]&&o.o?.[1]&&Math.abs(o[k][1]-o.o[1])>=4)delete o[k];
 if(o.o?.[1]&&o.o[1]<2017){delete o.o;delete o.l;delete o.y}
 if(d&&o.o&&(!d.y||!o.o[1]||Math.abs(d.y-o.o[1])<4)&&d.n<=o.o[0]*.6&&d.n>=5)o.d=[d.n,d.y||o.o[1]];
 if(p&&p.n>=10&&(!p.y||p.y>=2017)&&(!o.o||p.n<=o.o[0]*1.2&&p.n>=o.o[0]/100))o.p=[p.n,p.y];else if(p&&p.n>=10)sorun.push(`${u.id} kadro ${p.n} öğrenci ${o.o?.[0]}`)}
 if(Object.keys(o).length)O[u.id]=o}
// ABD: IPEDS güz 2023 (Vikipedi rakamlarının yerine)
const IP={},ip=(f)=>Object.fromEntries(csv('z/'+f).map(r=>[r.UNITID,r])),ef=ip('drvef2023.csv'),ic=ip('IC2023.csv'),adm=ip('adm2023.csv'),is={};for(const r of csv('z/s2023_is.csv'))if(+Object.values(r)[1]===1)is[r.UNITID]=+r.HRTOTLT;
const N=x=>x===''||x==null||x==='.'?null:+x;
for(const u of uni.filter(u=>u.c==='US')){const id=String(u.ipeds||u.abd?.id||ipKok.find(x=>x[1]===u.q)?.[0]||'');const e=ef[id];if(!e)continue;const o=O[u.id]??={};o.ip=+id;
 if(N(e.ENRTOT)){o.o=[N(e.ENRTOT),2023];delete o.l;delete o.y;if(N(e.EFUG))o.l=[N(e.EFUG),2023];if(N(e.EFGRAD))o.y=[N(e.EFGRAD),2023]}
 if(N(e.PCTENRNR)!=null)o.u=[N(e.PCTENRNR),2023];if(N(e.STUFACR))o.f=[N(e.STUFACR),2023];if(is[id])o.p=[is[id],2023,'t'];
 const c=ic[id];if(c){if(N(c.APPLFEEU)!=null)o.bu=N(c.APPLFEEU);if(N(c.APPLFEEG)!=null)o.bg=N(c.APPLFEEG)}
 const a=adm[id];if(a){o.k={g:N(a.ADMCON1),s:N(a.ADMCON7),e:N(a.ADMCON8),t:N(a.ADMCON5),z:N(a.ADMCON2)};if(N(a.SATVR25)&&N(a.SATMT25))o.sat=[N(a.SATVR25)+N(a.SATMT25),N(a.SATVR75)+N(a.SATMT75)];if(N(a.ACTCM25))o.act=[N(a.ACTCM25),N(a.ACTCM75)]}}
// Fransa: bakanlık sayımı 2024–25
const FR=J(H+'/fr-eff.json'),frq={};for(const r of Object.values(FR))if(r.etablissement_id_wikidata)frq[r.etablissement_id_wikidata]=r;
for(const u of uni.filter(u=>u.c==='FR')){const r=frq[u.q];if(!r?.effectif_total)continue;const o=O[u.id]??={},t=r.effectif_total;o.o=[t,2024];delete o.l;delete o.y;delete o.d;if(r.cursus_lmdl)o.l=[r.cursus_lmdl,2024];if(r.cursus_lmdm)o.y=[r.cursus_lmdm+(r.cursus_lmdd||0),2024];if(r.cursus_lmdd)o.d=[r.cursus_lmdd,2024];if(r.mobilite_internm)o.u=[Math.round(r.mobilite_internm/t*100),2024];o.fr=1}
// Leiden: en çok atıf alan %10'a giren yayın sayısına göre sıra
const L=csv('leiden.csv').map(r=>({r:r.Id_ror,n:+r.P_top10_SI,p:r.PP_top10_SI,u:r.Url_university})).sort((a,b)=>b.n-a.n);const lr={};L.forEach((x,i)=>lr[x.r]=[i+1,x.p,+x.u.split('/').pop()]);
for(const u of uni){const x=lr[ROR[u.id]];if(x)(O[u.id]??={}).c=x}
// Sıralar Vikipedi'den değil resmî listelerden (kaynak/sira.mjs). Yılı yazmayan öğrenci sayısı THE'deki sayıdan çok uzaksa veya hiç yoksa THE'ninki kullanılır.
const SR=J('veri/sira.json');
for(const u of uni){const s=SR[u.id],o=O[u.id]??={};for(const k of 'qta'){delete o[k];if(s?.[k])o[k]=s[k]}
 const v=o.o?.[0];if(s?.o&&(!v||(o.o[1]==null&&(s.o/v>1.7||s.o/v<.6)))){o.o=[s.o,null];o.th=1;delete o.l;delete o.y;delete o.d}
 if(o.o&&o.o[1]==null&&!o.th&&o.o[0]<500){delete o.o;delete o.l;delete o.y;delete o.d}
 if(!Object.keys(o).length)delete O[u.id]}
fs.writeFileSync('veri/olgu.json',JSON.stringify(O));
const say=k=>Object.values(O).filter(o=>o[k]!=null).length;console.log('Leiden toplam',L.length,'yıllar',MY,Object.fromEntries('q t a c o l y d p u f bu bg sat act k'.split(' ').map(k=>[k,say(k)])));console.log('düz metinden',globalThis.dz.length,globalThis.dz.join(' · '));console.log('sorun',sorun.length,sorun.slice(0,25).join(' · '));
