const bluetenBuch = {
  verlauf() {
    return treueSpeicher.holen('verlauf', [])
  },
  merken(video) {
    if (!erikaConfig.wert('verlauf')) return
    const rest = this.verlauf().filter(eintrag => eintrag.id !== video.id)
    treueSpeicher.merken('verlauf', [video, ...rest].slice(0, 100))
  },
  leeren() {
    treueSpeicher.merken('verlauf', [])
  },
  notiz(id) {
    return treueSpeicher.holen('notizen', {})[id] || ''
  },
  notizSchreiben(id, text) {
    const alle = treueSpeicher.holen('notizen', {})
    if (text) alle[id] = text
    else delete alle[id]
    treueSpeicher.merken('notizen', alle)
  }
}
