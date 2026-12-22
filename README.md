# Araba Sözlüğü

Arabanın parçalarını çizimlerle anlatan, Türkçe ve İngilizce bir sözlük. Site: https://koksal4071.github.io/araba-sozlugu/

Kurulum gerektirmez: `index.html` dosyasını tarayıcıda açmak yeterli.

## İçindekiler

- 6 bölümde 119 parça kartı: görevi, çalışması, parçaları, arıza belirtileri ve OBD kodları
- Her kart için etiketli SVG çizim
- Çalışan dört zamanlı motor şeması
- Şikâyetten nedene giden arıza rehberi
- 20 gösterge lambası ve ne yapılacağı
- 9 hesaplayıcı: lastik, devir-hız, sigorta ve kablo, akü, şarj, yakıt, motor hacmi, tork-güç, birim
- "Arızayı bul" oyunu: 12 müşteri, 12 arıza
- Günlük test ve usta dili sözlüğü
- TR / EN dil seçimi
- Her parça için iki dilde ayrı sayfa

## Dosyalar

| Dosya | İçeriği |
|---|---|
| `index.html` | Sayfa iskeleti |
| `css/style.css` | Görünüm |
| `js/kartlar.js` | Kart metinleri, çizimler, rehber ve hesaplayıcı verileri, kaynaklar |
| `js/uygulama.js` | Sayfa geçişi, arama, test, hesaplayıcılar |
| `js/ingilizce.js` | İngilizce metinler |
| `js/dil.js` | Dil değiştirme |
| `js/oyun.js` | Arızayı bul oyunu |
| `js/motor.js` | Motor animasyonu ve başlatma |
| `js/sayfalar.js` | Parçaların İngilizce sayfa adları |
| `parca/`, `en/parts/` | Her parçanın kendi sayfası (Türkçe, İngilizce) |
| `img/` | Paylaşım önizleme görselleri |
| `sitemap.xml` | Arama motorları için sayfa listesi |

`js` dosyaları birbirine bağlıdır, `index.html` içindeki sırayla yüklenmelidir.

Kütüphane kullanılmaz. Yalnız Barlow yazı tipi Google Fonts'tan gelir; internet yoksa sistem yazı tipi görünür. Kaydedilen kartlar ve oyun ilerlemesi yalnızca kullanıcının tarayıcısında tutulur.

## Kaynaklar

Kaynaklar kartların altında ve sitedeki Kaynaklar sayfasında yazar. Başlıcaları MEB Motorlu Araçlar Teknolojisi modülleri ve Bosch Electronic Automotive Handbook'tur. Metinler ve çizimler bu proje için hazırlanmıştır, kitaplardan kopyalanmamıştır.

## Uyarı

Genel bilgi içindir. Onarımda aracın kendi servis kitabı esas alınır. Oyundaki fiyatlar uydurmadır.
