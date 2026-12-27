// Gerçek zamanlı küre: WebGL2 ile gece görüntüsü ve atmosfer; üstünde İstanbul'dan çıkan yollar, üniversiteler ve ülke etiketleri.
import {DIL,yol} from './dil.mjs';
(async()=>{const kutu=document.querySelector('.kure'),not=document.querySelector('.kure-not');if(!kutu)return;
const kok=document.documentElement,hareket=matchMedia('(prefers-reduced-motion:reduce)');
let acilis=null,logo=null; // girisBitir veri inmeden de çağrılabilir
const beklemeSonu=()=>kok.classList.remove('kure-bekle');
const [gc,tv]=kutu.querySelectorAll('canvas'),ek=kutu.querySelector('.etiket-kat'),x=tv.getContext('2d'),R=Math.PI/180,YR=.86;
for(const olay of ['pointerdown','keydown','wheel','scroll','focusin','pagehide']){
 window.addEventListener(olay,girisBitir,{capture:true,passive:true,once:true});
}
let nok,ulke;try{[nok,ulke]=await Promise.all(['nokta','ulke-'+DIL].map(f=>fetch(`/varlik/${f}.json`).then(r=>r.json())))}catch{beklemeSonu();return}
let az=hareket.matches;
const IST=[29,41];let lo=az?14:7,la=az?38:36,TEL=innerWidth<760,W=0,r=0,o=1,sec=null;
// ---- WebGL: renk, gece ışığı, kıyıya ve sınıra uzaklık katmanları (kaynak/doku.mjs)
let gl=gc.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'}),U={},hazir=0,olcek=1;const KAT=['kara','isik','kiyi','sinir'];
const gkur=()=>{const der=(t,s)=>{const g=gl.createShader(t);gl.shaderSource(g,s);gl.compileShader(g);return g},p=gl.createProgram();
 gl.attachShader(p,der(gl.VERTEX_SHADER,`#version 300 es
 out vec2 v;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=q;gl_Position=vec4(q,0,1);}`));
 gl.attachShader(p,der(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 v;out vec4 c;uniform sampler2D kara,isik,kiyi,sinir;uniform vec2 m;uniform float px,var,safak;
 const float RP=6.2831853/8192.;
 void main(){vec2 p=v/${YR};float d=length(p);if(d>1.156){c=vec4(0);return;}vec3 L=normalize(vec3(.70-.94*safak,.60+.16*safak,.30-.77*safak)),H=vec3(.33,.62,1.);
 float yon=clamp(dot(normalize(vec3(p,.35)),L)*.5+.5,0.,1.),e=max(d-1.,0.);
 vec3 hale=H*(exp(-e*42.)*.70+exp(-e*11.)*.26)*(.10+yon*yon*1.2)*(1.-smoothstep(1.02,1.155,d));
 hale*=1.+safak*(.55+yon*yon);
 float ic=1.-smoothstep(1.-px*1.5,1.,d);vec3 k=vec3(0.);
 if(d<1.){float z=sqrt(1.-d*d),s=sin(m.y),q=cos(m.y),la=asin(clamp(z*s+p.y*q,-1.,1.)),lo=atan(p.x,z*q-p.y*s)+m.x;
 vec2 uv=vec2(lo/6.2831853+.5,.5-la/3.14159265);float ay=px/max(z,.14),lod=clamp(log2(ay*float(textureSize(kara,0).x)/6.2831853),0.,6.);
 float sd=(textureLod(kiyi,uv,lod).r-.5)*32.*RP,ka=smoothstep(-ay*.75,ay*.75,sd),cz=1.-smoothstep(ay*.35,ay*1.5,(1.-textureLod(sinir,uv,lod).r)*8.*RP);
 vec3 n=vec3(p,z);float g=dot(n,L),gun=smoothstep(-.12,.95,g);
 vec3 kr=textureLod(kara,uv,lod).rgb;kr*=kr;kr=max(mix(vec3(dot(kr,vec3(.3,.55,.15))),kr,1.45),0.);
 vec3 yer=kr*(.075+gun*1.05)*mix(vec3(.50,.80,1.35),vec3(1.05,1.,.93),gun);
 vec3 su=mix(vec3(.0045,.020,.055),vec3(.006,.040,.105),gun)+vec3(.006,.042,.075)*exp(min(sd,0.)/(5.*RP))*(.25+gun);
 float yan=max(dot(n,normalize(L+vec3(0,0,1))),0.);su+=vec3(.55,.75,1.)*(pow(yan,30.)*.030+pow(yan,200.)*.025);
 vec3 y=mix(su,yer,ka);
 y+=vec3(.42,.70,1.)*exp(-abs(sd)/(ay*1.3))*(.035+gun*.10);
 y+=vec3(.60,.80,1.)*cz*ka*(.05+gun*.10);
 float is=textureLod(isik,uv,lod).r,ha=textureLod(isik,uv,lod+3.).r,gece=1.-smoothstep(-.05,.55,g);
 y+=(vec3(1.,.70,.34)*is*is*1.7+vec3(1.,.52,.18)*ha*.22)*(.06+gece*.94);
 float f=1.-z;
 y+=safak*pow(f,4.)*(.08+pow(yon,8.)*1.8)*vec3(.35,.74,1.);y+=H*(pow(f,2.6)*.13+pow(f,7.)*.75)*(.05+smoothstep(-.35,.7,g)*1.05);
 y=1.-exp(-y*1.55);y=pow(y,vec3(1./2.2));k=mix(vec3(.02,.06,.12),y,var);}
 vec3 r=mix(hale,k,ic);r+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
 float al=max(ic,clamp(max(hale.b,hale.g),0.,1.));c=vec4(clamp(r,0.,1.)*step(.002,al),al);}`));
 gl.linkProgram(p);if(gl.getProgramParameter(p,gl.LINK_STATUS)){gl.useProgram(p);for(const k of ['m','px','var','safak'])U[k]=gl.getUniformLocation(p,k);
  // dokular ana iş parçacığı dışında çözülür, ekran kartına birer birer yüklenir (açılış takılmasın)
  const kk=TEL?'-k':'',iste=KAT.map(async a=>{const y=`/varlik/kure-${a}${kk}.webp`;try{return await createImageBitmap(await(await fetch(y)).blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{const g=new Image;g.src=y;await g.decode();return g}});
  (async()=>{for(let i=0;i<KAT.length;i++){const g=await iste[i];if(gl.isContextLost())return;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());i?gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,g):gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,g);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.uniform1i(gl.getUniformLocation(p,KAT[i]),i);g.close?.();await new Promise(r=>setTimeout(r,16))}
   hazir=performance.now();kutu.classList.remove('duz');girisBaslat();kutu.classList.add('hazir');ciz()})().catch(()=>{beklemeSonu();kutu.classList.add('duz','hazir')})}else gl=null};if(gl)gkur();
gc.addEventListener('webglcontextlost',e=>{e.preventDefault();hazir=0;girisBitir();kutu.classList.add('duz')});gc.addEventListener('webglcontextrestored',()=>gkur());
if(!gl){beklemeSonu();kutu.classList.add('duz','hazir')}
const SV={};let kd=null,rd=[];const kutuda=(e,p=0)=>{const k=kutu.getBoundingClientRect(),q=e.getBoundingClientRect();return[q.left-k.left-p,q.top-k.top-p,q.right-k.left+p,q.bottom-k.top+p]};let metin=[],mt=[],mb=[0,0,0,0];const boy=()=>{W=kutu.clientWidth;o=Math.min(devicePixelRatio||1,TEL?1.75:2);tv.width=tv.height=Math.round(W*o);gc.width=gc.height=Math.round(W*o*olcek);r=W/2*YR;const k=kutu.getBoundingClientRect();metin=[...document.querySelectorAll('.giris h1,.giris-yazi>p,.giris .ara-kutu')].map(e=>{const b=document.createRange();b.selectNodeContents(e);const q=(e.className?e:b).getBoundingClientRect();return[q.left-k.left-8,q.top-k.top-8,q.right-k.left+8,q.bottom-k.top+8]});const g=kutu.parentElement.getBoundingClientRect();mt=metin.slice(0,3);mb=mt.reduce((a,d)=>[Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[2],d[2]),Math.max(a[3],d[3])],[1e9,1e9,-1e9,-1e9]);metin.push([-9999,-9999,g.left-k.left+4,9999],[g.right-k.left-4,-9999,9999,9999]);
 // ülke şeridinin başlığı ve açık ülke kartı: küre etiketleri bunların altına girmez
 rd=[...document.querySelectorAll('.ray-ust h2,.ray-d')].map(e=>{const d=kutuda(e,8);d[1]-=14;return d});metin.push(...rd,[-9999,-9999,9999,g.top-k.top+80]);kd=sec?kutuda(not,6):null};
let s0,c0,sL,cL;
// noktalar bir kez birim vektöre çevrilir; karede yalnız çarpma toplama kalır
const vk=(a,b,y=1)=>{const l=a*R,p=b*R,c=Math.cos(p)*y;return[c*Math.cos(l),c*Math.sin(l),Math.sin(p)*y]},pv=v=>{const B=v[0]*cL+v[1]*sL;return[W/2+r*(v[1]*cL-v[0]*sL),W/2-r*(c0*v[2]-s0*B),s0*v[2]+c0*B]},pr=(a,b,y)=>pv(vk(a,b,y)),NV=nok.map(n=>vk(n[0],n[1]));
const onde=p=>p[2]>0||Math.hypot(p[0]-W/2,p[1]-W/2)>r;
// ---- ülke merkezleri ve yollar
const orta=a=>a.sort((p,q)=>p-q)[a.length>>1],M={};for(const c in ulke){const N=nok.filter(n=>n[2]===c);if(N.length)M[c]=[orta(N.map(n=>n[0])),orta(N.map(n=>n[1]))]}M.US=[-84,39];M.CA=[-79,45];
const vek=([a,b])=>{const p=b*R,l=a*R;return[Math.cos(p)*Math.cos(l),Math.cos(p)*Math.sin(l),Math.sin(p)]};
const yolKur=h=>{const A=vek(IST),B=vek(h),w=Math.acos(Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])),P=[],n=48,yk=Math.min(.32,.05+w*.2);for(let i=0;i<=n;i++){const t=i/n,a=Math.sin((1-t)*w)/Math.sin(w),b=Math.sin(t*w)/Math.sin(w),v=A.map((q,j)=>q*a+B[j]*b);P.push([Math.atan2(v[1],v[0])/R,Math.asin(Math.max(-1,Math.min(1,v[2])))/R,1+yk*Math.sin(Math.PI*t)])}return P};
const YOL=['GB','DE','IT','NL','SE','ES','FR','FI','PL','US','CA','JP','KR','AU'].filter(c=>M[c]).map((c,i)=>({c,P:yolKur(M[c]).map(p=>vk(...p)),f:i*.37%1}));
// ---- etiketler
const ETK=['DE','GB','IT','SE','ES','US','CA','JP','AU','PL'].filter(c=>M[c]).map(c=>{const u=ulke[c],a=document.createElement('button');a.type='button';a.tabIndex=-1;a.className='etiket';a.innerHTML=`<img src="/varlik/b/${c.toLowerCase()}.webp" width="20" height="15" alt="">${u.ad}`;a.onclick=()=>secim(c);ek.append(a);return{c,a,w:0,g:0,y:0}});
const ciz=(z=performance.now())=>{s0=Math.sin(la*R);c0=Math.cos(la*R);sL=Math.sin(lo*R);cL=Math.cos(lo*R);
 if(gl&&hazir){gl.viewport(0,0,gc.width,gc.height);gl.uniform2f(U.m,lo*R,la*R);gl.uniform1f(U.px,1/(r*o*olcek));gl.uniform1f(U.var,1);gl.uniform1f(U.safak,acilis?1-acilis.oran:0);gl.drawArrays(gl.TRIANGLES,0,3)}
 // Yol ve etiket katmanı görünür olana dek yalnız yerküreyi çiz.
 if(acilis&&z-acilis.t<1800)return;
 x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,W);
 const k=W>700?1.25:.95;
 if(sec&&SEK?.[sec]){x.beginPath();for(const h of SV[sec]??=SEK[sec].map(h=>{const V=[];for(let i=0;i<h.length;i+=2)V.push(vk(h[i],h[i+1]));return V})){let on=0;const P=[];for(const v of h){const p=pv(v);if(p[2]<0){const X=p[0]-W/2,Y=p[1]-W/2,b=r/(Math.hypot(X,Y)||1);P.push([W/2+X*b,W/2+Y*b])}else{on=1;P.push(p)}}if(!on)continue;P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath()}
  x.fillStyle='rgba(74,118,255,.34)';x.fill();x.strokeStyle='rgba(178,200,255,.95)';x.lineWidth=1.3;x.lineJoin='round';x.stroke()}
 const nokta=(f,b,renk)=>{x.beginPath();for(let i=0;i<nok.length;i++){const v=NV[i],B=v[0]*cL+v[1]*sL;if(s0*v[2]+c0*B<.06||!f(nok[i][2]))continue;const X=W/2+r*(v[1]*cL-v[0]*sL),Y=W/2-r*(c0*v[2]-s0*B);if(X<0||Y<0||X>W||X>mb[0]&&X<mb[2]&&Y>mb[1]&&Y<mb[3]&&mt.some(d=>X>d[0]&&X<d[2]&&Y>d[1]&&Y<d[3]))continue;x.moveTo(X+b,Y);x.arc(X,Y,b,0,7)}x.fillStyle=renk;x.fill()};
 nokta(c=>c!==sec,k,sec?'rgba(214,232,255,.38)':'rgba(232,243,255,.8)');if(sec)nokta(c=>c===sec,k*1.7,'#fff');
 x.lineCap='round';for(const y of YOL){const on=!sec||y.c===sec,P=y.P.map(pv);x.beginPath();let a=0;for(const p of P){if(onde(p)){a?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);a=1}else a=0}x.strokeStyle=on?'rgba(255,255,255,.42)':'rgba(255,255,255,.1)';x.lineWidth=y.c===sec?2:1.1;x.stroke();
  if(on&&!az){const t=((z/4200+y.f)%1),i0=Math.floor(t*48);for(let j=0;j<7;j++){const i=i0-j;if(i<1)break;const p=P[i],q=P[i-1];if(!onde(p)||!onde(q))continue;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(p[0],p[1]);x.strokeStyle=`rgba(150,184,255,${.95*(1-j/7)})`;x.lineWidth=2;x.stroke()}}}
 const i=pr(...IST);if(i[2]>0){x.beginPath();x.arc(i[0],i[1],7,0,7);x.fillStyle='rgba(91,136,255,.45)';x.fill();x.beginPath();x.arc(i[0],i[1],3.4,0,7);x.fillStyle='#fff';x.fill();if(W>520&&![...metin,...(sec&&kd?[kd]:[])].some(d=>i[0]+72>d[0]&&i[0]<d[2]&&i[1]+20>d[1]&&i[1]<d[3])){x.font='600 13px "Mona Sans",sans-serif';x.fillStyle='#fff';x.shadowColor='rgba(3,12,24,.9)';x.shadowBlur=6;x.fillText('İstanbul',i[0]+11,i[1]+16);x.shadowBlur=0}}
 // görünen etiket yerini korur; yenisi ancak boş yere girer (titremesin)
 const D=[[i[0]-6,i[1]-8,i[0]+72,i[1]+24],...metin,...(sec&&kd?[kd]:[])];for(const e of [...ETK].sort((a,b)=>(b.c===sec)-(a.c===sec)||b.g-a.g)){const p=pr(...M[e.c],1),w=e.w||=e.a.offsetWidth,X=p[0]-w/2,Y=p[1]-44,q=e.g?0:12,b=[X-q,Y-q,X+w+q,Y+30+q],g=p[2]>(e.g?.2:.32)&&!D.some(d=>b[0]<d[2]&&b[2]>d[0]&&b[1]<d[3]&&b[3]>d[1]);if(g){D.push([X-4,Y-4,X+w+4,Y+44]);x.beginPath();x.arc(p[0],p[1],3,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=2;x.strokeStyle='rgba(47,87,230,.95)';x.stroke()}
  if(g||e.g||!e.y){e.a.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;e.y=1}if(g!==!!e.g){e.g=g?1:0;e.a.classList.toggle('gor',g)}e.a.classList.toggle('sec',e.c===sec)}};
let SEK=null,sekT=0;const sekil=()=>sekT||=fetch('/varlik/sekil.json').then(r=>r.json()).then(j=>{SEK=j;ciz()}).catch(()=>{sekT=0});
// ---- hareket
const sin=(v,a,b)=>Math.max(a,Math.min(b,v)),LA=[-75,84];
let an=null,bas=null,son=0,sonK=0,hiz=0,hizY=0,yavas=0,iyi=0,kurt=0,gorunur=1,s1=0;const git=(L,A,ms)=>{const d=((L-lo)%360+540)%360-180;hiz=hizY=0;if(az){lo+=d;la=A;return ciz()}an={l:lo,d,a:la,A,t:performance.now(),ms};basla()};
// Yerleşimi ve hit-test alanını sabit tut. Sadece çizim katmanı merkezden doğal konumuna gelir.
const yumusat=v=>v*v*v*(10+v*(-15+6*v));
const sahne=kutu.querySelector('.kure-sahne'),sure=2550;
function logoKur(){
 const hedef=document.querySelector('.ust .marka');
 if(!hedef)return;
 const k=hedef.getBoundingClientRect(),stil=getComputedStyle(hedef);
 const simge=parseFloat(stil.fontSize)===0;
 const el=document.createElement('span');
 el.className='marka giris-logo';
 el.setAttribute('aria-hidden','true');
 el.append(hedef.querySelector('img').cloneNode(),Object.assign(document.createElement('span'),{textContent:hedef.textContent.trim()}));
 if(!simge){el.style.fontSize=stil.fontSize;el.style.gap=stil.columnGap}
 el.style.letterSpacing=stil.letterSpacing;
 document.body.append(el);
 const dik=innerWidth<=760&&innerHeight>=innerWidth;
 const oran=Math.min(2.8,innerWidth*(dik?.52:.25)/el.offsetWidth);
 logo={el,simge,k,oran,x:dik?(innerWidth-el.offsetWidth*oran)/2:innerWidth*.05,y:innerHeight*(dik?.13:.5)-16*oran};
}
function logoKaresi(t){
 if(!logo)return;
 const {el,simge,k,oran,x,y}=logo;
 const a=yumusat(sin((t-.29)/.71,0,1));
 el.style.transform='translate3d('+(x+(k.left-x)*a)+'px,'+(y+(k.top-y)*a)+'px,0) scale('+(oran+(1-oran)*a)+')';
 el.style.opacity=yumusat(sin(t/.27,0,1));
 el.style.setProperty('--isik',1-a);
 if(simge)el.lastChild.style.opacity=1-yumusat(sin((t-.68)/.24,0,1));
}
function girisBitir(){
 logo?.el.remove();logo=null;
 beklemeSonu();
 if(!acilis)return;
 acilis=null;
 kok.classList.remove('kure-oyna');
 sahne.style.removeProperty('transform');
 lo=14;la=38;ciz();
}
function girisBaslat(){
 if(!kok.classList.contains('kure-bekle')||az||scrollY>0||document.hidden||bas||sec||!W)return beklemeSonu();
 an=null;
 acilis={t:performance.now(),oran:0};
 kok.classList.replace('kure-bekle','kure-oyna');
 logoKur();
 girisKaresi(acilis.t);
 basla();
}
function girisKaresi(z){
 const t=sin((z-acilis.t)/sure,0,1);
 if(t===1)return girisBitir();
 // Sıfır başlangıç ve bitiş hızı. Merkezden ayrılış büyümenin biraz gerisinden gelir.
 const e=yumusat(t),k=kutu.getBoundingClientRect(),p=1-yumusat(Math.max(0,(t-.12)/.88));
 const dx=innerWidth/2-k.left-k.width/2,dy=innerHeight/2-k.top-k.height/2;
 const ilk=Math.min(.36,Math.min(innerWidth,innerHeight)*.28/(k.width*YR));
 sahne.style.transform=`translate3d(${dx*p}px,${dy*p}px,0) scale(${ilk+(1-ilk)*e})`;
 logoKaresi(t);
 acilis.oran=e;
 lo=14+20*(1-e);la=38-6*(1-e);
}
hareket.addEventListener('change',e=>{
 az=e.matches;
 if(!az)return basla();
 girisBitir();an=null;hiz=hizY=0;cancelAnimationFrame(s1);s1=0;ciz();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)girisBitir()});
const otomatik=()=>!az&&!bas&&!sec;
const dongu=z=>{if((!gorunur&&!acilis)||document.hidden){s1=son=sonK=0;return}s1=requestAnimationFrame(dongu);const ham=z-sonK;sonK=z;
 if(acilis){
  girisKaresi(z);
  if(acilis&&z-son>=10.5){son=z;ciz(z)}
  return;
 }
 // üst üste yavaş karede küre çözünürlüğü düşer, bilgisayar rahatlayınca geri çıkar. 100 ms üstü ölçüm sayılmaz: pencere arkadadır
 if(hazir&&z-hazir>1500&&ham<100){if(olcek>.5){yavas=ham>26?yavas+1:Math.max(0,yavas-.5);if(yavas>24){olcek*=.75;yavas=iyi=0;boy();son=z-40}}
  if(olcek<1&&kurt<3){iyi=ham<18?iyi+1:0;if(iyi>360){olcek=Math.min(1,olcek/.75);iyi=0;kurt++;boy();son=z-40}}}
 // boşta 60 kare (telefonda 30) yeter; oynarken daha sık
 if(z-son<(an||bas||Math.abs(hiz)+Math.abs(hizY)>.002||hazir&&z-hazir<900?10.5:TEL?42:32))return;const dt=Math.min(50,z-son);son=z;
 if(an){const k=Math.min(1,(z-an.t)/an.ms),e=1-Math.pow(1-Math.max(0,k),4);lo=an.l+an.d*e;la=an.a+(an.A-an.a)*e;if(k===1)an=null}else{if(!bas&&Math.abs(hiz)+Math.abs(hizY)>.002){lo+=hiz*dt;la=sin(la+hizY*dt,...LA);const f=Math.exp(-dt/320);hiz*=f;hizY*=f}else if(otomatik())lo-=.0018*dt;lo=((lo+180)%360+360)%360-180}ciz(z);if(!otomatik()&&!an&&(bas||Math.abs(hiz)+Math.abs(hizY)<=.002)){cancelAnimationFrame(s1);s1=0}};
const basla=()=>{if(!az&&!s1&&(gorunur||acilis)&&!document.hidden)s1=requestAnimationFrame(dongu)};
const secim=c=>{sec=c;sekil();const u=ulke[c],para=n=>window.eduvoiyPara?window.eduvoiyPara(n):'€'+Math.round(n);not.hidden=false;
 not.innerHTML=`<button class="kn-kapat" aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="kn-ad"><img src="/varlik/b/${c.toLowerCase()}.webp" width="32" height="24" alt=""><b>${u.ad}</b></div><dl><div><dt>Üniversite</dt><dd>${u.n}</dd></div>${u.u!=null?`<div><dt>Yıllık ücret</dt><dd>${u.u?para(u.u)+' ve üstü':'Ücretsiz seçenek var'}</dd></div>`:''}${u.y?`<div><dt>Yıllık toplam</dt><dd>${para(u.y)} ve üstü</dd></div>`:''}</dl><a class="dg isaret" href="${yol(`/ulke/${u.s}/`)}">${innerWidth<760?"Ülkeyi aç":`${u.de} okumak`}</a>`;
 not.querySelector('.kn-kapat').onclick=()=>{not.hidden=true;sec=null;ciz();basla()};kd=kutuda(not,6);
 // seçilen ülke kartın soluna gelsin, etiketi kartın altında kalmasın
 const A=Math.max(-45,Math.min(58,M[c][1]-(W>700?12:15))),sag=W/2-(kd[0]-(ETK.find(e=>e.c===c)?.w||160)/2-22);git(M[c][0]+(innerWidth>960?Math.max(14,Math.asin(Math.min(.62,sag/(r*Math.cos(M[c][1]*R))))/R):W>700?14:0),A,1100)};
// tarayıcının yazı seçme ve sürükle-bırak davranışı küreyi elden almasın
kutu.addEventListener('mousedown',e=>{if(e.target.closest('.etiket'))return;e.preventDefault();getSelection()?.removeAllRanges();document.activeElement?.blur?.()});kutu.addEventListener('dragstart',e=>e.preventDefault());
const HZ=.12,birak=()=>{const b=bas;bas=null;if(b?.h){basla();const dur=az||performance.now()-b.t>80;hiz=dur?0:sin(hiz,-HZ,HZ);hizY=dur?0:sin(hizY,-HZ,HZ)}return b};
kutu.addEventListener('pointerdown',e=>{if(e.button||bas||e.target.closest('.etiket'))return;an=null;hiz=hizY=0;bas={id:e.pointerId,x:e.clientX,y:e.clientY,h:0,d:e.pointerType!=='mouse',t:performance.now()};try{kutu.setPointerCapture(e.pointerId)}catch{}});
// her hareket bir öncekine eklenir: sınırda fazladan çekilen yol birikmez, küre ters yöne hemen döner
kutu.addEventListener('pointermove',e=>{if(!bas||e.pointerId!==bas.id)return;if(!bas.d&&!(e.buttons&1)){birak();return}const dx=e.clientX-bas.x,dy=e.clientY-bas.y;if(!bas.h){if(Math.hypot(dx,dy)<=6)return;bas.h=1;bas.x=e.clientX;bas.y=e.clientY;return}
 const t=performance.now(),ge=Math.max(1,t-bas.t),a=la;lo-=dx/r*57;basla();if(!bas.d)la=sin(la+dy/r*57,...LA);bas.x=e.clientX;bas.y=e.clientY;bas.t=t;const w=Math.min(1,ge/24);hiz+=(-dx/r*57/ge-hiz)*w;hizY+=((la-a)/ge-hizY)*w;if(az)ciz()});
for(const o of ['pointercancel','lostpointercapture'])kutu.addEventListener(o,e=>{if(bas&&e.pointerId===bas.id)birak()});
kutu.addEventListener('pointerup',e=>{if(!bas||e.pointerId!==bas.id)return;if(birak().h)return;const k=kutu.getBoundingClientRect(),X=e.clientX-k.left,Y=e.clientY-k.top;let en=1e9,c=null;for(const n of nok){const p=pr(n[0],n[1]);if(p[2]<.05)continue;const d=Math.hypot(p[0]-X,p[1]-Y);if(d<en){en=d;c=n[2]}}if(en<34)secim(c)});
let gen=0,ken=0;const olc=new ResizeObserver(()=>{if(innerWidth!==gen||kutu.clientWidth!==ken){gen=innerWidth;ken=kutu.clientWidth;boy();ciz()}});olc.observe(document.body);olc.observe(kutu);document.fonts?.ready.then(()=>{for(const e of ETK)e.w=0;boy();ciz()});
new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;if(!gorunur&&innerWidth<=960&&sec){not.hidden=true;sec=null}basla()}).observe(kutu);document.addEventListener('visibilitychange',basla);
boy();ciz();if(!az)git(14,38,850);basla()})();
