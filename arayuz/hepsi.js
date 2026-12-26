async (page) => { const T=[
async (page) => { const br = await page.context().browser().browserType().launch({ headless: true, channel: 'chrome' }); try { const c = await br.newContext({ acceptDownloads: true }); return await (async (page) => {
  const o = [], err = [], B = 'http://127.0.0.1:4391/tr', bek = ms => page.waitForTimeout(ms)
  page.setDefaultTimeout(4000)
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) err.push(page.url().slice(21) + ' ' + m.text().slice(0, 150)) })
  page.on('pageerror', e => err.push('HATA ' + e.message))
  const dene = async (n, f) => { try { const v = await f(); o.push((v ? 'OK   ' : 'HATA ') + n + (typeof v === 'string' ? ': ' + v : '')) } catch (e) { o.push('HATA ' + n + ': ' + e.message.split('\n')[0]) } }
  const oku = async d => { let s = ''; for await (const c of await d.createReadStream()) s += c; return s }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(B + '/universiteler/'); await page.evaluate(() => localStorage.clear()); await page.reload()
  await dene('ülke ve ücretsiz süzgeci', async () => { await page.locator('#suz').getByLabel('Ülke').selectOption('DE'); await page.getByLabel('Yıllık ücret en fazla').selectOption({ label: 'Ücretsiz olanlar' }); await bek(300); const t = await page.locator('.satir').allInnerTexts(); return t.length && !/Technical University of Munich|Heidelberg|Erlangen|Ludwig/.test(t.join()) && t.length + ' satır, ' + page.url().slice(35) })
  await dene('sıralama ve IELTS süzgeci', async () => { await page.goto(B + '/universiteler/?r=100&i=6.5&u=5000'); await bek(500); const n = parseInt(await page.locator('#adet').innerText()), s = (await page.locator('.satir .sr dd').allInnerTexts()).map(x => parseInt(x)); return n > 5 && n < 60 && s.every(x => x <= 200) && n + ' üniversite' })
  await dene('Türkçe arama', async () => { await page.goto(B + '/universiteler/'); await page.getByRole('searchbox').fill('münih'); await bek(400); return (await page.locator('.satir h3').allInnerTexts()).join('; ') })
  await dene('listeye ekleme', async () => { await page.locator('.satir button').first().click(); await page.goto(B + '/plan/'); await bek(400); return !(await page.locator('main').innerText()).includes('Henüz üniversite') })
  await dene('plan', async () => { await page.locator('#planform select').first().selectOption({ label: 'Birleşik Krallık' }); await bek(300); await page.locator('.gorev input').first().check(); await page.reload(); await bek(400); if (!await page.locator('.gorev input').first().isChecked()) return false; return (await page.locator('.gorev li').allInnerTexts()).map(x => x.split('\n').slice(0, 2).join(' ')).join(' | ') })
  await dene('takvim dosyası', async () => { const p = page.waitForEvent('download'); p.catch(() => 0); await page.locator('#ics').click(); const s = await oku(await p); return /^BEGIN:VCALENDAR\r\n/.test(s) && (s.match(/BEGIN:VEVENT/g) || []).length + ' olay, ' + s.match(/DTSTART[^\r]*/g).join(' ') })
  await dene('yedek', async () => { const p = page.waitForEvent('download'); p.catch(() => 0); await page.getByRole('button', { name: 'Yedeği indir' }).click(); const s = JSON.parse(await oku(await p)); return Object.keys(s).join(',') })
  await dene('eşleştir', async () => { await page.goto(B + '/eslestir/'); await page.locator('main form input').first().fill('15000'); await page.locator('main form button').first().click(); await bek(400); const t = await page.locator('main').innerText(); return (t.match(/En düşük maliyeti bütçene uyan[^\n]*/) || [''])[0] })
  await dene('karşılaştır', async () => { await page.goto(B + '/karsilastir/#massachusetts-institute-of-technology,technical-university-of-munich'); await bek(400); return (await page.locator('table').innerText()).replace(/\s+/g, ' ').slice(0, 330) })
  await dene('hazır karşılaştırma ve özet', async () => { await page.evaluate(() => localStorage.clear()); await page.goto(B + '/karsilastir/'); await page.reload(); await bek(400); await page.locator('[data-hazir]').first().click(); await bek(300); const t = await page.locator('.mal > p').innerText(); return await page.locator('.mal-s').count() === 3 && /En uygunu/.test(t) && t })
  await dene('karttan karşılaştırma', async () => { await page.evaluate(() => localStorage.clear()); await page.goto(B + '/universiteler/'); await page.locator('.satir .kar-d').nth(0).click(); const a = await page.locator('.kiyas-cubuk').innerText(); await page.locator('.satir .kar-d').nth(1).click(); await page.locator('.kiyas-cubuk a').click(); await bek(500); return /bir tane daha/.test(a) && page.url().includes('/karsilastir/#') && await page.locator('.mal-s').count() === 2 })
  await dene('zararlı bağlantı', async () => { await page.goto(B + '/karsilastir/#%3Cimg%20src=x%20onerror=alert(1)%3E'); await page.reload(); await bek(300); return await page.locator('img[onerror], img[src=x]').count() === 0 && await page.locator('.mal-s').count() === 0 })
  await dene('YÖK seçimi', async () => { await page.goto(B + '/denklik/'); await page.locator('input[value=huk]').check(); await bek(200); const t = (await page.locator('.koyu-bant').innerText()).replace(/\n/g, ' ').slice(-190); return /EA/.test(t) && t })
  o.push('Konsol: ' + ([...new Set(err)].join(' || ') || 'temiz'))
  return o.join('\n')
})(await c.newPage()) } finally { await br.close() } },
async (page) => { const br = await page.context().browser().browserType().launch({ headless: true, channel: 'chrome' }); try { const c = await br.newContext({ acceptDownloads: true }); return await (async (page) => {
  const o = [], err = [], B = 'http://127.0.0.1:4391/tr', bek = ms => page.waitForTimeout(ms)
  page.setDefaultTimeout(4000)
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) err.push(page.url().slice(21) + ' ' + m.text().slice(0, 150)) })
  page.on('pageerror', e => err.push('HATA ' + e.message))
  const dene = async (n, f) => { try { const v = await f(); o.push((v ? 'OK   ' : 'HATA ') + n + (typeof v === 'string' ? ': ' + v : '')) } catch (e) { o.push('HATA ' + n + ': ' + e.message.split('\n')[0]) } }
  const oku = async d => { let s = ''; for await (const c of await d.createReadStream()) s += c; return s }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(B + '/universiteler/'); await page.evaluate(() => localStorage.clear()); await page.reload()
  await dene('burslar', async () => { await page.goto(B + '/burslar/'); const t = await page.locator('[data-son]').first().innerText(); return /gün kaldı|son gün|kapandı/i.test(t) && await page.locator('.burs').count() + ' burs, ' + t.replace(/\n/g, ' ') })
  await dene('404', async () => { const r = await page.goto(B + '/olmayan/'); return r.status() === 404 && await page.title() })
  err.length = 0
  await dene('ana sayfa araması, klavye', async () => { await page.goto(B + '/'); await bek(400); await page.locator('main input').first().fill('bolon'); await page.locator('.giris .oneri a').first().waitFor(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForURL(/universite\//); return page.url() })
  await dene('her yerde arama, Ctrl+K', async () => { await page.goto(B + '/veri/'); await page.keyboard.press('Control+k'); await page.locator('#qg').fill('almanya'); await bek(500); const n = await page.locator('#onerig li').count(); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await bek(100); return n > 0 && !await page.locator('#ara-pen').evaluate(d => d.open) && n + ' öneri' })
  await dene('bütçe çizgisi', async () => { await page.goto(B + '/'); const g = page.locator('#butce'); await g.fill('12'); const a = await page.locator('#butce-s').innerText(); await g.fill('60'); const b = await page.locator('#butce-s').innerText(); await page.click('#para'); await page.click('[data-para=TRY]'); const c = await page.locator('#butce-o').innerText(); await page.click('#para'); await page.click('[data-para=EUR]'); return a !== b && /₺/.test(c) && a + ' → ' + b + ' ' + c })
  await dene('seçki sekmeleri', async () => { await page.locator('[role=tab]').nth(1).click(); return await page.locator('#rp1 .satir').count() === 8 && !await page.locator('#rp0').isVisible() })
  await dene('küre ülke kartı', async () => { await page.goto(B + '/'); await bek(3200); await page.locator('.etiket.gor').first().click({ force: true }); await bek(300); return (await page.locator('.kure-not').innerText()).replace(/\s+/g, ' ') })
  await dene('kırık görsel yok', async () => { const k = []; for (const u of ['/', '/ulkeler/', '/universiteler/', '/universite/harvard-university/']) { await page.goto(B + u); k.push(...await page.evaluate(async () => { const I = [...document.images].filter(i => i.offsetParent); for (const i of I) i.loading = 'eager'; await Promise.all(I.map(i => i.decode().catch(() => 0))); return I.filter(i => !i.naturalWidth).map(i => i.src) })) } return k.length ? Promise.reject(Error(k.slice(0, 3).join())) : true })
  await dene("program listesi", async () => { await page.goto(B + "/universite/aberystwyth-university/"); await page.locator("#programlar").scrollIntoViewIfNeeded(); await bek(700); const P = page.locator("#programlar"), say = async () => +(await P.locator(".prog-n").innerText()).replace(/\D/g, ""); const a = await say(); await P.getByRole("searchbox").fill("computer"); await bek(300); const b = await say(); const t = (await P.locator(".prog-l li").allInnerTexts()).every(x => /comput/i.test(x)); await P.getByRole("searchbox").fill(""); await P.locator("select").selectOption({ index: 1 }); await bek(300); const c = await say(); return a > b && b > 0 && t && c > 0 && c < a && [a, b, c].join(" / ") })
  await dene("sana uygun mu", async () => { await page.evaluate(() => localStorage.clear()); await page.goto(B + "/universite/harvard-university/"); const U = page.locator("#uygun"); await U.locator("input").first().fill("90000"); await U.locator(".uygun-s b").first().waitFor(); const t = (await U.locator(".uygun-s").innerText()).replace(/\s+/g, " "); await page.reload(); await U.locator(".uygun-s b").first().waitFor(); return /tutuyor/.test(t) && (await U.locator("input").first().inputValue()).replace(/\D/g, "") === "90000" && t.slice(0, 160) })
  await dene("bölüm menüsü", async () => { for (const h of ["#programlar", "#kosullar", "#tani"]) { await page.locator(`.u-gez a[href="${h}"]`).click(); await bek(900); if (await page.locator(".u-gez a.su").getAttribute("href") !== h) return false } return true })
  await dene('telefon menüsü', async () => { await page.setViewportSize({ width: 390, height: 800 }); await page.goto(B + '/'); await page.locator('.ust .menu-ac').click(); return await page.locator('.ana-menu a').first().isVisible() })
  o.push('Konsol: ' + ([...new Set(err)].join(' || ') || 'temiz'))
  return o.join('\n')
})(await c.newPage()) } finally { await br.close() } },
async (page) => { const br = await page.context().browser().browserType().launch({ headless: true, channel: 'chrome' }); try { const c = await br.newContext({ acceptDownloads: true }); return await (async (page) => {
  const o = [], err = [], B = 'http://127.0.0.1:4391/tr', bek = ms => page.waitForTimeout(ms)
  page.setDefaultTimeout(4000)
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) err.push(page.url().slice(21) + ' ' + m.text().slice(0, 150)) })
  page.on('pageerror', e => err.push('HATA ' + e.message))
  const dene = async (n, f) => { try { const v = await f(); o.push((v ? 'OK   ' : 'HATA ') + n + (typeof v === 'string' ? ': ' + v : '')) } catch (e) { o.push('HATA ' + n + ': ' + e.message.split('\n')[0]) } }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(B + '/universite/stanford-university/'); await page.evaluate(() => localStorage.clear()); await page.reload()
  // üniversite sayfası çizimleri
  await dene('puan cetvelde', async () => { const f = page.locator('.uygun-f'); await f.locator('input').nth(1).fill('6,5'); await f.locator('input').nth(2).fill('1400'); await bek(300); const t = await page.locator('.senp:visible').allInnerTexts(); await f.locator('input').nth(1).fill(''); await bek(300); return t.join() === 'sen 6,5,sen 1.400' && await page.locator('[data-cet=i] .senp').count() === 0 && t.join(' | ') })
  await dene('düzey anahtarı formla ortak', async () => { await page.locator('.dz label').nth(1).click(); const a = await page.locator('.uygun-f [name=d]').inputValue(), g = await page.locator('.kos .dl:visible').count(); await page.locator('.uygun-f [name=d]').selectOption('L'); return a === 'M' && g === 0 && await page.locator('.dz input[value=L]').isChecked() && await page.locator('.kos .dy:visible').count() === 0 })
  await dene('alan kutusu listeyi süzer', async () => { const b = page.locator('.agac button').nth(1); await b.click(); await page.locator('.prog-l li').first().waitFor(); const s = await page.locator('.prog-s select').inputValue(), k = await b.getAttribute('data-al'), p = await b.getAttribute('aria-pressed'); await b.click(); return s === k && p === 'true' && await page.locator('.prog-s select').inputValue() === '' })
  await dene('iki saat', async () => { const t = await page.locator('.saat b').allInnerTexts(); const [a, b] = t.map(x => +x.split('.')[0]); return [10, 11].includes((a - b + 24) % 24) && t.join(' / ') })
  await dene('nobel noktası', async () => { const l = page.locator('.nobel li').first(); await l.scrollIntoViewIfNeeded(); await l.hover(); const a = await page.locator('.nb-o b').innerText(); return (await l.getAttribute('data-n')).startsWith(a) && a })
  await dene('öğrenci tablosu', async () => { await page.locator('.kume .secim label').nth(1).click(); return await page.locator('.km1').isVisible() && !await page.locator('.km0').isVisible() })
  return o.concat(err.length ? err : 'konsol temiz').join('\n')
})(await c.newPage()) } finally { await br.close() } },
async (page) => { const br = await page.context().browser().browserType().launch({ headless: true, channel: 'chrome' }); try { const c = await br.newContext({ acceptDownloads: true }); return await (async (page) => {
  const o = [], err = [], B = 'http://127.0.0.1:4391/tr', bek = ms => page.waitForTimeout(ms)
  page.setDefaultTimeout(4000)
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) err.push(page.url().slice(21) + ' ' + m.text().slice(0, 150)) })
  page.on('pageerror', e => err.push('HATA ' + e.message))
  const dene = async (n, f) => { try { const v = await f(); o.push((v ? 'OK   ' : 'HATA ') + n + (typeof v === 'string' ? ': ' + v : '')) } catch (e) { o.push('HATA ' + n + ': ' + e.message.split('\n')[0]) } }
  const oku = async d => { let s = ''; for await (const c of await d.createReadStream()) s += c; return s }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(B + '/universiteler/'); await page.evaluate(() => localStorage.clear()); await page.reload()
  await dene('ülke kartlarının fotoğrafları', async () => {
    await page.goto(B+'/ulkeler/')
    return page.locator('.ulkeler .ulke-k').evaluateAll(async cards=>cards.length>0 && (await Promise.all(cards.map(async card=>{
      const img=card.querySelector('img[src^="/foto/"]')
      if(!img)return false
      img.loading='eager'
      await img.decode()
      return img.naturalWidth>0
    }))).every(Boolean))
  })
  await dene('sıfır bütçe ve ücretsiz üniversite listesi', async () => {
    await page.goto(B+'/')
    const slider=page.locator('#butce'), link=page.locator('#butce-devam')
    const hedef=await link.evaluate(a=>a.href)
    await slider.fill('0')
    const adet=parseInt(await page.locator('#butce-s b').first().innerText())
    await slider.fill('24')
    if(await link.evaluate(a=>a.href)!==hedef)return false
    await slider.fill('0')
    await link.click()
    await page.waitForFunction(n=>Number(document.querySelector('#adet b')?.textContent)===n,adet)
    return adet>0 && await page.inputValue('select[name=u]')==='0'
  })
  await dene('bütçe aktarımı ve eşleşme sayısı', async () => {
    await page.goto(B+'/')
    await page.locator('#butce').fill('24')
    const adet=await page.locator('#butce-s b').last().innerText()
    await page.click('#butce-devam')
    const baslik=await page.locator('#esb').innerText()
    return !page.url().includes('24000') && await page.inputValue('#esform [name=b]')==='24000' && adet.match(/[0-9.]+/)?.[0]===baslik.match(/[0-9.]+/)?.[0] && /[0-9]/.test(adet)
  })
  await dene('tema seçimi ve bölüm fotoğrafları', async () => {
    await page.goto(B+'/')
    const tema=page.locator('.tema-sec'), ilk=await tema.getAttribute('aria-pressed')
    await tema.click(); await page.goto(B+'/bolumler/')
    const degisti=await tema.getAttribute('aria-pressed')!==ilk
    await tema.click()
    return degisti && await page.locator('.dal').count()===await page.locator('.dal img').count()
  })
  await dene('şerit akar ve ok tuşuyla ilerler', async () => {
    await page.setViewportSize({width:1440,height:900}); await page.goto(B+'/')
    const ray=page.locator('.ray'), konum=()=>ray.evaluate(r=>r.querySelector('.ray-i').getBoundingClientRect().x)
    await ray.scrollIntoViewIfNeeded(); await page.mouse.move(5,5); const x=await konum(); await bek(2400)
    if(await konum()>=x-5)return false
    if(await page.locator('.ray-d a,#hareket').count())return false
    if(!await page.locator('.tema-sec + .planim').count())return false
    await ray.press('ArrowRight'); await bek(750); return await konum()<x-50
  })
  await dene('küre çok çevrilince takılmaz', async () => { await page.goto(B + '/'); await page.locator('.kure').evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.locator('.kure.hazir').waitFor(); await page.evaluate(() => { window.__c = 0; for (const t of ['pointercancel', 'dragstart']) document.addEventListener(t, () => __c++, true) }); const k = await page.locator('.kure').boundingBox(), X = k.x + k.width * .55, Y = Math.max(150, k.y + k.height * .3), yer = () => page.evaluate(() => [...document.querySelectorAll('.etiket')].map(e => e.style.transform).join()); for (let i = 0; i < 10; i++) { await page.mouse.move(X, Y); await page.mouse.down(); await page.mouse.move(X + (i % 2 ? -600 : 300), Y + (i % 3 - 1) * 250, { steps: 10 }); await page.mouse.up() } await bek(300); const a = await yer(); await page.mouse.move(X, Y); await page.mouse.down(); await page.mouse.move(X - 150, Y, { steps: 6 }); const b = await yer(); await page.mouse.up(); return a !== b && await page.evaluate(() => __c) === 0 })
  await dene('telefon menüsü', async () => { await page.setViewportSize({ width: 390, height: 800 }); await page.goto(B + '/'); await page.locator('.ust .menu-ac').click(); return await page.locator('.ana-menu a').first().isVisible() })
  await dene('telefonda süzgeç sayfası', async () => { await page.goto(B + '/universiteler/'); await page.locator('.suz-dugme').click(); await bek(450); await page.locator('#suz').getByLabel('Ülke').selectOption('DE'); await bek(250); const u = page.locator('.suz-uyg'), t = await u.innerText(); await u.click(); await bek(450); const g = await page.locator('.suz-govde').isVisible(), n = await page.locator('.suz-n').innerText(); await page.locator('.suz-dugme').click(); await bek(450); await page.keyboard.press('Escape'); await bek(450); return /^\d+ üniversiteyi göster$/.test(t) && !g && n === '1' && !await page.locator('.suz-govde').isVisible() && t })
  await dene('telefonda üst çubuk çekilir', async () => { const g = () => page.locator('.ust').evaluate(e => e.getBoundingClientRect().bottom); await page.mouse.wheel(0, 700); await bek(600); const a = await g(); await page.mouse.wheel(0, -200); await bek(600); return a <= 1 && await g() > 50 })
  o.push('Konsol: ' + ([...new Set(err)].join(' || ') || 'temiz'))
  return o.join('\n')
})(await c.newPage()) } finally { await br.close() } },
async (page) => { const br = await page.context().browser().browserType().launch({ headless: true, channel: 'chrome' }); const o=[]; try {
 for (const w of [390,320]) { const c = await br.newContext({ viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true }); const p = await c.newPage(); p.on('pageerror',e=>o.push('HATA '+e.message))
 for (const u of [...['/','/universiteler/','/ulkeler/','/ulke/almanya/','/universite/stanford-university/','/universite/university-of-oxford/','/eslestir/','/karsilastir/#eth-zurich,university-of-oxford,stanford-university','/plan/?c=DE','/burslar/','/bolumler/','/bolum/tip/','/bolum/elektrik-elektronik/'].map(x=>'/tr'+x),'/','/universities/','/country/germany/','/university/stanford-university/','/match/','/compare/#eth-zurich,university-of-oxford,stanford-university','/plan/?c=DE','/scholarships/','/recognition/','/data/','/de/','/de/universitaeten/','/de/land/deutschland/','/de/universitaet/university-of-bologna/','/de/finden/','/de/vergleich/#eth-zurich,university-of-oxford','/de/plan/?c=GB','/de/stipendien/','/de/anerkennung/','/de/daten/','/de/fach/wirtschaftsingenieurwesen/']) { await p.goto('http://127.0.0.1:4391'+u); await p.waitForTimeout(500)
  const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth,iw=innerWidth,B=[];for(const e of document.querySelectorAll('main *,header *,.kiyas-cubuk,body>*')){const b=e.getBoundingClientRect();if(b.width&&b.right>screen.width+1){let a=e.parentElement,k=0;for(;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a);if(s.overflowX!='visible'){k=1;break}}if(!k)B.push(e.tagName+'.'+e.className+' '+Math.round(b.right))}}return [sw,iw,B.slice(0,6)]})
  if(r[0]>w||r[1]>w||r[2].length)o.push([w,u,...r]) } await c.close() } return o } finally { await br.close() } }
,
]; const r=[]; await Promise.all([[0,3],[1],[2,4]].map(async g=>{for(const i of g)r[i]=await T[i](page)})); const s=r.map(x=>typeof x==="string"?x.split("\n").map(l=>l.slice(0,110)):x); return JSON.stringify([s.flat().filter(l=>!String(l).startsWith("OK")),s.flat().filter(l=>String(l).startsWith("OK")).length]) }
