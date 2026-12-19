const lager = 'uelegir-5'
const dateien = ['./', 'index.html', 'heideLand.css', 'manifest.json', 'icon-192.png', 'icon-512.png',
  ...['treueSpeicher', 'erikaConfig', 'morgenLicht', 'honigFilter', 'pfadFinder', 'nektarSammler', 'sprachSchatz', 'herzListe', 'bildTruhe', 'farbGarten', 'koffer', 'schwarmFetch', 'bluetenBuch', 'stilleModus', 'taktTimer', 'klangSpieler', 'bieneSuche', 'kleineBlume', 'heimatBasis'].map(name => name + '.js')]

self.addEventListener('install', ereignis => {
  ereignis.waitUntil(caches.open(lager).then(cache => cache.addAll(dateien)))
})

self.addEventListener('fetch', ereignis => {
  const anfrage = ereignis.request
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== location.origin) return
  ereignis.respondWith(
    fetch(anfrage).then(antwort => {
      if (antwort.ok) {
        const kopie = antwort.clone()
        caches.open(lager).then(cache => cache.put(anfrage, kopie))
      }
      return antwort
    }).catch(() => caches.match(anfrage))
  )
})
