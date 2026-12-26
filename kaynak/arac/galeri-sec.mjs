// node galsec.mjs id:KAPAK:g,g,g ...   KAPAK '-' ise kapak değişmez
import fs from 'fs';import {fileURLToPath} from 'url';const R=fileURLToPath(new URL('../../veri/',import.meta.url)),J=(f,d={})=>fs.existsSync(R+f)?JSON.parse(fs.readFileSync(R+f)):d,Y=(f,o)=>fs.writeFileSync(R+f,JSON.stringify(o));
const A=J('ham-gal.json'),S=J('foto-secim.json'),F=J('foto.json'),B=J('ham-buyuk.json'),YE=new Set(J('ham-yenile.json',[])),G=J('galeri-secim.json');let k=0,g=0;
for(const x of process.argv.slice(2)){const [i,c,l]=x.split(':');if(!A[i])throw i;if(c&&c!=='-'){if(!A[i][c])throw x;S[i]=A[i][c];YE.add(i);if(F[i]?.yok)delete F[i];delete B[i];k++}if(l){G[i]=l.split(',').map(n=>{if(!A[i][n])throw x;return A[i][n]});g++}}
Y('foto-secim.json',S);Y('foto.json',F);Y('ham-buyuk.json',B);Y('ham-yenile.json',[...YE]);Y('galeri-secim.json',G);console.log('kapak',k,'galeri',g);
