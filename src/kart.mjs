// Üniversite kartı: sayfa üreticisi ve tarayıcı aynı kalıbı kullanır.
import {YEREL,yz,yol} from './dil.mjs';
const h=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const bayrak=(c,w=20)=>`<img class="bay" src="/varlik/b/${c.toLowerCase()}.webp" width="${w}" height="${w*.75}" alt="">`;
export const harf=a=>{const O=/^(the|of|at|de|du|des|di|da|do|del|della|degli|dell['’]|d['’]|l['’]|la|le|el|zu|für|in|and|universi\S*|uniwersytet\S*|technische|technical|institute?|instituto|istituto|école|ecole|college|hochschule|politechnika|politecnico|national|state|royal)(\s+|(?<=['’]))/i;let b=a;while(O.test(b)&&b.replace(O,''))b=b.replace(O,'');return(b[0]||a[0]).toLocaleUpperCase('tr').replace('İ','I')};
export const yerY=(s,ulke)=>s&&s!==ulke?`${h(s)}, ${ulke}`:ulke;
// sitesinden logosu alınamayan okullar: bilinen kısaltması
const KISA={'it-university-of-copenhagen':'ITU','martinsburg-college':'MC','universita-degli-studi-del-piemonte-orientale-amedeo-avogadro':'UPO','ecole-normale-superieure-paris-saclay':'ENS','institut-superieur-de-laeronautique-et-de-lespace-isae-supaero':'ISAE','dong-a-university':'DAU','daejeon-university':'DJU','korea-university-of-technology-and-education':'KT','saint-francis-university':'SFU'};
export const logoK=u=>u.lg?`<span class="lg${u.lg===2?' lg-d':''}"><img src="/logo/${u.i}.webp" width="44" height="44" alt="" loading="lazy" decoding="async"></span>`:`<span class="lg lg-h" aria-hidden="true">${KISA[u.i]?`<i>${KISA[u.i]}</i>`:h(harf(u.a))}</span>`;
export const ayrac='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>';
export const kayD=u=>`<button class="kay" data-kay="${u.i}" aria-pressed="false" aria-label="${h(u.a)} listeme ekle">${ayrac}</button>`;
export const terazi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M7.5 20h9M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z"/></svg>';
export const kiyD=u=>`<button class="kay kar-d" data-kiyas="${u.i}" aria-pressed="false" aria-label="${h(u.a)} karşılaştırmaya ekle" title="Karşılaştır">${terazi}</button>`;
export const gorsel=(u,b='(max-width:760px) 120px, 400px')=>u.f?`<img src="/foto/m/${u.i}.webp" srcset="/foto/k/${u.i}.webp 224w, /foto/m/${u.i}.webp 640w" sizes="${b}" width="640" height="400" alt="" loading="lazy" decoding="async">`:`<span class="desen" aria-hidden="true"></span>`;
// u: {i,a,c,s,f,lg,k}, ulkeAd, ucret: hazır HTML
const siraK=u=>{const i=(u.rk||[]).findIndex(x=>x);return i<0?'':`<div class="sr"><dt>${['QS','THE','ARWU'][i]} sırası</dt><dd>${u.rk[i][0]}</dd></div>`};
export const kart=(u,ulkeAd,ucret)=>`<li class="satir${u.f?'':' fsiz'}"><div class="res"><span class="cer">${gorsel(u)}</span>${u.f===2?'<span class="sehirden">Şehirden</span>':''}${logoK(u)}</div><div class="ic"><h3><a href="${yol(`/universite/${u.i}/`)}">${h(u.a)}</a></h3><p class="yer">${bayrak(u.c)}${yerY(u.s,ulkeAd)}</p><dl><div><dt>Yıllık ücret</dt><dd>${ucret}</dd></div>${siraK(u)}${u.k!=null?`<div><dt>Kabul</dt><dd>${yz(u.k.toLocaleString(YEREL,{maximumFractionDigits:1}))}</dd></div>`:''}</dl></div>${kayD(u)}${kiyD(u)}</li>`;
