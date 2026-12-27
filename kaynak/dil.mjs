// Çeviri aracı. Kaynak Türkçedir; metin parçaları buradan çıkar, dil/sozluk.txt içindeki karşılığıyla değişir.
// Parçada {1} {2}: şablondaki ifadeler; <1> <2>: özniteliği olan satır içi etiketler. Çeviride sıraları değişebilir.
// node kaynak/dil.mjs eksik  → çevrilmemiş parçaları listeler
import fs from 'fs';import path from 'path';import {parse} from 'acorn';
export const DILLER=['en','tr','de'];
export const DOSYA=['uret.mjs','src/dil.mjs','src/bolum.mjs','src/cizim.mjs','src/dal.mjs','src/kart.mjs','src/prog-alan.mjs','src/yedek.js','src/app.js','src/kure.js','kaynak/ortak.mjs','veri/ulkeler.mjs','veri/sart.mjs','veri/burslar.mjs','veri/tahmin.mjs','veri/ucretler.mjs'];
const ICI=new Set(['a','b','strong','em','i','br','span','small']),NIT=/(?:aria-label|alt|title|placeholder|content)="$/;
const gez=(n,f,ust)=>{if(!n||typeof n.type!=='string')return;f(n,ust);for(const k in n){if(k==='type')continue;const v=n[k];if(Array.isArray(v))v.forEach(x=>x&&gez(x,f,n));else if(v&&typeof v==='object'&&v.type)gez(v,f,n)}};
// kaynağı parçalara ayırır: [{a,b,jeton:[metin|{a,b,t:'i'|'e',on}]}]
export const parcala=s=>{const P=[],agac=parse(s,{ecmaVersion:'latest',sourceType:'module'});
 const isle=(C)=>{ // C: [{t:'m',a,b}|{t:'i',a,b}] metin ve ifadeler
  // karakter akışı: etiketleri ayır
  const J=[];let et=null,at=null;const son=()=>J.at(-1);
  for(const c of C){if(c.t==='i'){if(at)at.J.push({t:'i',a:c.a,b:c.b});else if(!et)J.push({t:'i',a:c.a,b:c.b});continue}
   let i=c.a,bas=i;while(i<c.b){
    if(at){if(s[i]==='"'){if(i>bas)at.J.push({t:'m',a:bas,b:i});P.push(at.J);at=null;bas=i+1}i++;continue}
    if(et){if(s[i]==='"'&&et.tir)et.tir=false;else if(s[i]==='"'&&NIT.test(s.slice(Math.max(et.a,i-16),i+1))){at={J:[]};bas=i+1}else if(s[i]==='"'){const q=s.indexOf('"',i+1);if(q>0&&q<c.b){i=q}else et.tir=true}else if(s[i]==='>'&&!et.tir&&s[i-1]!=='='){et.b=i+1;et.ad=/^<\/?([a-z0-9]+)/i.exec(s.slice(et.a,et.b))?.[1]?.toLowerCase();J.push(et);et=null;bas=i+1}i++;continue}
    if(s[i]==='<'&&/^<\/?[a-z!]/i.test(s.slice(i,i+3))){if(i>bas)J.push({t:'m',a:bas,b:i});et={t:'e',a:i};bas=i;i++;continue}
    i++}
   if(at){if(c.b>bas)at.J.push({t:'m',a:bas,b:c.b})}else if(!et&&c.b>bas)J.push({t:'m',a:bas,b:c.b})}
  // satır içi etiketlerle bölünen cümleleri birleştir
  let R=[];const bosalt=()=>{let d=0,dis=0,ic=0;for(const j of R){if(j.t==='e'){if(j.ad!=='br')d+=s[j.a+1]==='/'?-1:1}else if(j.t==='m'&&/[a-zçğıöşü]{2}/i.test(s.slice(j.a,j.b)))d===0?dis++:ic++}
   if(dis&&R.some(j=>j.t==='e')&&d===0)P.push(R);else{let K=[];for(const j of R){if(j.t==='e'){if(K.length)P.push(K);K=[]}else K.push(j)}if(K.length)P.push(K)}R=[]};
  for(const j of J){if(j.t==='e'&&!ICI.has(j.ad))bosalt();else R.push(j)}bosalt()};
 gez(agac,(n,u)=>{if(n.type==='Literal'&&typeof n.value==='string'){if(u?.type==='ImportDeclaration'||u?.type==='Property'&&u.key===n&&!u.computed)return;isle([{t:'m',a:n.start+1,b:n.end-1}])}
  else if(n.type==='TemplateLiteral'){const C=[];n.quasis.forEach((q,i)=>{if(q.end>q.start)C.push({t:'m',a:q.start,b:q.end});const e=n.expressions[i];if(e)C.push({t:'i',a:q.end,b:n.quasis[i+1].start})});isle(C)}});
 // uçlardaki ifade, etiket ve boşlukları at; anahtarı kur
 return P.map(J=>{J=J.map(j=>({...j}));const harf=j=>j.t==='m'&&/\S/.test(s.slice(j.a,j.b));
   if(!J.some(j=>j.t==='m'&&/[a-zçğıöşü]/i.test(s.slice(j.a,j.b))))return null;
   while(J.length&&!harf(J[0])&&J[0].t!=='i'&&!(J[0].t==='e'))J.shift();while(J.length&&J.at(-1).t==='m'&&!harf(J.at(-1)))J.pop();
   const m0=J[0],m1=J.at(-1);if(m0.t==='m')m0.a+=/^\s*/.exec(s.slice(m0.a,m0.b))[0].length;if(m1.t==='m')m1.b-=/\s*$/.exec(s.slice(m1.a,m1.b))[0].length;
   let k='',ni=0,ne=0;const I=[],T=[];for(const j of J){if(j.t==='m')k+=s.slice(j.a,j.b);else if(j.t==='i'){I.push(j);k+=`{${++ni}}`}else{const r=s.slice(j.a,j.b);if(/\s/.test(r)){T.push(j);k+=`<${++ne}>`}else k+=r}}
   return {a:m0.a,b:m1.b,k:k.replace(/\s+/g,' '),I,T}}).filter(Boolean).sort((x,y)=>x.a-y.a||y.b-x.b)};
// sözlük: "= türkçe" satırı, ardından en ve de satırları. "=" tek başına: aynen kalır
export const sozluk=()=>{const S=new Map();for(const f of fs.readdirSync('dil').filter(f=>/^sozluk.*\.txt$/.test(f))){const L=fs.readFileSync('dil/'+f,'utf8').split(/\r?\n/);for(let i=0;i<L.length;i++)if(L[i].startsWith('= ')){const k=L[i].slice(2),e=L[i+1],d=L[i+2];if(S.has(k)&&S.get(k).join()!==[e,d].join())console.warn('sözlükte iki kez:',f,k);S.set(k,[e,d]);i+=2}}return S};
const AYNI=new Set(fs.existsSync('dil/ayni.txt')?fs.readFileSync('dil/ayni.txt','utf8').split(/\r?\n/).filter(Boolean):[]);
export const supheli=k=>!AYNI.has(k)&&(/[çğıöşüÇĞİÖŞÜâîû’“”]/.test(k)||/[a-z]{2,}[ ,][a-z{<]*[a-z]{2,}/i.test(k)&&!/[=;{}]\s*[a-z-]+:|^[a-z-]+( [a-z-]+)*$/.test(k)||/^[A-Z][a-z]{2,}/.test(k)||/[}>] [a-z]{2,}/.test(k));
// yalnız rakam ve para içeren dizgeler İngilizcede yazım değiştirir
export const rakam=k=>k.replace(/\d[\d.,]*\d/g,x=>x.replace(/[.,]/g,c=>c==='.'?',':'.')).replace(/^([\d.,]+)( – ([\d.,]+))? ([€£¥$])$/,(m,a,_,b,p)=>p+a+(b?' – '+p+b:''));
export const cevir=(s,S,di,eksik,ad='')=>{const P=parcala(s);
 const yaz=(a,b)=>{let o='',i=a;for(const p of P){if(p.a<i||p.b>b||p.a<a)continue;let v=S.get(ad+'::'+p.k)??S.get(p.k);if(v)v=v[di];else{if(supheli(p.k))eksik?.(p,s);continue}
   o+=s.slice(i,p.a);let r='',y=0;for(const m of v.matchAll(/(?<!\$)\{(\d)\}|<(\d)>/g)){r+=v.slice(y,m.index);const j=m[1]?p.I[m[1]-1]:p.T[m[2]-1];if(!j)throw Error('sözlükte olmayan yer tutucu: '+p.k+' → '+v);r+=ic(j);y=m.index+m[0].length}r+=v.slice(y);
   o+=r;i=p.b}return o+s.slice(i,b)};
 // ifade ya da etiketin içi: kendini kapsayan parça değil, içindekiler çevrilir
 const ic=j=>yaz(j.a,j.b);
 return yaz(0,s.length)};
if(process.argv[2]==='eksik'){const S=sozluk(),G=new Map();let top=0;for(const f of DOSYA.concat(process.argv.slice(3))){if(!fs.existsSync(f))continue;const s=fs.readFileSync(f,'utf8');for(const p of parcala(s)){top++;if(S.has(p.k)||G.has(p.k)||!supheli(p.k))continue;G.set(p.k,[f,p.I.map(j=>s.slice(j.a+2,j.b-1)),p.T.map(j=>s.slice(j.a,j.b))])}}
 let f0='';const o=[];let n=0;for(const [k,[f,I,T]] of G){if(f!==f0)o.push('## '+(f0=f));o.push(`${++n}| ${k}${I.length?'   «'+I.map((x,i)=>`${i+1}=${x.length>46?x.slice(0,43)+'…':x}`).join(' ; ')+'»':''}`)}
 fs.writeFileSync('dil/ham-eksik.json',JSON.stringify([...G.keys()]));fs.writeFileSync('dil/ham-eksik.txt',o.join('\n'));console.log('parça',top,'eksik',G.size,'harf',[...G.keys()].join('').length)}
