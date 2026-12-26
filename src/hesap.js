import {createClient} from '@supabase/supabase-js'

const root=document.querySelector('#hesap')
const url='https://birodugitevpuydcwszg.supabase.co'
const key='sb_publishable_ssgQk_4_reBaLmH9AhbGqA_EoAzHcIo'
const lang={tr:0,en:1,de:2}[document.documentElement.lang.split('-')[0]]??1
const t=(...s)=>s[lang]
const login=t('Giriş yap','Sign in','Anmelden'),register=t('Hesap oluştur','Create account','Registrieren')
const notice=t('Üyelik isteğe bağlı. Misafir olarak devam edebilirsin.','An account is optional. You can continue as a guest.','Ein Konto ist optional. Du kannst als Gast fortfahren.')
const fail=t('İşlem tamamlanamadı. Bağlantını ve giriş bilgilerini kontrol et.','Could not complete the request. Check your connection and credentials.','Bitte prüfe deine Verbindung und Anmeldedaten.')
const redirectTo=location.origin+location.pathname
const db=createClient(url,key,{auth:{flowType:'pkce'}})
const backup=()=>db.from('eduvoiy_backups')
const keys=['liste','kiyas','plan','profil','para']
const status=document.createElement('p')
status.setAttribute('role','status')
const area=document.createElement('div')
root.append(area,status)
let busy=false
async function run(fn){
 if(busy)return
 busy=true
 status.textContent='…'
 try{status.textContent=await fn()||''}catch{status.textContent=fail}finally{busy=false}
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
let signedIn=false
function guest(){
 signedIn=false
 area.textContent=notice
 button(login+' / '+register,()=>{form()},true)
}
async function form(){
 area.innerHTML=`<form class="form"><label class="alan">${t('E-posta','Email','E-Mail')}<input type="email" name="email" required autocomplete="email"></label><label class="alan">${t('Şifre','Password','Passwort')}<input type="password" name="password" required minlength="8" autocomplete="current-password"></label><div><button class="dg isaret">${login}</button> <button class="dg acik" value="signup">${register}</button></div></form>`
 const f=area.firstElementChild
 f.onsubmit=e=>{
  e.preventDefault()
  const signup=e.submitter?.value==='signup'
  run(async()=>{
   const data=Object.fromEntries(new FormData(f))
   const res=signup?await db.auth.signUp({...data,options:{emailRedirectTo:redirectTo}}):await db.auth.signInWithPassword(data)
   if(res.error)throw res.error
   if(!res.data.session){f.reset();return t('Doğrulama bağlantısı için e-postanı kontrol et.','Check your email for a confirmation link.','Prüfe dein Postfach auf den Bestätigungslink.')}
   account(res.data.session.user)
  })
 }
 button(t('Misafir olarak devam et','Continue as guest','Als Gast fortfahren'),guest)
 const row=document.createElement('div')
 row.className='sosyal-giris'
 f.before(row)
 const logos=document.querySelector('#saglayici-logo').content.children
 const options=['google','apple'].map((provider,i)=>{
  const name=i?'Apple':'Google'
  const b=button(t(name+' ile devam et','Continue with '+name,'Weiter mit '+name),async()=>{
   const {error}=await db.auth.signInWithOAuth({provider,options:{redirectTo}})
   if(error)throw error
  })
  b.disabled=true
  b.prepend(logos[i].cloneNode(true))
  row.append(b)
  return {provider,b}
 })
 const settings=await fetch(url+'/auth/v1/settings',{headers:{apikey:key},signal:AbortSignal.timeout(6000)}).then(r=>r.json()).catch(()=>null)
 for(const {provider,b} of options){
  if(settings?.external?.[provider])b.disabled=false
  else{
   const note=document.createElement('small')
   note.textContent=settings?.external?t('Yakında','Coming soon','Demnächst'):t('Kullanılamıyor','Unavailable','Nicht verfügbar')
   b.append(note)
  }
 }
}
function account(user){
 signedIn=true
 area.textContent=user.email||''
 const note=document.createElement('p')
 note.textContent=t('Yedek, liste, karşılaştırma, plan, profil ve para birimini içerir. Çıkışta cihazdaki kayıtlar kalır.','Backups include your list, comparison, plan, profile and currency. Local data stays after sign-out.','Die Sicherung enthält Liste, Vergleich, Plan, Profil und Währung. Lokale Daten bleiben nach der Abmeldung erhalten.')
 area.append(note)
 const own=()=>backup().select('payload').eq('user_id',user.id).maybeSingle().throwOnError()
 button(t('Hesaba yedekle','Back up to account','Im Konto sichern'),async()=>{
  if(!confirm(t('Cihazdaki veriler hesaba gönderilecek ve önceki yedeğin yerini alacak. Devam edilsin mi?','Upload device data and replace the existing backup?','Gerätedaten hochladen und die bisherige Sicherung ersetzen?')))return
  const payload={eduvoiy:1,...Object.fromEntries(keys.map(k=>[k,JSON.parse(localStorage.getItem('eduvoiy-'+k))]))}
  await backup().upsert({user_id:user.id,payload}).throwOnError()
  return t('Yedeklendi.','Saved.','Gesichert.')
 },true)
 button(t('Yedeği indir','Download backup','Sicherung herunterladen'),async()=>{
  const {data}=await own()
  if(!data)return t('Yedek yok.','No backup yet.','Keine Sicherung vorhanden.')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data.payload)],{type:'application/json'}))
  a.download='eduvoiy.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  return t('Planım sayfasındaki Yedek bölümünden dosyayı yükleyebilirsin.','Import the file in the backup section of My plan.','Importiere die Datei unter Mein Plan im Sicherungsbereich.')
 })
 button(t('Bulut yedeğini sil','Delete cloud backup','Cloud-Sicherung löschen'),async()=>{
  if(!confirm(t('Hesaptaki yedek silinsin mi?','Delete your cloud backup?','Cloud-Sicherung löschen?')))return
  await backup().delete().eq('user_id',user.id).throwOnError()
  return t('Silindi.','Deleted.','Gelöscht.')
 })
 button(t('Çıkış yap','Sign out','Abmelden'),async()=>{
  const {error}=await db.auth.signOut({scope:'local'})
  if(error)throw error
  guest()
 })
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
 if(session?.user)account(session.user)
 else if(event==='SIGNED_OUT')guest()
 else if(event==='INITIAL_SESSION'&&location.hash==='#hesap')openAccount()
})
