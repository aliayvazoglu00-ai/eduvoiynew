// Üniversite sayfasının ortak çizim parçaları. Mavi: okul. Kehribar (--sen): sen, İstanbul, Türkiye.
export const bl=(id,bas,oz,ic,kay='',sinif='',ek='')=>`<section class="bl${sinif?' '+sinif:''}"${id?` id="${id}"`:''}${ek}><div class="bl-b"><h2>${bas}</h2>${oz?`<p class="bl-o">${oz}</p>`:''}${kay?`<p class="kay-not">${kay}</p>`:''}</div><div class="bl-ic">${ic}</div></section>`;
// 1'i, 2'si, 3'ü ... 100'ü
export const iyelik=n=>{const b=n%10,o=Math.floor(n/10)%10;return n+'’'+(n===0?'ı':b?['','i','si','ü','ü','i','sı','si','i','u'][b]:o?['','u','si','u','ı','si','ı','i','i','ı'][o]:'ü')};
// yüz kişilik tablo: ilk n kişi boyanır (sütun sütun)
export const yuz=(n,et,sinif='')=>`<div class="yuz ${sinif}" role="img" aria-label="${et}" style="--k:${Math.floor(n/5)};--r:${n%5}"><i></i></div>`;
// cetvel: a–b aralığı, sonrası yeterli
export const cetvel=(k,a,b,mn,mx,T,f=x=>x)=>{const y=n=>Math.max(0,Math.min(100,(n-mn)/(mx-mn)*100)).toFixed(1);return `<div class="puan-c" data-cet="${k}" data-ar="${mn},${mx}" style="--a:${y(a)};--b:${y(b)}"><i></i><u></u>${T.map(t=>`<em style="--x:${y(t)}">${f(t)}</em>`).join('')}</div>`};
