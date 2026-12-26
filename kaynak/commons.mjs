// Wikimedia'ya seyrek istek: istekler arası ARA ms, 429 gelince istenen süre kadar tam durma (yeniden başlatmada da geçerli)
import fs from 'fs';
const UA={'User-Agent':'static-site-build/1.0'},KF='veri/ham-kapi.json',ARA=+process.env.ARA||6000;
export const bek=ms=>new Promise(z=>setTimeout(z,ms));
export const tem=s=>(s||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();
export const serbest=l=>/^(CC BY|CC0|Public domain|CC-BY|PD|No restrictions|Attribution)/i.test(l)&&!/NC|ND/.test(l);
let kapi=fs.existsSync(KF)?+fs.readFileSync(KF,'utf8'):0,son=0,zincir=Promise.resolve();
const tek=async(u,n)=>{for(let i=0;i<n;i++){for(;;){const t=Date.now(),b=Math.max(kapi,son+ARA)-t;if(b<=0)break;await bek(b)}son=Date.now();
 try{const r=await fetch(u,{headers:UA,signal:AbortSignal.timeout(30000)});if(r.ok)return Buffer.from(await r.arrayBuffer());if(r.status===404)return null;
  const s=(+r.headers.get('retry-after')||30*(i+1))+5;kapi=Date.now()+s*1000;fs.writeFileSync(KF,String(kapi));console.log(new Date().toLocaleTimeString(),r.status,'bekle',s)}catch{await bek(5000)}}return null};
export const al=(u,n=5)=>{const p=zincir.then(()=>tek(u,n));zincir=p.catch(()=>0);return p}; // aynı anda tek istek
// "sunucu meşgul" yanıtı 200 koduyla gelir; sonuç yok sanılmasın
export const api=async(o,n=8)=>{for(let i=0;i<n;i++){const r=await al('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',prop:'imageinfo',iiprop:'url|extmetadata|size|mime',...o}));
 if(!r)continue;const j=JSON.parse(r);if(!j.error)return j.query||{};console.log(j.error.code);await bek(20000)}return null};
