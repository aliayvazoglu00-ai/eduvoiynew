// Commons dosyalarının asıl boyu (genişlik, yükseklik) → veri/ham-boy.json. Yalnız boy bilgisi ister, dosya indirmez.
import fs from 'fs';import {api} from './commons.mjs';
const J=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{},f=J('veri/foto.json'),U=J('veri/uni.json'),B='veri/ham-boy.json',o=J(B);
const ad=[...new Set([...U.filter(u=>f[u.id]?.s).map(u=>decodeURIComponent(f[u.id].s.split('File:')[1])),...U.filter(u=>u.img).map(u=>u.img)].map(x=>x.replace(/_/g,' ')))].filter(a=>!o[a]);
for(let i=0;i<ad.length;i+=50){const r=await api({titles:ad.slice(i,i+50).map(x=>'File:'+x).join('|'),iiprop:'size|url|mime'},2);if(!r)continue;const h={};for(const n of r.normalized||[])h[n.to]=n.from;for(const g of Object.values(r.pages||{}))if(g.imageinfo)o[(h[g.title]||g.title).slice(5)]=[g.imageinfo[0].width,g.imageinfo[0].height,g.imageinfo[0].size];fs.writeFileSync(B,JSON.stringify(o));console.log(i,Object.keys(o).length)}
