// npm run serve çalışırken: node arayuz/giris.mjs
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'

const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const url='http://127.0.0.1:4391/tr/'
const hatalar=[]
async function sayfa(width,height,options={}){
 const p=await browser.newPage({viewport:{width,height},...options})
 p.on('pageerror',e=>hatalar.push(e.message))
 await p.addInitScript(()=>{
  window.kareler=[]
  function kaydet(t){
   const s=document.querySelector('.kure-sahne')
   if(s&&document.documentElement.classList.contains('kure-oyna')){
    const r=s.getBoundingClientRect()
    kareler.push({t,x:r.x+r.width/2,y:r.y+r.height/2,w:r.width})
   }
   requestAnimationFrame(kaydet)
  }
  requestAnimationFrame(kaydet)
 })
 return p
}
async function yerinde(p){
 await p.waitForSelector('.kure.hazir')
 await p.waitForSelector('html:not(.kure-bekle):not(.kure-oyna)')
 const a=await p.locator('.kure').boundingBox()
 assert.deepEqual(await p.locator('.kure-sahne').boundingBox(),a)
 assert.equal(await p.locator('.kure-fon').isVisible(),false)
 return a
}
try{
 for(const [w,h,colorScheme] of [[1280,800,'light'],[390,844,'dark']]){
  const p=await sayfa(w,h,{colorScheme})
  await p.goto(url)
  const k=await yerinde(p)
  const kareler=await p.evaluate(()=>window.kareler)
  const ilk=kareler[0],son=kareler.at(-1)
  assert.ok(ilk&&Math.hypot(ilk.x-w/2,ilk.y-h/2)<1&&ilk.w<k.width*.4)
  assert.ok(son.t-ilk.t>2200&&son.t-ilk.t<2800)
  assert.ok(kareler.every((f,i)=>!i||f.w>=kareler[i-1].w-.01))
  assert.ok(Math.abs(son.w-k.width)<1&&Math.hypot(son.x-k.x-k.width/2,son.y-k.y-k.height/2)<1)
  await p.locator('.etiket.gor').first().click({force:true})
  await p.locator('.kure-not:not([hidden])').waitFor({timeout:3000})
  console.log(w,h,'OK',Math.round(son.t-ilk.t),'ms')
  await p.close()
 }
 const p=await sayfa(390,844,{reducedMotion:'reduce'})
 await p.goto(url)
 await yerinde(p)
 assert.equal(await p.evaluate(()=>kareler.length),0)
 await p.emulateMedia({reducedMotion:'no-preference'})
 for(const olay of ['klavye','hareket']){
  await p.reload({waitUntil:'domcontentloaded'})
  await p.waitForSelector('html.kure-oyna',{timeout:5000})
  if(olay==='klavye')await p.keyboard.press('Tab')
  else await p.emulateMedia({reducedMotion:'reduce'})
  await p.waitForSelector('html:not(.kure-oyna)',{timeout:600})
  await yerinde(p)
 }
 await p.emulateMedia({reducedMotion:'no-preference'})
 await p.route('**/varlik/nokta.json',r=>r.abort())
 await p.reload()
 await p.waitForSelector('html:not(.kure-bekle):not(.kure-oyna)',{timeout:3000})
 await p.locator('#q').fill('Bonn')
 assert.deepEqual(hatalar,[])
 console.log('Hareket tercihi, klavye ve yükleme hatası OK')
}finally{await browser.close()}
