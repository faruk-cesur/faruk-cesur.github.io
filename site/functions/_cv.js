// "CV'yi indir" dosyası. App Core → CV Hazırlayıcı → "🌐 Siteme yayınla" ile gelen son dosyayı verir.
// Depo (CV_SITE) bağlı değilse, boşsa ya da cevap vermezse sitenin içindeki hazır PDF iner: düğme hiçbir zaman boşa çıkmaz.
export const cvVer = (dil, ad) => async ({ request, env, next }) => {
  if (!['GET', 'HEAD'].includes(request.method)) return new Response('Desteklenmeyen istek.', { status: 405 });
  let pdf = null;
  try { pdf = env.CV_SITE ? await env.CV_SITE.get('cv-' + dil, 'arrayBuffer') : null; } catch (e) { console.error('CV deposu okunamadı:', e.message); }
  if (!pdf) return next();
  return new Response(request.method === 'HEAD' ? null : pdf, { headers: {
    'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${ad}"`, 'Content-Length': String(pdf.byteLength),
    'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'", 'Referrer-Policy': 'strict-origin-when-cross-origin',
  } });
};
