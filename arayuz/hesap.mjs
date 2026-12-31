import {chromium} from 'playwright-core';
// npm run serve çalışırken: node arayuz/hesap.mjs. Supabase'e hiç istek gitmez: bütün yanıtlar burada taklit edilir
const b=await chromium.launch({channel:'chrome'}),K='http://localhost:4391/tr/plan/',ID='11111111-1111-1111-1111-111111111111';
const u={id:ID,aud:'authenticated',role:'authenticated',email:'deneme@example.com',app_metadata:{},user_metadata:{},created_at:'2026-01-01T00:00:00Z'};
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url'),jwt=[b64({alg:'HS256',typ:'JWT'}),b64({sub:ID,exp:4e9,role:'authenticated'}),'eA'].join('.');
const otur={access_token:jwt,refresh_token:'r',token_type:'bearer',expires_in:3600,expires_at:4e9,user:u};
const CORS={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
let kotu=0;
const D=async(ad,f,o={})=>{const c=await b.newContext(),p=await c.newPage(),h=[],S={yedek:o.yedek??null,sil:0,sifre:null,istek:[]};p.setDefaultTimeout(7000);p.on('pageerror',e=>h.push(''+e));p.on('dialog',d=>{S.soru=d.message();d.accept()});
 await p.route('https://birodugitevpuydcwszg.supabase.co/**',async r=>{const q=r.request(),U=new URL(q.url()),y=(s,j)=>r.fulfill({status:s,headers:CORS,contentType:'application/json',body:j===undefined?'':JSON.stringify(j)});if(q.method()==='OPTIONS')return y(200,{});S.istek.push(q.method()+' '+U.pathname);
  if(o.kopuk)return r.abort();
  if(U.pathname.endsWith('/token')){if(U.searchParams.get('grant_type')==='password'&&q.postDataJSON().password!=='dogrusifre')return y(400,{code:400,error_code:'invalid_credentials',msg:'Invalid login credentials'});return y(200,otur)}
  if(U.pathname.endsWith('/recover'))return y(200,{});
  if(U.pathname.endsWith('/user')){if(q.method()==='PUT')S.sifre=q.postDataJSON().password;return y(200,u)}
  if(U.pathname.endsWith('/logout'))return y(204);
  if(U.pathname.endsWith('/rpc/eduvoiy_delete_account')){if(o.islevYok)return y(404,{code:'PGRST202',message:'yok'});S.sil++;return y(204)}
  if(U.pathname.endsWith('/eduvoiy_backups')){if(q.method()==='POST'){const v=q.postDataJSON();S.yedek=(Array.isArray(v)?v[0]:v).payload;return y(201)}if(q.method()==='DELETE'){S.yedek=null;return y(204)}return y(200,S.yedek?[{payload:S.yedek}]:[])}
  return y(500,{})});
 try{const [ok,...r]=await f(p,S);if(!ok||h.length)kotu++;console.log(ok&&!h.length?'OK  ':'HATA',ad,JSON.stringify(r).slice(0,330),h.join('|'))}catch(e){kotu++;console.log('HATA',ad,String(e).slice(0,260),h.join('|'),S.istek.join(' '),(await p.innerText('#hesap').catch(()=>'')).slice(0,200))}await c.close()};
const gir=async(p,s='dogrusifre')=>{if(!p.url().startsWith(K))await p.goto(K);await p.click('.hesap-ac');await p.fill('#hesap [name=email]','deneme@example.com');await p.fill('#hesap [name=password]',s);await p.click('.hesap-islem .isaret')},dg=(p,t)=>p.locator('#hesap button',{hasText:t}).click(),bekle=(p,t)=>p.locator('#hesap',{hasText:t}).waitFor();
await Promise.all([(async()=>{
await D('yanlış şifre',async p=>{await gir(p,'yanlissifre');await bekle(p,'E-posta veya şifre yanlış.');return [true]});
await D('bağlantı yok',async p=>{await gir(p);await bekle(p,'Sunucuya ulaşılamadı');return [true]},{kopuk:1});
await D('yedekle, sil, geri yükle, tarih',async(p,S)=>{await p.goto(K);await p.evaluate(()=>localStorage.setItem('eduvoiy-liste','["university-of-oxford"]'));await gir(p);await bekle(p,'Yedek yok.');await dg(p,'Hesaba yedekle');await bekle(p,'Yedeklendi.');const t=await p.innerText('#hesap');await p.evaluate(()=>localStorage.setItem('eduvoiy-liste','[]'));const n=p.waitForEvent('load');await dg(p,'Hesaptan geri yükle');await n;await p.waitForSelector('#kayitlar .satir');await bekle(p,'Son yedek');const l=await p.evaluate(()=>localStorage['eduvoiy-liste']);await dg(p,'Bulut yedeğini sil');await bekle(p,'Yedek yok.');return [/Son yedek: .*20/.test(t)&&/oxford/.test(l)&&S.yedek===null,t.match(/Son yedek.*/)?.[0],S.soru]});
await D('bozuk hesap yedeği',async p=>{await gir(p);await dg(p,'Hesaptan geri yükle');await bekle(p,'okunamadı');return [true]},{yedek:{eduvoiy:1,liste:'x'}});
})(),(async()=>{
await D('şifre sıfırlama uçtan uca',async(p,S)=>{await p.goto(K+'#hesap');await p.fill('#hesap [name=email]','deneme@example.com');await dg(p,'Şifremi unuttum');await bekle(p,'sıfırlama bağlantısı gönderildi');await p.goto(K+'?code=abc');await bekle(p,'Yeni şifreyi kaydet');await p.waitForTimeout(500);await p.fill('#hesap [name=password]','yepyenisifre');await dg(p,'Yeni şifreyi kaydet');await bekle(p,'Şifren değişti.');await bekle(p,'deneme@example.com');return [S.sifre==='yepyenisifre',p.url()]});
await D('başka tarayıcıda açılan bağlantı',async p=>{await p.goto(K+'?code=abc');await bekle(p,'bu tarayıcıda tamamlanamadı');return [true]});
await D('süresi dolmuş bağlantı',async p=>{await p.goto(K+'?error=access_denied&error_code=otp_expired');await bekle(p,'süresi dolmuş');return [true]});
await D('hesap silme',async(p,S)=>{await p.goto(K);await p.evaluate(()=>localStorage.setItem('eduvoiy-liste','["university-of-oxford"]'));await gir(p);await dg(p,'Hesabı sil');await bekle(p,'Hesabın silindi.');return [S.sil===1&&/oxford/.test(await p.evaluate(()=>localStorage['eduvoiy-liste'])),S.soru]});
await D('silme işlevi kurulu değil',async p=>{await gir(p);await dg(p,'Hesabı sil');await bekle(p,'şu an kullanılamıyor');await bekle(p,'deneme@example.com');return [true]},{islevYok:1});
await D('telefon görünümü',async p=>{await p.setViewportSize({width:390,height:844});await gir(p);await bekle(p,'Hesabı sil');await p.waitForTimeout(400);return [await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)]});
})()]);await b.close();console.log('başarısız',kotu);process.exit(kotu?1:0);
