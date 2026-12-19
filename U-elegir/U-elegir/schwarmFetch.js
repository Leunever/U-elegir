const schwarmFetch = {
  async laden() {
    const kanaele = herzListe.lesen('quellKanal').slice(0, 10)
    const woerter = herzListe.lesen('quellWort').slice(0, 3)
    const stempel = JSON.stringify([kanaele.map(kanal => kanal.id), woerter.map(wort => wort.id)])
    const alt = treueSpeicher.holen('schwarm', null)
    if (alt && alt.stempel === stempel && Date.now() - alt.zeit < 216e5) return alt.videos
    const ergebnisse = await Promise.allSettled([
      ...kanaele.map(kanal => nektarSammler.hochgeladenIds('UU' + kanal.id.slice(2), 4)),
      ...woerter.map(wort => nektarSammler.suchenIds(wort.id, 5))
    ])
    const ids = new Set(ergebnisse.flatMap(ergebnis => ergebnis.status === 'fulfilled' ? ergebnis.value : []))
    if (!ids.size) return []
    const videos = (await nektarSammler.einzelheiten([...ids])).sort((a, b) => b.zeit.localeCompare(a.zeit))
    treueSpeicher.merken('schwarm', { stempel, zeit: Date.now(), videos })
    return videos
  }
}
