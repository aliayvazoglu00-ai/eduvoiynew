// node kaynak/bak.mjs "url|regex" ... → sayfa metninden eşleşen satırları gösterir (paralel)
import {execFile} from 'child_process';
const temiz=h=>h.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;|\u00a0/g,' ').replace(/&pound;|&#163;/g,'£').replace(/&euro;|&#8364;/g,'€').replace(/&amp;/g,'&').replace(/\s+/g,' ');
await Promise.all(process.argv.slice(2).map(a=>{const i=a.indexOf('|'),u=a.slice(0,i),r=new RegExp('.{0,110}('+a.slice(i+1)+').{0,130}','gi');
return new Promise(ok=>execFile('curl',['-sL','--compressed','-m','12','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140 Safari/537.36','-w','\n@@%{http_code}',u],{maxBuffer:3e7},(e,o='')=>{const kod=o.split('@@').pop();const m=[...temiz(o).matchAll(r)].map(x=>x[0].trim());console.log(`\n## ${u} [${kod}] ${m.length}\n`+[...new Set(m)].slice(0,+(process.env.N||3)).map(x=>'- '+x).join('\n'));ok()}))}));
