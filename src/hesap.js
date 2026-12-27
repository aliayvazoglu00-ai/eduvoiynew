import {createClient} from '@supabase/supabase-js'
import {ANAHTAR as keys,yedekUygun} from './yedek.js'

const root=document.querySelector('#hesap')
const url='https://birodugitevpuydcwszg.supabase.co'
const key='sb_publishable_ssgQk_4_reBaLmH9AhbGqA_EoAzHcIo'
const lang={tr:0,en:1,de:2}[document.documentElement.lang.split('-')[0]]??1
const t=(...s)=>s[lang]
const login=t('Giriş yap','Sign in','Anmelden'),register=t('Hesap oluştur','Create account','Registrieren')
const notice=t('Üyelik isteğe bağlı. Misafir olarak devam edebilirsin.','An account is optional. You can continue as a guest.','Ein Konto ist optional. Du kannst als Gast fortfahren.')
const fail=t('İşlem tamamlanamadı. Bağlantını ve giriş bilgilerini kontrol et.','Could not complete the request. Check your connection and credentials.','Bitte prüfe deine Verbindung und Anmeldedaten.')
const redirectTo=location.origin+location.pathname
// e-postadaki bağlantıdan dönüş: createClient adresi temizlemeden önce okunur
const donus=new URLSearchParams(location.search+'&'+location.hash.slice(1))
const linkError=donus.get('error_code')||donus.get('error'),linkCode=donus.get('code')
// nedeni bilinen hatalar; kalanlarda genel ileti
function reason(e){
 if(e?.name==='AuthRetryableFetchError'||/fetch|network/i.test(e?.message||''))return t('Sunucuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.','Could not reach the server. Check your connection and try again.','Server nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.')
 return {
  invalid_credentials:t('E-posta veya şifre yanlış.','Wrong email or password.','E-Mail oder Passwort ist falsch.'),
  email_not_confirmed:t('Önce e-postandaki doğrulama bağlantısını aç.','Open the confirmation link in your email first.','Öffne zuerst den Bestätigungslink in deiner E-Mail.'),
  user_already_exists:t('Bu e-posta zaten kayıtlı. Giriş yapmayı dene.','This email is already registered. Try signing in.','Diese E-Mail ist bereits registriert. Melde dich an.'),
  weak_password:t('Şifre çok zayıf. Daha uzun bir şifre seç.','The password is too weak. Choose a longer one.','Das Passwort ist zu schwach. Wähle ein längeres.'),
  same_password:t('Yeni şifre eskisinden farklı olmalı.','The new password must be different from the old one.','Das neue Passwort muss sich vom alten unterscheiden.'),
  over_email_send_rate_limit:t('Çok sık denedin. Biraz bekleyip yeniden dene.','Too many attempts. Wait a little and try again.','Zu viele Versuche. Warte kurz und versuche es erneut.'),
  over_request_rate_limit:t('Çok sık denedin. Biraz bekleyip yeniden dene.','Too many attempts. Wait a little and try again.','Zu viele Versuche. Warte kurz und versuche es erneut.'),
  provider_disabled:t('Bu giriş yöntemi şu an kapalı.','This sign-in method is currently unavailable.','Diese Anmeldemethode ist derzeit nicht verfügbar.'),
  // tablo ya da işlev veritabanında kurulu değil
  PGRST205:t('Bu özellik şu an kullanılamıyor.','This feature is currently unavailable.','Diese Funktion ist derzeit nicht verfügbar.'),
  PGRST202:t('Bu özellik şu an kullanılamıyor.','This feature is currently unavailable.','Diese Funktion ist derzeit nicht verfügbar.')
 }[e?.code==='email_exists'?'user_already_exists':e?.code]||fail
}
const db=createClient(url,key,{auth:{flowType:'pkce'}})
const backup=()=>db.from('eduvoiy_backups')
const status=document.createElement('p')
status.setAttribute('role','status')
const area=document.createElement('div')
root.append(area,status)
let busy=false
async function run(fn){
 if(busy)return
 busy=true
 status.textContent='…'
 try{status.textContent=await fn()||''}catch(e){status.textContent=reason(e)}finally{busy=false}
}
function button(label,fn,primary=false){
 const b=document.createElement('button')
 b.type='button'
 b.className='dg '+(primary?'isaret':'acik')
 b.textContent=label
 b.onclick=()=>run(fn)
 area.append(b)
 return b
}
let signedIn=false,recovery=false
const passwordBox=(label,auto)=>`<div class="alan"><label for="hesap-sifre">${label}</label><div class="sifre-kutu"><input id="hesap-sifre" type="password" name="password" required minlength="8" autocomplete="${auto}"><button class="simge" type="button"></button></div></div>`
function passwordToggle(f){
 const password=f.elements.password
 const toggle=f.querySelector('.sifre-kutu button')
 const icons=document.querySelector('#sifre-ikon').content.children
 function reveal(visible){
  password.type=visible?'text':'password'
  toggle.title=visible?t('Şifreyi gizle','Hide password','Passwort verbergen'):t('Şifreyi göster','Show password','Passwort anzeigen')
  toggle.setAttribute('aria-label',toggle.title)
  toggle.replaceChildren(icons[visible?1:0].cloneNode(true))
 }
 reveal(false)
 toggle.onclick=()=>reveal(password.type==='password')
 return reveal
}
function guest(){
 signedIn=false
 area.textContent=notice
 button(login+' / '+register,form,true)
}
function form(){
 area.innerHTML=`<form class="form"><label class="alan">${t('E-posta','Email','E-Mail')}<input type="email" name="email" required autocomplete="email"></label>${passwordBox(t('Şifre','Password','Passwort'),'current-password')}<div class="hesap-islem"><button class="dg isaret">${login}</button> <button class="dg acik" value="signup">${register}</button></div><button class="misafir-devam" type="button" data-unuttum>${t('Şifremi unuttum','Forgot password','Passwort vergessen')}</button></form>`
 const f=area.firstElementChild
 const reveal=passwordToggle(f)
 f.querySelector('[data-unuttum]').onclick=()=>{
  const email=f.elements.email
  if(!email.reportValidity())return
  run(async()=>{
   const {error}=await db.auth.resetPasswordForEmail(email.value,{redirectTo})
   if(error)throw error
   return t('Bu adres kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Bağlantıyı bu tarayıcıda aç.','If this address is registered, a password reset link is on its way. Open it in this browser.','Falls diese Adresse registriert ist, wurde ein Link zum Zurücksetzen gesendet. Öffne ihn in diesem Browser.')
  })
 }
 f.onsubmit=e=>{
  e.preventDefault()
  reveal(false)
  const signup=e.submitter?.value==='signup'
  run(async()=>{
   const data=Object.fromEntries(new FormData(f))
   const res=signup?await db.auth.signUp({...data,options:{emailRedirectTo:redirectTo}}):await db.auth.signInWithPassword(data)
   if(res.error)throw res.error
   if(!res.data.session){f.reset();return t('Doğrulama bağlantısı için e-postanı kontrol et.','Check your email for a confirmation link.','Prüfe dein Postfach auf den Bestätigungslink.')}
   account(res.data.session.user)
  })
 }
 const row=document.createElement('div')
 row.className='sosyal-giris'
 const divider=document.createElement('span')
 divider.textContent=t('veya','or','oder')
 const label=t('Google ile devam et','Continue with Google','Weiter mit Google')
 const google=button(label,async()=>{
  const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo}})
  if(error)throw error
 })
 google.className='google-giris'
 google.title=label
 google.setAttribute('aria-label',label)
 google.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.15a11 11 0 0 0 0 9.88Z"/><path fill="#EA4335" d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.55 10.55 0 0 0 12 1a11 11 0 0 0-9.85 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"/></svg>'
 const caption=document.createElement('span')
 caption.textContent=label
 caption.setAttribute('aria-hidden','true')
 row.append(divider,google,caption)
 area.append(row)
 button(t('Misafir olarak devam et','Continue as guest','Als Gast fortfahren'),guest).className='misafir-devam'
}
// e-postadaki sıfırlama bağlantısıyla gelince
function newPassword(user){
 recovery=true
 status.textContent=''
 area.innerHTML=`<form class="form">${passwordBox(t('Yeni şifre','New password','Neues Passwort'),'new-password')}<div class="hesap-islem"><button class="dg isaret">${t('Yeni şifreyi kaydet','Save new password','Neues Passwort speichern')}</button></div></form>`
 const f=area.firstElementChild
 passwordToggle(f)
 f.onsubmit=e=>{
  e.preventDefault()
  run(async()=>{
   const {error}=await db.auth.updateUser({password:f.elements.password.value})
   if(error)throw error
   recovery=false
   account(user)
   return t('Şifren değişti.','Your password has been changed.','Dein Passwort wurde geändert.')
  })
 }
 root.scrollIntoView({block:'start'})
}
const when=p=>{const d=new Date(p?.tarih);return p?.tarih&&!isNaN(d)?d.toLocaleString(['tr-TR','en-GB','de-DE'][lang],{dateStyle:'long',timeStyle:'short'}):t('tarihi bilinmiyor','date unknown','Datum unbekannt')}
function account(user){
 signedIn=user.id
 area.textContent=user.email||''
 const note=document.createElement('p')
 note.textContent=t('Yedek, liste, karşılaştırma, plan, profil ve para birimini içerir. Çıkışta cihazdaki kayıtlar kalır.','Backups include your list, comparison, plan, profile and currency. Local data stays after sign-out.','Die Sicherung enthält Liste, Vergleich, Plan, Profil und Währung. Lokale Daten bleiben nach der Abmeldung erhalten.')
 const last=document.createElement('p')
 const none=t('Yedek yok.','No backup yet.','Keine Sicherung vorhanden.')
 const showLast=p=>{last.textContent=p?t('Son yedek: ','Last backup: ','Letzte Sicherung: ')+when(p):none}
 area.append(note,last)
 const own=()=>backup().select('payload').eq('user_id',user.id).maybeSingle().throwOnError()
 // oturum olayının içinden sorgu yapılmaz (kilitlenebilir), bir sonraki tura bırakılır
 setTimeout(()=>own().then(({data})=>showLast(data?.payload)).catch(()=>{}))
 button(t('Hesaba yedekle','Back up to account','Im Konto sichern'),async()=>{
  if(!confirm(t('Cihazdaki veriler hesaba gönderilecek ve önceki yedeğin yerini alacak. Devam edilsin mi?','Upload device data and replace the existing backup?','Gerätedaten hochladen und die bisherige Sicherung ersetzen?')))return
  const payload={eduvoiy:1,tarih:new Date().toISOString(),...Object.fromEntries(keys.map(k=>[k,JSON.parse(localStorage.getItem('eduvoiy-'+k))]))}
  await backup().upsert({user_id:user.id,payload}).throwOnError()
  showLast(payload)
  return t('Yedeklendi.','Saved.','Gesichert.')
 },true)
 button(t('Hesaptan geri yükle','Restore from account','Aus dem Konto wiederherstellen'),async()=>{
  const {data}=await own()
  if(!data)return none
  const p=data.payload
  if(!yedekUygun(p))return t('Hesaptaki yedek okunamadı.','The backup in your account could not be read.','Die Sicherung im Konto konnte nicht gelesen werden.')
  if(!confirm(t('Bu cihazdaki kayıtların yerine şu yedek gelecek: ','The data on this device will be replaced by this backup: ','Die Daten auf diesem Gerät werden durch diese Sicherung ersetzt: ')+when(p)+t('. Devam edilsin mi?','. Continue?','. Fortfahren?')))return
  for(const k of keys)p[k]==null?localStorage.removeItem('eduvoiy-'+k):localStorage.setItem('eduvoiy-'+k,JSON.stringify(p[k]))
  location.reload()
 })
 button(t('Yedeği indir','Download backup','Sicherung herunterladen'),async()=>{
  const {data}=await own()
  if(!data)return none
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data.payload)],{type:'application/json'}))
  a.download='eduvoiy.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  return t('Planım sayfasındaki Yedek bölümünden dosyayı yükleyebilirsin.','Import the file in the backup section of My plan.','Importiere die Datei unter Mein Plan im Sicherungsbereich.')
 })
 button(t('Bulut yedeğini sil','Delete cloud backup','Cloud-Sicherung löschen'),async()=>{
  if(!confirm(t('Hesaptaki yedek silinsin mi?','Delete your cloud backup?','Cloud-Sicherung löschen?')))return
  await backup().delete().eq('user_id',user.id).throwOnError()
  showLast()
  return t('Silindi.','Deleted.','Gelöscht.')
 })
 button(t('Çıkış yap','Sign out','Abmelden'),async()=>{
  const {error}=await db.auth.signOut({scope:'local'})
  if(error)throw error
  guest()
 })
 button(t('Hesabı sil','Delete account','Konto löschen'),async()=>{
  if(!confirm(t('Hesabın ve hesaptaki yedeğin kalıcı olarak silinecek. Bu cihazdaki kayıtlar kalır. Devam edilsin mi?','Your account and its backup will be permanently deleted. Data on this device stays. Continue?','Dein Konto und seine Sicherung werden endgültig gelöscht. Daten auf diesem Gerät bleiben. Fortfahren?')))return
  await db.rpc('eduvoiy_delete_account').throwOnError()
  await db.auth.signOut({scope:'local'})
  guest()
  return t('Hesabın silindi.','Your account has been deleted.','Dein Konto wurde gelöscht.')
 }).classList.add('sil')
}
guest()
function openAccount(){
 if(!signedIn&&!area.querySelector('form'))form()
 root.scrollIntoView({block:'start'})
}
document.querySelector('.hesap-ac').addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
 e.preventDefault()
 openAccount()
})
db.auth.onAuthStateChange((event,session)=>{
 if(event==='PASSWORD_RECOVERY'&&session?.user)return newPassword(session.user)
 if(event==='SIGNED_OUT'){recovery=false;return guest()}
 if(recovery)return
 if(session?.user){if(signedIn!==session.user.id)account(session.user)}
 else if(event==='INITIAL_SESSION'){
  if(linkError||linkCode){
   openAccount()
   status.textContent=linkError?t('Bağlantı geçersiz ya da süresi dolmuş. Yenisini iste.','The link is invalid or has expired. Request a new one.','Der Link ist ungültig oder abgelaufen. Fordere einen neuen an.'):t('Bağlantı bu tarayıcıda tamamlanamadı. Giriş yapmayı dene ya da bağlantıyı istediğin tarayıcıda aç.','The link could not be completed in this browser. Try signing in, or open it in the browser where you requested it.','Der Link konnte in diesem Browser nicht abgeschlossen werden. Melde dich an oder öffne ihn in dem Browser, in dem du ihn angefordert hast.')
  }else if(location.hash==='#hesap')openAccount()
 }
})
