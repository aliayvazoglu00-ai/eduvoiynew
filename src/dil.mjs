// Dile bağlı her şey burada: yazım kuralları ve adresler. Derleme DIL satırını değiştirir (build.mjs).
export const DIL='tr',DILLER=['en','tr','de'];
const S=DILLER.indexOf(DIL),SEC=(e,t,d)=>[e,t,d][S];
export const YEREL=['en-GB','tr-TR','de-DE'][S],ON=DIL==='en'?'':'/'+DIL;
// yüzde, sıra sayısı, ondalık işareti, küçük harf
export const yz=s=>SEC(s+'%','%'+s,s+'\u00a0%');
const eki=n=>{const b=n%100,s=n%10;return b>10&&b<14?'th':s===1?'st':s===2?'nd':s===3?'rd':'th'};
export const srn=n=>{const s=typeof n==='number'?n.toLocaleString(YEREL):n;return DIL==='en'?s+eki(+String(n).replace(/\D/g,'')):s+'.'};
export const ond=n=>DIL==='en'?String(n):String(n).replace('.',',');
export const sayiOku=s=>parseFloat(String(s).replace(',','.'));
const OZEL=/\b(english|european|american|toefl|ielts|sat|act)\b/g;
export const kck=s=>DIL==='tr'?s.toLocaleLowerCase('tr'):DIL==='de'?s:s.toLowerCase().replace(OZEL,x=>x.length<4?x.toUpperCase():x[0].toUpperCase()+x.slice(1));
export const tarihY=(d,o={day:'numeric',month:'long',year:'numeric'})=>new Date(d.length>10?d:d+'T12:00:00Z').toLocaleDateString(YEREL,{timeZone:'UTC',...o});
export const alfabe=(a,b)=>a.localeCompare(b,DIL);
// ---- adresler: kaynakta hep Türkçe yol yazar, yol() bulunduğu dile çevirir
const Y={universiteler:['universities','universitaeten'],universite:['university','universitaet'],ulkeler:['countries','laender'],ulke:['country','land'],bolumler:['subjects','faecher'],bolum:['subject','fach'],eslestir:['match','finden'],karsilastir:['compare','vergleich'],burslar:['scholarships','stipendien'],denklik:['recognition','anerkennung'],plan:['plan','plan'],veri:['data','daten'],gizlilik:['privacy','datenschutz']};
const A={ulke:{abd:['united-states','usa'],'birlesik-krallik':['united-kingdom','grossbritannien'],almanya:['germany','deutschland'],hollanda:['netherlands','niederlande'],italya:['italy','italien'],fransa:['france','frankreich'],isvicre:['switzerland','schweiz'],avusturya:['austria','oesterreich'],isvec:['sweden','schweden'],norvec:['norway','norwegen'],danimarka:['denmark','daenemark'],finlandiya:['finland','finnland'],belcika:['belgium','belgien'],irlanda:['ireland','irland'],kanada:['canada','kanada'],avustralya:['australia','australien'],japonya:['japan','japan'],ispanya:['spain','spanien'],portekiz:['portugal','portugal'],polonya:['poland','polen'],cekya:['czechia','tschechien'],macaristan:['hungary','ungarn'],'guney-kore':['south-korea','suedkorea'],'yeni-zelanda':['new-zealand','neuseeland'],singapur:['singapore','singapur'],'hong-kong':['hong-kong','hongkong']},
 bolum:{bilgisayar:['computer-science','informatik'],tip:['medicine','medizin'],'dis-hekimligi':['dentistry','zahnmedizin'],eczacilik:['pharmacy','pharmazie'],hukuk:['law','jura'],isletme:['business','betriebswirtschaft'],ekonomi:['economics','volkswirtschaft'],psikoloji:['psychology','psychologie'],mimarlik:['architecture','architektur'],makine:['mechanical-engineering','maschinenbau'],'elektrik-elektronik':['electrical-engineering','elektrotechnik'],endustri:['industrial-engineering','wirtschaftsingenieurwesen'],'havacilik-uzay':['aerospace-engineering','luft-und-raumfahrttechnik'],'uluslararasi-iliskiler':['international-relations','internationale-beziehungen'],'molekuler-biyoloji':['molecular-biology','molekularbiologie'],tasarim:['design','design']}};
export const yol=(p,d=DIL)=>{const i=['en','de'].indexOf(d),on=d==='en'?'':'/'+d;if(p==='/')return on+'/';const m=/^\/([a-z]+)\/(?:([^/?#]+)\/)?(.*)$/.exec(p);if(!m||!Y[m[1]])return p;const [,k,s,r]=m;
 return i<0?on+p:`${on}/${Y[k][i]}/${s?(A[k]?.[s]?.[i]??s)+'/':''}${r}`};
export const ESKI=Object.keys(Y).filter(k=>k!=='plan');
