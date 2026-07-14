# ONECRAFT

Modern, responsive ve tek sayfalı Minecraft Survival sitesi. Sadece HTML5, CSS3 ve JavaScript kullanır; derleme aracı gerekmez.

## Dosyalar

- `index.html` — Sayfa yapısı, SEO metaları ve CDN bağlantıları
- `style.css` — Responsive cam/neon tasarım
- `script.js` — Etkileşimler, frontend hesap demosu ve yönetim paneli
- `assets/` — İleride eklenecek görsel, ikon ve fontlar için klasörler

## Çalıştırma

`index.html` dosyasını çift tıklayarak tarayıcıda açabilirsiniz. En sorunsuz test için VS Code içindeki Live Server gibi basit bir yerel sunucu kullanın.

## GitHub Pages'e yükleme

1. GitHub'da boş bir depo oluşturun.
2. Bu klasörün **içindeki** tüm dosyaları depoya yükleyin. `index.html`, depo ana dizininde olmalıdır.
3. Depoda **Settings → Pages** bölümüne gidin.
4. **Deploy from a branch** seçeneğini seçin; `main` ve `/ (root)` seçili olsun.
5. Kaydedin. GitHub birkaç dakika içinde site adresini gösterecektir.

> `style.css` dosyasını yanlışlıkla `index.html` adıyla kaydetmeyin. `index.html` site iskeletidir; `style.css` ise yalnızca tasarımı uygular.

## Hesap sistemi ve güvenlik

Kayıt/giriş arayüzü çalışır durumdaki bir **frontend demosudur**. Demo verileri sadece bu tarayıcıdaki `localStorage` alanında saklanır.

Gerçek siteye geçmeden önce aşağıdakiler backend'de uygulanmalıdır:

- `POST /api/auth/register`: Sunucuda parola hashleme, e-posta benzersizliği ve cihaz başına en fazla 2 kayıt denetimi
- `POST /api/auth/login`: Güvenli oturum/JWT, cihaz başına en fazla 2 ayrı hesapla giriş denetimi
- `GET /api/me`: Profil verisi
- Admin işlemleri için sunucu tarafı rol/yetki kontrolü ve denetim logları

Tarayıcıdaki kontroller kolayca değiştirilebileceğinden, güvenlik kuralları yalnızca frontend'e bırakılmamalıdır.

## Harici CDN'ler

- Google Fonts
- AOS (görünür olduğunda çalışan scroll animasyonları)
- Typed.js
- particles.js

Bu CDN'ler yüklenemezse site içeriği yine görünür; yalnızca ilgili animasyonlar çalışmaz.
