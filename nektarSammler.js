const nektarSammler = {
  async holen(weg, werte) {
    const anfrage = new URLSearchParams({ ...werte, key: erikaConfig.schluessel })
    const antwort = await fetch(erikaConfig.adresse + weg + '?' + anfrage)
    const daten = await antwort.json()
    if (!antwort.ok) {
      const grund = daten.error?.errors?.[0]?.reason || ''
      throw new Error(/quota|rateLimit/i.test(grund)
        ? sprachSchatz.t('quota')
        : sprachSchatz.t('apiFehler'))
    }
    return daten.items
  },
  klartext(text) {
    return new DOMParser().parseFromString(text, 'text/html').documentElement.textContent
  },
  bildVon(info) {
    return info.thumbnails?.medium?.url || info.thumbnails?.default?.url || ''
  },
  dauer(text) {
    const teile = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(text || '') || []
    return (+teile[1] || 0) * 3600 + (+teile[2] || 0) * 60 + (+teile[3] || 0)
  },
  async einzelheiten(ids) {
    const eintraege = await this.holen('videos', { part: 'snippet,contentDetails', id: ids.slice(0, 50).join(',') })
    const bekannt = Object.fromEntries(eintraege.map(eintrag => [eintrag.id, {
      art: 'video',
      id: eintrag.id,
      titel: this.klartext(eintrag.snippet.title),
      kanalId: eintrag.snippet.channelId,
      kanal: this.klartext(eintrag.snippet.channelTitle),
      bild: this.bildVon(eintrag.snippet),
      zeit: eintrag.snippet.publishedAt,
      dauer: this.dauer(eintrag.contentDetails.duration),
      kategorie: eintrag.snippet.categoryId
    }]))
    return ids.map(id => bekannt[id]).filter(Boolean)
  },
  async suchenIds(wort, anzahl) {
    const treffer = await this.holen('search', {
      part: 'snippet',
      type: 'video',
      videoEmbeddable: 'true',
      maxResults: anzahl,
      q: wort
    })
    return treffer.map(eintrag => eintrag.id.videoId)
  },
  async suchen(wort, art) {
    if (art === 'video') return this.einzelheiten(await this.suchenIds(wort, erikaConfig.anzahl))
    const treffer = await this.holen('search', { part: 'snippet', type: art, maxResults: erikaConfig.anzahl, q: wort })
    return treffer.map(eintrag => ({
      art,
      id: eintrag.id[art + 'Id'],
      kanalId: art === 'channel' ? eintrag.id.channelId : eintrag.snippet.channelId,
      titel: this.klartext(eintrag.snippet.title),
      kanal: this.klartext(eintrag.snippet.channelTitle || ''),
      bild: this.bildVon(eintrag.snippet)
    }))
  },
  async hochgeladenIds(liste, anzahl) {
    const eintraege = await this.holen('playlistItems', { part: 'contentDetails', playlistId: liste, maxResults: anzahl })
    return eintraege.map(eintrag => eintrag.contentDetails.videoId)
  },
  async hochgeladen(liste) {
    return this.einzelheiten(await this.hochgeladenIds(liste, erikaConfig.anzahl))
  }
}
