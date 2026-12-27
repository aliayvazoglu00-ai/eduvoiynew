# Eduvoiy

Canlı: https://eduvoiynew.resityilmaz2011.workers.dev (arama motorlarına kapalı)

Yurt dışında üniversite okumak isteyen öğrenciler için maliyet ve başvuru rehberi. 88 ülkeden 2.225 üniversite; ücret, yaşam gideri, kabul verisi ve YÖK denklik koşulları tek yerde. İngilizce, Türkçe ve Almanca. Üyelik yok, çerez yok, reklam yok.

Eski adres https://eduvoiy.pota-proxy.workers.dev önceki yayını göstermeye devam eder.

![Ana sayfa](ekran/ana.png)

| Üniversite sayfası | Telefonda |
| --- | --- |
| ![Üniversite sayfası](ekran/universite.png) | ![Telefon görünümü](ekran/telefon.png) |

## Neler var

- **Üç dil:** İngilizce kökte, Türkçe `/tr/`, Almanca `/de/` altında.
- **Ana sayfa:** dönen dünya, İstanbul’dan ülkelere hatlar, bütçe çubuğu.
- **Her yerde arama:** her sayfada `Ctrl+K` veya `/`.
- **Keşfet:** ülke, alan ve bütçeye göre süzme, Türkçe adla arama.
- **Eşleştir:** bütçe, alan ve SAT puanına göre liste. Yüzde uydurmaz, neden uyduğunu yazar.
- **Bölümler ve burslar:** 16 bölüm, resmî sayfalardan burs koşulları ve tarihleri.
- **Karşılaştır:** dört üniversite yan yana, bağlantıyla paylaşılır.
- **Planım:** ülkeye göre yapılacaklar, takvime aktarma, yedek alma.
- **YÖK denkliği:** tıp, diş, eczacılık ve hukuk için sıralama ve YKS koşulu.
- Euro, lira ve dolar; açık ve koyu tema; telefon düzeni.

## Verinin kuralı

Her rakamın yanında kaynağı ve kontrol tarihi durur. Doğrulanamayan bilgi “Bilinmiyor” yazılır. Tahmin edilen tutarların yanında “tahmini” yazar. Kaynaklar: QS, THE ve ARWU listeleri, College Scorecard, OpenAlex, Wikidata, Wikimedia Commons, Avrupa Merkez Bankası, üniversitelerin ve göç idarelerinin sayfaları.

Elle girilen rakamlar `veri/ulkeler.mjs`, `veri/ucretler.mjs` ve `veri/burslar.mjs` içinde. `node kaynak/dogrula.mjs` hepsini kendi kaynak sayfasında yeniden arar ve sonucu `veri/dogrulama.json` dosyasına yazar.

## Çalıştırma

Node 22 gerekir. Depo büyük (fotoğraflar), ilk klon birkaç yüz MB iner.

```sh
git clone https://github.com/resity2011-ui/eduvoiynew.git
cd eduvoiynew
npm install
npm run build          # dist/ klasörünü üretir, 1-2 dakika sürer
npm run serve          # http://localhost:4391
npm test               # bağlantı, veri, çeviri ve kaynak denetimi
npm run kur            # günlük kuru yeniler; ardından yeniden derle
npm run test:arayuz    # sunucu açıkken, Chrome ile arayüz testi (2 dakika)
```

Bir şey değiştirince `npm run build` yeniden çalıştırılır; `dist/` elle düzenlenmez.

## Dosyalar

| Yer | Ne var |
| --- | --- |
| `uret.mjs` | Bütün sayfaları üreten dosya |
| `build.mjs` | Üç dile çevirir, her dil için `uret.mjs` çalıştırır |
| `src/stil.css`, `src/app.js`, `src/kure.js` | Görünüm, etkileşim, dünya |
| `src/bolum.mjs`, `src/dal.mjs`, `src/kart.mjs` | Üniversite sayfası bölümleri, bölümler, kartlar |
| `dil/` | Çeviri sözlüğü |
| `veri/` | Üniversite, ülke, ücret, burs verisi |
| `kaynak/` | Veri toplama araçları, yerel sunucu, test |
| `arayuz/` | Tarayıcı testleri |
| `DEVAM.md` | Alınan kararlar, bilinen tuzaklar, yarım işler |

## Birlikte çalışma

1. İşe başlamadan `git pull`, sonra kendi dalını aç: `git switch -c isim/konu`.
2. Küçük commit’ler at, mesajda ne değiştiğini yaz.
3. Göndermeden önce `npm run build` ve `npm test`; görünüm değiştiyse `npm run test:arayuz`.
4. `git push -u origin isim/konu`, sonra GitHub’da pull request aç. `main` dalına doğrudan gönderme.

**Yazı eklerken:** metin kodda Türkçe yazılır, çevirisi `dil/sozluk.txt` dosyasına üç satır olarak eklenir (`= Türkçe`, İngilizce, Almanca; bloklar arasında boş satır). Çeviri eksikse derleme durur. Türkçe harf içermeyen metinde uyarı çıkmaz, elle eklenir.

**Rakam eklerken:** kaynağı üniversitenin ya da kurumun kendi sayfası olmalı ve bağlantısı yanına yazılmalı.

**Yayın:** GitHub’a göndermek siteyi değiştirmez. `npm run deploy` yalnız Cloudflare hesabı yetkili olan kişide çalışır.

Varsayılan derleme `https://eduvoiynew.resityilmaz2011.workers.dev` adresini kullanır ve arama motorlarına kapalıdır. Farklı bir önizleme adresi için `SITE` tanımla ve `INDEKS` değerini 0 bırak. Üretimde `SITE` değerini doğrulanmış HTTPS alan adına ayarla ve `INDEKS=1` ile derle. Alan adı eksikse veya `workers.dev` üzerindeyse indeksleme açık derleme durur.

## Güvenlik

Sunucuda kullanıcı verisi yoktur; liste ve plan tarayıcıda kalır. Ana sayfadaki bütçe, eşleştirmeye geçerken sekmenin `sessionStorage` alanında tutulur ve form okuduğunda silinir. URL’ye yazılmaz. Sayfalar sıkı bir Content-Security-Policy ile sunulur, dış betik yüklenmez.

## Görseller

- `veri/kapak.json`: ülke kartında hangi üniversitenin fotoğrafı görünsün.
- `veri/foto-ele.json`: fotoğraf olmadığı için gösterilmeyen görseller.
- `kaynak/gorsel.mjs`: Commons’tan serbest lisanslı fotoğraf ve logo indirir, kaldığı yerden sürer.
- `kaynak/doku.mjs`: dünya dokusunu üretir.

## Lisans

Kod şimdilik kapalı. Fotoğrafların yazarı ve lisansı kendi üniversite sayfasında yazar; dökümü `veri/foto.json` ve `veri/logo.json` içindedir. Logolar sahiplerinin markasıdır.

Dünya dokusu NASA Blue Marble ve Black Marble (kamu malı), yazı tipi Mona Sans (OFL), simgeler Phosphor (MIT), bayraklar flag-icons (MIT).
