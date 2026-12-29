# Eduvoiy web — devam notları
Yurt dışı üniversite rehberi: profesyonel, hızlı, telefonda da çalışan site. Yerel sunucu 4391 portunda.
## Kararlar
- Ad ve logo Eduvoiy (kullanıcı kararı, 24 Ara akşam). Veri ve metin kendimizin; Eduvoiy uygulamasından veri kopyalanmaz.
- Hesap yok: liste/profil/plan localStorage'da.
- Her rakamda kaynak + tarih. Bilinmeyen = "veri yok". Uydurma yok. Sıralar 25 Ara'dan beri resmî listelerden (aşağıya bak).
- ABD: College Scorecard. Dünya: OpenAlex (CC0). Ücret/yaşam/tarih: resmî sayfalar (veri/ucret.json, veri/ulkeler.json).
- Teknik: Node statik üretici, dist/, _headers ile CSP. Tasarım (24.12 öğleden sonra yenilendi, kullanıcı eskisini zayıf buldu): koyu lacivert + Eduvoiy mavisi #2f57e6, Mona Sans, Phosphor simge, WebGL2 dünya, fotoğraf + logolu kartlar.
## Durum
- [x] kaynak/abd.mjs → veri/ham-abd.json (739)
- [x] Resmî kurallar: veri/ulkeler.mjs, üniversite ücretleri: veri/ucretler.mjs (24.12'de doğrulandı). Doğrulama aracı: kaynak/bak.mjs
- [x] YÖK denklik kuralı: tıp SAY 50.000, diş SAY 80.000, eczacılık SAY 100.000, hukuk EA 100.000; kabul edilen 4 sıralamadan (ARWU, Leiden, QS, THE) en az ikisinde ilk 1000 ise YKS şartı yok. Kaynak: yok.gov.tr duyurusu (…fn0hU)
- [x] birlestir, fotoğraf, build, tasarım tamam
- [x] build.mjs + src/{stil.css,app.js,kure.js} + kaynak/sun.mjs (port 4391) yazıldı, ilk derleme tamam (00:45)
- [x] Görsel kontrol, npm test, arayüz testi (şimdi `npm run test:arayuz`) geçti; kaynak/dogrula.mjs her elle girilen rakamı sayfasında arar
- [x] Depo: github.com/resity2011-ui/eduvoiynew; canlı (noindex): https://eduvoiynew.resityilmaz2011.workers.dev. Eski adres https://eduvoiy.pota-proxy.workers.dev önceki yayını gösterir
- [x] Liste için küçük fotoğraflar public/foto/k (build üretir). UCL otomatik erişime kapalı: ücreti Bilinmiyor kaldı
- Not: yüklemeden hemen sonra canlı site birkaç saniye 'Veri yüklenemedi' diyebilir (yayılma), bekleyip kontrol et
- [x] ABD yurt/yemek/kitap gideri eklendi (739 okulun 699'u; 24 Ara 10:35). birlestir.mjs bir kez sessizce çöktü: çıkış kodunu ve uni.json tarihini kontrol et
- [x] Yeni tasarım (24 Ara): src/stil.css, src/kure.js, src/kart.mjs, build.mjs. `u.lg` logo var demek, `u.lo` boylam; karıştırma
- [x] Ülke kapakları elle seçildi (veri/kapak.json); fotoğraf olmayan görsel veri/foto-ele.json'a yazılır
- [x] "İngiltere" → "Birleşik Krallık" (İskoçya, Galler, K. İrlanda da var); aramada İngiltere çalışır, eski adres yönlenir
- Fotoğraf indirme: `HAM=veri/ham node kaynak/gorsel.mjs`. Wikimedia sınır koyunca 10 dakika bekler; ikinci kopyasını başlatma
- Önbellek: js/css/json için uzun Cache-Control verme; Cloudflare aynı kuralı 404'e de uygular, yayılma sırasında giren ziyaretçide site bozuk kalır (24 Ara'da bulundu, düzeltildi)
- Yükleme: `npm run deploy` (npx wrangler)
- Ücretler: veri/ucretler.mjs, elle girilen üniversite tutarları; yalnız okulun kendi sayfasından. `node kaynak/dogrula.mjs` PDF de okur; dönemlikten yıllığa çevrilen tutarlar ve 403 dönen siteler "BAK" çıkar, normaldir. Yeni sayfa ararken: `kaynak/bak.mjs`, `kaynak/uc.mjs`
- PDF tablosunda pdftotext satır kaydırabilir (Torino'da Türkiye 3.761 göründü, gerçeği 1.709). Tutarı girmeden sayfanın görüntüsüne bak
- Açık: Belçika Fransızca okullarında Türkiye ek ücretten muaf mı (ARES 2026-001 ek listesi, site otomatik erişime kapalı). Galway, Queen's Belfast, SDU sayfaları çelişkili ya da karışık, girilmedi
- [x] Burslar sayfası (24 Ara): veri/burslar.mjs, yalnız resmî sayfadan. Macaristan bursu 1 Şubat 2027 15.59'da kapanır (sayfa kendisi 'kapandı' yazar, ana sayfadaki bant kaybolur); sonra `son` alanını `kapali` metnine çevir. Mayıs'ta MEXT, eylülde GKS tarihlerini güncelle. İtalya bölge bursları (Torino, Bologna, Roma) eklendi; yeni ilanlar haziran-temmuzda çıkar, tarih ve tutarları o zaman güncelle
- [x] 24 Ara akşam: 23 İngiltere + 16 İtalya, İspanya, İsviçre, Japonya, Hollanda ücreti. `kaynak/kurs.mjs` bölüm sayfalarını gezip ücret dağılımı çıkarır
- [ ] Otomatik okumaya kapalı, tarayıcıdan elle bakılacak: UniMi, UniTo, Pavia, Tilburg, Durham, Dundee, Leicester, Royal Holloway. King's College London çok istekte 429 verdi, yavaş denenmeli (`internationalFee` alanı)
- [x] 24 Ara gece: 53 ücret daha (Avustralya, Kanada, İrlanda, Yeni Zelanda, İskandinavya, Asya, Polonya, Çekya, Macaristan, Verona) ve 34 fotoğraf. Toplam 985 ücret, 897 fotoğraf
- Fotoğraf yolu: `kaynak/aday-kat.mjs` Commons kategorisinden aday indirir, gözle seçilen `veri/foto-secim.json`'a yazılır, `HAM=veri/ham node kaynak/gorsel.mjs` indirir. İkisi aynı anda çalışmasın
- Yayın `npm run deploy` ile: önce üretir, sonra test eder, sonra yükler. Tek başına `wrangler deploy` eski `dist`i yükler
- [x] 24 Ara gece: kart hareketleri (sıralı giriş `data-hrk`, şeritte paralaks, karttan sayfaya view-transition `kapak`); tema.js `.hrk` sınıfını koyar, app.js yüklenmezse 4 sn sonra kaldırır
- [x] Liste 1.183 → 1.811: `kaynak/genislet.mjs yaz` (OpenAlex + Wikidata türü, elle ayıklama listesi içinde). birlestir.mjs çalışırsa ardından bunu çalıştır. Almanya'da özel ve Bavyera okullarına ücret yazılmaz (`ucretNot`)
- [x] Karşılaştırma yenilendi: kartlarda terazi düğmesi, alt çubuk her sayfada, ortak ölçekli maliyet çubukları, hazır karşılaştırmalar
- [x] Boş ücret kalmadı (24 Ara gece): 1.141 doğrulanmış, kalanı `veri/tahmin.mjs` ile "tahmini" etiketli aralık. `SINA=1 node build.mjs` tahminin doğrulanmışlara yakınlığını ölçer. Doğrulanmış sayılan yer: `D1(u)`
- [x] Küçük harita Google Haritalar'a gider; ülke şeridi fareyle sürüklenir ve yavaşça kayar; "Üniversiteyi tanı" ve "Yıl boyunca hava" bölümleri (`kaynak/zengin-yaz.mjs` → veri/zengin.json, veri/iklim.json; tanınan isimler elle seçili: veri/kisiler.mjs)
- [x] Yanlış logolar veri/logo-ele.json'da, yerine baş harf gösterilir
- [ ] Bulanık ve yanlış fotoğraflar değişiyor: `KUCUK=1 IDS=veri/ham-degis.json node kaynak/aday-kat.mjs` aday indirir → gözle seçim foto-secim.json + ham-yenile.json → `YALNIZ=foto ARA=5000 HAM=veri/ham node kaynak/gorsel.mjs`. Aday bulunamayan yanlış fotoğraflar foto-ele.json'a
- [ ] İsteğe bağlı: büyük okullara küçük fotoğraf galerisi; ~630 okulun logosu (YALNIZ olmadan gorsel.mjs)
- [x] 25 Ara gece: üniversite sayfasına "Bir bakışta", "Programlar", "Giriş koşulları", "Sana uygun mu?" (src/bolum.mjs, veri/sart.mjs). Karar: veriyi kendimiz, açık ve resmî kaynaklardan topluyoruz
- Olgular (QS/THE/ARWU, Leiden, öğrenci, kadro, uluslararası oran): `node kaynak/vikimetin.mjs` (Vikipedi metni, yavaş) → `node kaynak/olgu.mjs` → veri/olgu.json. Sıralar veri/sira.json'dan eklenir
- Programlar: `node kaynak/prog.mjs` → public/prog/ID.json + veri/prog.json. Ham dosyalar git'te yok: veri/ham-prog/acik. Kaynaklar: ABD IPEDS, BK Discover Uni (yalnız lisans, `prog-gb.mjs`), Hollanda DUO, Polonya RAD-on, Fransa Parcoursup + Mon Master, Norveç DBH API tablo 347 (POST /api/Tabeller/hentJSONTabellData), Finlandiya konfo-backend (istekler arası 30 sn), Portekiz Infocursos 2021. Ulaşılamayan: Avustralya CRICOS (503), İtalya dati-ustat (zaman aşımı), Almanya ve İsviçre'de açık liste yok; oralarda resmî arama sitesine düğme var (RESMI)
- Galeri: `node kaynak/galeri.mjs aday ids.json` → gözle seçim veri/galeri-secim.json → `node kaynak/galeri.mjs indir`. En az 2 fotoğrafı olan okulda görünür
- Amblem: `node kaynak/amblem.mjs ara` → veri/ham-amblem/*.webp gözle bakılır → `node kaynak/amblem.mjs al id,id`
- Bilgisayarda node ve python arada bir nedensiz çöküyor (i9-14900KF): aynı komutu yeniden çalıştır
- [x] 25 Ara 03:35: 310 galeri karesi, 235 yeni/yenilenmiş kapak (hepsine gözle bakıldı), benzer üniversite hesabı, YÖK bölümünde bilinen sıralar. 3 yalnız uzaktan kampüs rehberden çıkarıldı (build.mjs UZAK)
- KALAN 1: kapak fotoğrafları: `YALNIZ=foto ARA=5000 HAM=veri/ham node kaynak/gorsel.mjs` kaldığı yerden sürer (yaklaşık 750 kapak; küçük boy kalanlar 1600 px'e çıkar). Her partide yeni kapaklara gözle bak, kötüleri veri/foto-ele.json'a yaz. SECIM=1 yalnız foto-secim/foto-sehir seçimlerini indirir
- KALAN 4: IELTS değerlerinin çoğu tahmini; en çok aranan okullardan başlayarak resmî sayfadan doğrula (veri/sart.mjs TEKI)
- Arayüz testi uzun: kaynak/arayuz-test.js üçe bölünüp çalıştırılır

## 25 Aralık: üniversite sayfası yeniden çizildi
- Kutu yığını ve yan sütun kalktı. Her bölüm `bl()` (src/cizim.mjs): solda başlık + tek cümle + kaynak, sağda çizim.
- Renk kuralı: mavi = okul, kehribar `--sen` = sen / İstanbul. Emoji yok.
- Çizimler: sıra cetveli (`.sirala`, logaritmik), 100 kişilik tablo (`.yuz`, kisi.svg maskesi), puan cetveli (`.puan-c`, kullanıcının puanı `.senp`), alan kutuları (`.agac`, listeyi süzer), iki canlı saat (`[data-tz]`), Nobel ekseni (`.nobel`), sıcaklık çizimi.
- Düzey anahtarı (`name=dz`) ile "Sana uygun mu?" formundaki Düzey aynı bilgiyi paylaşır.
- `.cetvel` ve `.yol` adları /eslestir/ sayfasınındır; üniversite sayfasında kullanma.
- Yılı olmayan Nobel kaydı alınmaz (Wikidata'da kurgu kişiler var).
- Arayüz testini görünmez Chrome'da çalıştır: arkada kalan pencere saniyede 2 kare çizer, sahte zaman aşımı verir.

## 25 Aralık akşam: şerit, küre, hız ve telefon
- Ülke şeridi: scroll-snap tamamen kalktı (fare üstüne gelince 124 px zıplatıyordu), kartların yukarı kalkması da. Otomatik kayma yumuşak durur. Snap geri gelmesin.
- Küre: sürükleme artık tarayıcının metin sürüklemesine kaçmıyor, sınırda birikme yok, WebGL bağlamı kaybolunca kendini yeniden kurar, düşen kalite geri yükselir.
- Telefon (stil.css sonundaki bölüm, 760 px altı): üst çubuk aşağı kayarken çekilir (`html.asagi`), süzgeç alttan açılan sayfadır (`html.sayfa-ac`), okul ve ülke sayfasında fotoğraf üstte net, karşılaştırma ölçütü üstte değerler altta (`--n` sütun sayısı), bütçe listesi ilk 9 ülke + düğme.
- Önbellek: js/css/liste için uzun Cache-Control VERME (yayın yayılırken gelen 404 de saklanır). Yazı tipi 30 gün, görseller 1 gün + arkada yenileme.
- Arayüz testine 4 yeni denetim girdi: şerit, küre, süzgeç sayfası, üst çubuk. Gerçek telefonda denenmedi.
- [x] 25 Ara: ülke şeridi akıcı. Kendi akışı ve savrulma `.ray-i` üzerinde transform animasyonu (WAAPI, ekran kartında); `topla()` gidilen yolu scrollLeft'e çevirir. Yavaş akışı scrollLeft ile yapma: tam piksele yuvarlanır, titrer. Fotoğraf paralaksı bu yüzden kalktı. Şeritte kayma ölçerken `.ray-i` konumuna bak, scrollLeft akarken değişmez
- 25 Ara: sade/beyaz tasarım denendi, kullanıcı sevmedi (yerel dal `sade-gorunum`). Bu tasarım kalıyor

## 25 Aralık akşam: bütün okullara logo ve fotoğraf, Bölümler
- Logo: `node kaynak/simge.mjs ara` (okulun kendi sitesindeki simge) → `ara2` (sitenin başlığındaki logo) → `ara3` (Vikipedi/Wikidata). Sonuç gözle bakılmadan yayınlanmaz: eyalet arması, "Scholia", kişi fotoğrafı gibi yanlışlar gelir. logo.json `l:'okul'` = okulun kendi logosu, `d:1` = simge kutuyu doldurur (`.lg-d`)
- Fotoğraf: `node kaynak/foto-sparql.mjs` (Commons dosya adları, WDQS ile hızlı) → `node kaynak/foto-tam.mjs liste` → `indir` → `veri/ham-sec.mjs pafta/yaz` (git'te yok) ile gözle seçim → veri/foto-secim.json. Hiç iyi kampüs fotoğrafı yoksa şehir fotoğrafı: veri/foto-sehir.json, sitede "Şehirden" yazar. Sonra `SECIM=1 YALNIZ=foto ARA=1500 HAM=veri/ham node kaynak/gorsel.mjs`. Wikimedia'ya aynı anda tek iş; çoğalınca 10 dakika durdurur
- Logo devamı: `ara4` okul başına Commons/Vikipedi araması, en çok 3 aday (veri/ham-simge4), gözle seçilir
- Son 45 logo okul sitesinin başlığından tarayıcıyla alındı ve simgesi kesildi. 1.799 okulda logo var; kalan 9 okulda (siteleri kapalı ya da bot denetimli) kısaltma yazar: src/kart.mjs KISA
- `.lg` kutusunda `grid-template:100%/100%` kalsın; yoksa dikey logolar kutudan taşar
- Durum: sitede 2.225 üniversite, 88 ülke. Canlı listede fotoğrafı olan 2.087 okul; 138 okulun kartında fotoğraf yok.
- Kapaklar 1920 piksellik hazır boydan iner, ARA=2600; daha hızlısı 10 dakikalık durdurmaya yol açıyor
- Şehir fotoğrafı: `node kaynak/foto-sehir.mjs` şehrin Wikidata kaydından, `ara` şehrin Vikipedi maddesinden aday indirir (veri/ham-fc). Eşleme elle: veri/ham-sehir-ad.json
- Okul sayfasında lisans yüzdesi yalnız sayılar birbirini tutunca çizilir (src/bolum.mjs `oran`); tutmazsa öğrenci sayısı "Öğrenci ve kadro" satırına girer
- Bölümler: src/dal.mjs (16 bölüm, resmî program adlarını yakalayan kalıp). /bolumler/, /bolum/SLUG/, listede `d` süzgeci, Eşleştir'de Bölüm, aramada bölüm önerisi, okul sayfasında bölüm bağlantıları. Tıp, diş, eczacılıkta tutar yazılmaz (genel ücretten pahalı)
- Arayüz testi: `npm run test:arayuz` (arayuz/ klasörü)

## 25 Aralık: üç dil ve veri denetimi
- Kaynak dil Türkçe. `build.mjs` çevirir ve `.dil/<dil>/uret.mjs` çalıştırır; asıl üretici `uret.mjs`. Adresler: İngilizce kökte, `/tr/…`, `/de/…`; eski Türkçe adresler `_redirects` ile yönlenir. Yerel sunucu `_redirects` okumaz.
- Yeni metin eklenince `dil/sozluk.txt` veya `dil/sozluk-veri.txt`'e yaz (`= Türkçe` / EN / DE). Eksik çeviride derleme durur; `node kaynak/dil.mjs eksik` listeler. Türkçe harf içermeyen metin UYARMAZ, elle ekle. Aynı kelime iki anlamdaysa `dosya::anahtar`.
- Sıralar: listeleri `veri/ham-sr/`'ye indir (qs.json, the2.html, arwu.json) → `node kaynak/sira.mjs` → `HAM= node kaynak/olgu.mjs`. QS 2027, THE 2027, ARWU 2026. Listede olmayan okulda sıra yok. ARWU 2027 ağustosta, QS 2028 haziranda, THE 2028 ekimde çıkar.
- `node kaynak/duzelt.mjs` → veri/duzelt.json: ad, site adresi ve kuruluş yılı düzeltmeleri; uret.mjs uygular.
- OpenAlex yıllık yayın serisi sıçrıyorsa (205 okul) grafik ve toplam gizlenir.
- Kişi unvanları zamanla eskir (veri/kisiler.mjs): Ocak 2027'de yeni BM genel sekreteri, 2027'de Almanya cumhurbaşkanı.
- Doğrulanamayan: tahmini etiketli ~664 ücret ve çoğu IELTS aralığı.
- Dil ve para seçimi tarayıcı kutusu değil, kendi menümüz (`.acm`). Formlardaki `select` listeleri masaüstü Chrome/Edge'de `appearance:base-select` ile sitenin görünüşünde; bu CSS bloğu stil.css'in sonunda kalmalı. Safari/Firefox ve telefonda sistemin kendi listesi açılır.

## 26 Aralık: sade üst menü, ekran yüksekliğine göre ölçek
- Üst menüde dört bağlantı ve "Araçlar" listesi (`ARAC` dizisi: Eşleştir, Karşılaştır, YÖK denkliği). 1240 pikselin altında aynı liste ana menünün düz satırlarıdır.
- Tema düğmesi sayfanın altında, dillerin yanında (`.alt-ayar`).
- Ülke kartı boyu `--uk` (stil.css): açılış bölümünün boşlukları, şerit ve küre kartının yeri hep buna bağlı; tek başına değiştirme.
- Küre kartı şerit başlığının üstünde durur; etiketler kartın, şerit başlığının ve üst çubuğun altına girmez (kure.js `kd`, `rd`). Çakışma denetimi: `npm run test:arayuz -- kart`.
- Arayüz testi arada takılırsa önce bilgisayarda başka ağır iş var mı bak.
- Dil bağlantısı adresinin başına `!` yazılır (`href="!/"`); yoksa üretici `/`, `/plan/` gibi iki dilde aynı olan adresleri bulunduğu dile çevirir ve düğme aynı sayfada kalır. test.mjs `DIL-BAGLANTISI` bunu denetler.

## 27 Aralık: hata düzeltmeleri ve hesap
- `eduvoiy-profil`: `d` bölüm (Eşleştir), `dz` düzey L/M (okul sayfası). Aynı alanı iki işe kullanma; okurken `profil()` kullan, eski kayıtları dönüştürür.
- Yayın adı `wrangler.jsonc` içinde `eduvoiynew`; canlı adresle aynı kalmalı.
- `npm run kur` günlük kuru yeniler, ardından yeniden derle.
- Hesap isteğe bağlı: `src/hesap.js` (metinleri `t(tr,en,de)` ile kendi içinde), Supabase tablosu `eduvoiy_backups`. Yedeğin biçimi ve denetimi `src/yedek.js`; yedeğin tarihi `payload.tarih` içinde.
- `supabase/migrations/` dosyaları kendiliğinden uygulanmaz. `…_eduvoiy_delete_account.sql` uygulanana kadar "Hesabı sil" düğmesi "şu an kullanılamıyor" der. Aynı Supabase projesini başka uygulama kullanıyorsa hesap orada da silinir.
- Supabase'de yönlendirme adresleri: canlı site ve `/tr/plan/`, `/plan/`, `/de/plan/`. Listede yoksa doğrulama ve şifre bağlantıları siteye dönmez.
- Hesap testi: `npm run serve` açıkken `node arayuz/hesap.mjs` (Supabase'e istek gitmez).

## 27 Aralık: eksik ücret, gider, tarih ve hız
- 27 ülke için yaşam gideri, çoğu için ücret aralığı `veri/tahmin.mjs`'e eklendi. Dayanağın üçüncü alanı `{kt,ik}`: `kt` kontrol tarihi (yoksa `TARIH`), `ik:1` resmî olmayan kaynak. Sayfada ikisi de yazar.
- Bilerek boş bırakılanlar: Suudi Arabistan ve Arjantin devlet üniversiteleri (ücret duruma göre), Mısır devlet (kaynak kendi içinde çelişiyor), Güney Afrika (tek kaynak, gerçeğe göre düşük görünüyor), Türkiye (program maliyetine göre, tutar bulunamadı) ve kaynağı bulunamayan ülkeler.
- Ülke aralığı tek okulun ücretinden çıkarılmaz; en az iki doğrulanmış okul gerekir.
- `node kaynak/dogrula.mjs yeni`: yalnız `dogrulama.json`'da olmayan adresleri okur.
- Liste sütun düzeninde yazılır (`sutun`), okurken `satirlar()` ile açılır; ikisi `kaynak/ortak.mjs` içinde.
- Kapaklarda ara boy `public/foto/o` (1040 px, derlemede üretilir). Tam boyu yeniden sıkıştırmak kazandırmıyor, denendi. Yeni fotoğraf boyu ekleme: dosya sayısı 18.391, barındırma sınırı 20.000.

## 28 Aralık: sonradan eklenen okulların sırası
- `kaynak/sira.mjs` ülke listesinde sonradan eklenen 62 ülke yoktu; o ülkelerdeki 407 okulun hiçbirinde QS yok. Liste tamamlandı, eksik ülkede betik artık durur.
- Yapılacak: `veri/ham-sr/` dosyalarını (qs.json, the2.html, arwu.json; depoda yok) indirip `node kaynak/sira.mjs` → `HAM= node kaynak/olgu.mjs`. Betik `sira.json`'u baştan yazar; önce/sonra karşılaştır, var olan THE/ARWU kayıtları azalmasın.
- Üniversite listesinde THE ve ARWU sıralaması da seçilebilir.
- Dal derlemesi Cloudflare'de `npx wrangler preview` çalıştırır; `wrangler.jsonc` içinde `"previews": {}` olmazsa kontrol kırmızı olur. Bloğu silme.
