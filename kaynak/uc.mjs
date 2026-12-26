// node kaynak/uc.mjs "url|regex(1 sayı grubu)" ... → sayfadaki (HTML veya PDF) bütün tutarların en düşük, en yüksek ve sık değerleri; elle yorum için
import {execFileSync,execFile} from 'child_process';import fs from 'fs';import os from 'os';import path from 'path';
await Promise.all(process.argv.slice(2).map((a,i)=>new Promise(ok=>{const k=a.indexOf('|'),u=a.slice(0,k),r=new RegExp(a.slice(k+1),'g'),f=path.join(os.tmpdir(),'uc'+process.pid+i);
 execFile('curl',['-sL','--compressed','-m','25','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/141.0','-o',f,'-w','%{http_code}',u],(e,kod)=>{let t='';try{const b=fs.readFileSync(f);t=b.slice(0,4)=='%PDF'?execFileSync('pdftotext',['-layout',f,'-'],{maxBuffer:5e7}).toString():b.toString().replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&pound;/g,'£').replace(/&euro;/g,'€');fs.unlinkSync(f)}catch{}
  const S={};for(const m of t.matchAll(r)){const n=+m[1].replace(/[^\d]/g,'');S[n]=(S[n]||0)+1}const L=Object.keys(S).map(Number).sort((x,y)=>x-y);
  console.log(`## ${u} [${kod}] ${t.length}\n  ${L.map(n=>n+'×'+S[n]).join(' ').slice(0,900)}`);ok()})})));
