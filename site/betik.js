/* =====================================================================
 * farukcesur.appcore.com.tr — davranış
 *   1) Önce / Sonra perdesi   2) App Core vitrini   3) Dil (Türkçe HTML'de, İngilizcesi data-en / data-en-ad'da)
 *   4) Paylaş penceresi: WhatsApp, kartvizit resmi, bağlantı
 * ===================================================================== */
{
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], az = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Perde: açılışta kendiliğinden yerine gelir; dokununca denetim ziyaretçidedir
  const kaydir = $('#kaydir'), perde = (v) => { $('#karsi').style.setProperty('--x', v + '%'); kaydir.value = v; };
  const son = innerWidth < 900 ? 28 : 46; let oto = 0;
  kaydir.addEventListener('input', () => { cancelAnimationFrame(oto); perde(kaydir.value); });
  if (az) perde(son);
  else { perde(100); const bas = performance.now() + 800, adim = (z) => { const p = Math.min(1, Math.max(0, (z - bas) / 1500)); perde(100 - (100 - son) * (1 - (1 - p) ** 3)); if (p < 1) oto = requestAnimationFrame(adim); }; oto = requestAnimationFrame(adim); }

  // 2) Vitrin
  $('#vitrin').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) for (const x of $$('#vitrin button')) x.setAttribute('aria-pressed', x === b); });

  // 3) Dil: adres sonundaki ?dil=en ya da önceki seçim geçerlidir
  const yazi = $$('[data-en]').map((x) => [x, x.textContent, x.dataset.en]), ad = $$('[data-en-ad]').map((x) => { const n = x.tagName === 'IMG' ? 'alt' : 'aria-label'; return [x, n, x.getAttribute(n), x.dataset.enAd]; });
  let dil = 'tr';
  const SITE = 'https://farukcesur.appcore.com.tr', adres = () => SITE + (dil === 'en' ? '/?dil=en' : ''), kartAdi = () => (dil === 'en' ? 'kartvizit-en.jpg' : 'kartvizit.jpg');
  function paylasYap() { // penceredeki bağlantı ve kart, sayfanın diliyle aynı olur
    $('#paylasWa').href = 'https://wa.me/?text=' + encodeURIComponent(`${dil === 'en' ? 'Faruk Cesur, Process and Automation Specialist' : 'Faruk Cesur, Süreç ve Otomasyon Uzmanı'}\n${adres()}`);
    $('#kartvizit').src = kartAdi(); $('#paylasDurum').textContent = '';
  }
  function dilYap(d) {
    dil = d; const en = d === 'en', b = $('#dil'); document.documentElement.lang = d;
    for (const [x, tr, ing] of yazi) x.textContent = en ? ing : tr;
    for (const [x, n, tr, ing] of ad) x.setAttribute(n, en ? ing : tr);
    for (const a of $$('[data-cv]')) a.href = en ? 'Faruk-Cesur-CV-EN.pdf' : 'Faruk-Cesur-CV.pdf'; // her dilin kendi CV dosyası
    b.textContent = en ? 'Türkçe' : 'English'; b.lang = en ? 'tr' : 'en';
    paylasYap();
    try { localStorage.setItem('dil', d); } catch (_) { /* saklanamazsa Türkçe açılır */ }
  }
  paylasYap();
  let ilk = new URLSearchParams(location.search).get('dil'); if (!ilk) try { ilk = localStorage.getItem('dil'); } catch (_) { /* yoksay */ }
  if (ilk === 'en') dilYap('en');
  $('#dil').addEventListener('click', () => dilYap(dil === 'en' ? 'tr' : 'en'));

  // 4) Paylaş
  const kutu = $('#paylas'), durum = (tr, en) => { $('#paylasDurum').textContent = dil === 'en' ? en : tr; };
  let kart = null; // kart resmi pencere açılırken hazırlanır: iPhone, paylaşımın dokunuşun hemen ardından başlamasını ister
  for (const b of $$('[data-paylas]')) b.addEventListener('click', () => {
    kart = null; durum('', ''); kutu.showModal(); const ad = kartAdi();
    fetch(ad).then((r) => (r.ok ? r.blob() : null)).then((r) => { if (r && ad === kartAdi()) kart = new File([r], dil === 'en' ? 'Faruk-Cesur-Card.jpg' : 'Faruk-Cesur-Kartvizit.jpg', { type: 'image/jpeg' }); }).catch(() => { /* hazırlanamazsa aşağıda doğrudan indirilir */ });
  });
  $('#paylasKapat').addEventListener('click', () => kutu.close());
  kutu.addEventListener('click', (e) => { if (e.target === kutu) kutu.close(); }); // dışarı tıklamak kapatır
  $('#paylasKopya').addEventListener('click', async () => { try { await navigator.clipboard.writeText(adres()); durum('Bağlantı kopyalandı.', 'Link copied.'); } catch (_) { durum(`Kopyalanamadı. Adres: ${adres()}`, `Could not copy. The address is ${adres()}`); } });
  $('#paylasKart').addEventListener('click', async () => {
    // Telefonda paylaşma menüsü açılır (WhatsApp da oradadır); bilgisayarda resim iner
    if (kart && matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [kart] })) {
      try { await navigator.share({ files: [kart] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = kartAdi(); a.download = dil === 'en' ? 'Faruk-Cesur-Card.jpg' : 'Faruk-Cesur-Kartvizit.jpg'; a.click(); durum('Kartvizit indirildi.', 'Card downloaded.');
  });
}
