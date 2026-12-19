const koffer = {
  listen: ['gesperrt', 'weiss', 'quellKanal', 'quellWort'],
  objekte: ['einstellungen', 'farben', 'notizen'],
  gueltig(name, wert) {
    if (this.listen.includes(name)) return Array.isArray(wert) && wert.every(eintrag => typeof eintrag?.id === 'string' && typeof eintrag?.name === 'string')
    if (this.objekte.includes(name)) return wert !== null && typeof wert === 'object' && !Array.isArray(wert)
    return name === 'licht' && (wert === 'tag' || wert === 'nacht')
  },
  async speichern() {
    const inhalt = {}
    ;[...this.listen, ...this.objekte, 'licht'].forEach(name => {
      const wert = treueSpeicher.holen(name, undefined)
      if (wert !== undefined) inhalt[name] = wert
    })
    let bild = null
    try {
      bild = await bildTruhe.holen('hintergrund')
    } catch {}
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'U-elegir', inhalt, bild }, null, 2)], { type: 'application/json' }))
    link.download = 'u-elegir-' + taktTimer.heute() + '.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  },
  async laden(datei) {
    const daten = JSON.parse(await datei.text())
    if (daten?.app !== 'U-elegir' || typeof daten.inhalt !== 'object' || daten.inhalt === null) throw new Error()
    Object.entries(daten.inhalt).forEach(([name, wert]) => {
      if (this.gueltig(name, wert)) treueSpeicher.merken(name, wert)
    })
    if (typeof daten.bild === 'string' && daten.bild.startsWith('data:image/')) await bildTruhe.merken('hintergrund', daten.bild)
  }
}
