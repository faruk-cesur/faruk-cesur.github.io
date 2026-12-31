# faruk-cesur.github.io

Faruk Cesur'un kişisel sitesi: **[farukcesur.appcore.com.tr](https://farukcesur.appcore.com.tr/)**

- `site/` : Sitenin kaynağı. Cloudflare Pages bu klasörü yayınlar (Root directory: `site`). Kurulum adımı yoktur, her push kendiliğinden yayına girer.
- `site/functions/` : "CV'yi indir" dosyasını verir. App Core → CV Hazırlayıcı → "🌐 Siteme yayınla" ile gelen son dosya iner. Hiç yayınlanmadıysa klasördeki hazır PDF iner.
- `index.html` : Eski adresi yeni siteye yönlendirir.

> ⚠️ GitHub'daki **Settings → Pages → Custom domain** kutusu boş kalmalı. Doldurulursa `faruk-cesur.github.io` altındaki diğer projelerin adresi de değişir.
