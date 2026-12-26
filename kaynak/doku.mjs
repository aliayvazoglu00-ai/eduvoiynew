// Küre katmanları (node kaynak/doku.mjs): NASA Blue Marble + Black Marble (kamu malı; three-globe paketindeki kopya) ve Natural Earth 1:10m kıyı ile sınırlar (kamu malı; world-atlas).
// kara: renk · isik: gece ışıkları · kiyi: kıyıya işaretli uzaklık (her yakınlıkta keskin kıyı) · sinir: ülke sınırına uzaklık · sekil.json: seçilen ülkenin çizgisi
import fs from 'fs';import sharp from 'sharp';import {createRequire} from 'module';import {feature,mesh} from 'topojson-client';import ULKE from '../veri/ulkeler.mjs';
const req=createRequire(import.meta.url),K='node_modules/three-globe/example/img/',W=4096,H=2048,B=8192,BH=4096,C='public/varlik/';sharp.cache(false);
const t10=req('world-atlas/countries-10m.json');
// 180° boylamını geçen halka açılır ve bir tur öteye de çizilir; yoksa kutup çevresinde sahte bir kuşak oluşur
const acik=r=>{if(r.some(p=>p[1]<-84))return[r];let e=0,o=r[0][0],az=1e9,ck=-1e9;const q=r.map(([x,y])=>{if(x+e-o>180)e-=360;else if(x+e-o<-180)e+=360;o=x+e;az=Math.min(az,o);ck=Math.max(ck,o);return[o,y]});return[q,...(az<-180?[q.map(([x,y])=>[x+360,y])]:[]),...(ck>180?[q.map(([x,y])=>[x-360,y])]:[])]};
const d=k=>k.flatMap(acik).map(r=>r.map(([x,y],i)=>`${i?'L':'M'}${((x+180)/360*B).toFixed(1)} ${((90-y)/180*BH).toFixed(1)}`).join('')).join('');
const poli=g=>g.type==='Polygon'?g.coordinates:g.type==='MultiPolygon'?g.coordinates.flat():g.type==='GeometryCollection'?g.geometries.flatMap(poli):[];
const cizim=async(ic)=>sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${B}" height="${BH}"><rect width="100%" height="100%"/>${ic}</svg>`),{unlimited:true,limitInputPixels:false}).toColourspace('b-w').removeAlpha().extractChannel(0).raw().toBuffer();
// Öklid uzaklığı (Felzenszwalb), en çok M piksel; iki geçiş
const uzaklik=(dolu,M)=>{const n=B*BH,g=new Uint8Array(n);for(let y=0;y<BH;y++){let u=M;for(let x=0;x<B;x++){const i=y*B+x;u=dolu(i)?0:Math.min(M,u+1);g[i]=u}u=M;for(let x=B-1;x>=0;x--){const i=y*B+x;u=dolu(i)?0:Math.min(M,u+1);if(u<g[i])g[i]=u}}
 const o=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t=0;for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){const X=x*2+a,Y=y*2+b;let e=M*M;for(let k=-M;k<=M;k++){const q=Y+k;if(q<0||q>=BH||k*k>=e)continue;const v=g[q*B+X];if(v*v+k*k<e)e=v*v+k*k}t+=Math.sqrt(e)}o[y*W+x]=t/4}return o};
const kara=await cizim(`<path fill="#fff" fill-rule="evenodd" d="${d(feature(t10,t10.objects.land??t10.objects.countries).features?.flatMap(f=>poli(f.geometry))??poli(feature(t10,t10.objects.land).geometry))}"/>`);
const S=await cizim(`<path fill="none" stroke="#fff" stroke-width="1.6" d="${d(mesh(t10,t10.objects.countries,(a,b)=>a!==b).coordinates)}"/>`);
const M=16,ic=uzaklik(i=>kara[i]<128,M),dis=uzaklik(i=>kara[i]>=128,M),sn=uzaklik(i=>S[i]>110,8);
const kiyi=Buffer.alloc(W*H),sinir=Buffer.alloc(W*H);for(let i=0;i<W*H;i++){kiyi[i]=Math.round(Math.max(0,Math.min(255,127.5+(ic[i]-dis[i])/M*127.5)));sinir[i]=Math.round(255*(1-Math.min(1,sn[i]/8)))}
// renk: gündüz görüntüsü, kabartma ve lacivert derecelendirme. Kara rengi denize taşırılır ki kıyıyı yalnız uzaklık alanı belirlesin
const ham=(f,k)=>{let s=sharp(K+f).resize(W,H,{kernel:'cubic'});return (k===1?s.toColourspace('b-w').extractChannel(0):s.removeAlpha().toColourspace('srgb')).raw().toBuffer()};
const [g,m,t0]=await Promise.all([ham('earth-night.jpg',3),ham('earth-blue-marble.jpg',3),ham('earth-topology.png',1)]);
const t=await sharp(t0,{raw:{width:W,height:H,channels:1}}).blur(1.1).extractChannel(0).raw().toBuffer();
const kr=(a,b,x)=>a+(b-a)*x,kis=x=>Math.max(0,Math.min(1,x)),renk=Buffer.alloc(W*H*3),isik=Buffer.alloc(W*H);
let R=new Float32Array(W*H*3),A=new Float32Array(W*H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,j=i*3,sol=y*W+(x?x-1:W-1),ust=(y?y-1:0)*W+x,iyi=ic[i]>3;
 const L=(m[j]*.3+m[j+1]*.5+m[j+2]*.2)/255,kab=((t[i]-t[sol])+(t[i]-t[ust]))/255*3.6;
 if(iyi){const l=kis(Math.pow(L,1.1)*.98+kab),mono=[kr(14,150,l),kr(40,190,l),kr(70,232,l)];for(let n=0;n<3;n++)R[j+n]=kr(mono[n],Math.min(255,m[j+n]*(1.18+kab*1.6)+8),.42);A[i]=1}
 isik[i]=Math.round(255*Math.pow(kis((g[j]-g[j+2]*.8-5)/70),.85))}
for(let k=0;k<14;k++){const R2=R.slice(),A2=A.slice();for(let y=1;y<H-1;y++)for(let x=0;x<W;x++){const i=y*W+x;if(A[i])continue;let n=0,a=0,b=0,c=0;for(const q of [i-1,i+1,i-W,i+W])if(A[q]){n++;a+=R[q*3];b+=R[q*3+1];c+=R[q*3+2]}if(n){A2[i]=1;R2[i*3]=a/n;R2[i*3+1]=b/n;R2[i*3+2]=c/n}}R=R2;A=A2}
for(let i=0;i<W*H;i++)for(let n=0;n<3;n++)renk[i*3+n]=A[i]?Math.max(0,Math.min(255,R[i*3+n])):[30,70,110][n];
const yaz=async(ad,b,ch,q)=>{for(const [e,w] of [['',W],['-k',W/2]]){const r=await sharp(b,{raw:{width:W,height:H,channels:ch}}).resize(w).webp({quality:q,effort:5}).toFile(`${C}kure-${ad}${e}.webp`);console.log(ad+e,Math.round(r.size/1024)+' KB')}};
await Promise.all([yaz('kara',renk,3,62),yaz('isik',isik,1,60),yaz('kiyi',kiyi,1,72),yaz('sinir',sinir,1,60)]);
// seçilen ülkenin çizgisi (1:50m, 0,05° yuvarlama)
const t50=req('world-atlas/countries-50m.json'),NO={US:840,GB:826,DE:276,NL:528,IT:380,FR:250,CH:756,AT:'040',SE:752,NO:578,DK:208,FI:246,BE:'056',IE:372,CA:124,AU:'036',JP:392,ES:724,PT:620,PL:616,CZ:203,HU:348,KR:410,NZ:554,SG:702,HK:344},o={};
for(const c in ULKE){const f=feature(t50,t50.objects.countries).features.find(f=>f.id===String(NO[c]));if(!f){console.log('şekil yok',c);continue}
 o[c]=poli(f.geometry).map(r=>{const q=[];for(const [x,y] of r){const p=[Math.round(x*20)/20,Math.round(y*20)/20],l=q.at(-1);if(!l||Math.hypot(p[0]-l[0],p[1]-l[1])>.12)q.push(p)}return q.flat()}).filter(r=>r.length>=10)}
fs.writeFileSync(C+'sekil.json',JSON.stringify(o));console.log('sekil',Math.round(fs.statSync(C+'sekil.json').size/1024)+' KB');
