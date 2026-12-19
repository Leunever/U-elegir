const farbGarten = {
  namen: ['grund', 'chip', 'schrift'],
  formen: { rund: '999px', weich: '12px', schlicht: '4px' },
  themen: {
    ruhig: {
      tag: { grund: '#f6f1e7', chip: '#e9e1d0', schrift: '#2b2a26' },
      nacht: { grund: '#1b1d1c', chip: '#2a2d2b', schrift: '#e6e3da' },
      bild: '8px'
    }
  },
  modus() {
    return document.documentElement.dataset.licht
  },
  eigene() {
    return treueSpeicher.holen('farben', {})[this.modus()] || {}
  },
  anwenden() {
    const stil = document.documentElement.style
    const thema = this.themen[erikaConfig.wert('thema')]
    const farben = { ...(thema?.[this.modus()] || {}), ...this.eigene() }
    this.namen.forEach(name => farben[name] ? stil.setProperty('--' + name, farben[name]) : stil.removeProperty('--' + name))
    stil.setProperty('--bild', thema?.bild || '12px')
    stil.setProperty('--knopf', this.formen[erikaConfig.wert('knopfForm')])
    stil.setProperty('--schleier', erikaConfig.wert('schleier') + '%')
    document.querySelector('meta[name=theme-color]').content = farben.grund || (this.modus() === 'nacht' ? '#0f0f0f' : '#ffffff')
    document.querySelector('nav').classList.toggle('symbole', erikaConfig.wert('navSymbole'))
  },
  aktuell(name) {
    const wert = getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim()
    return /^#[0-9a-f]{3}$/i.test(wert) ? '#' + [...wert.slice(1)].map(zeichen => zeichen + zeichen).join('') : wert
  },
  farbeSetzen(name, wert) {
    const alle = treueSpeicher.holen('farben', {})
    alle[this.modus()] = { ...alle[this.modus()], [name]: wert }
    treueSpeicher.merken('farben', alle)
    this.anwenden()
  },
  zurueck() {
    const alle = treueSpeicher.holen('farben', {})
    delete alle[this.modus()]
    treueSpeicher.merken('farben', alle)
    this.anwenden()
  },
  alleZurueck() {
    treueSpeicher.merken('farben', {})
  },
  async hintergrund() {
    let daten = null
    try {
      daten = await bildTruhe.holen('hintergrund')
    } catch {}
    document.body.classList.toggle('mitBild', Boolean(daten))
    document.body.style.setProperty('--hintergrund', daten ? `url("${daten}")` : 'none')
  },
  lesen(datei) {
    return new Promise((fertig, fehler) => {
      const leser = new FileReader()
      leser.onload = () => fertig(leser.result)
      leser.onerror = () => fehler(leser.error)
      leser.readAsDataURL(datei)
    })
  },
  async bildWaehlen(datei) {
    if (datei.type === 'image/gif') {
      if (datei.size > 6 * 1024 * 1024) throw new Error()
      await bildTruhe.merken('hintergrund', await this.lesen(datei))
      return this.hintergrund()
    }
    const bitmap = await createImageBitmap(datei)
    const mass = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height))
    const flaeche = document.createElement('canvas')
    flaeche.width = Math.round(bitmap.width * mass)
    flaeche.height = Math.round(bitmap.height * mass)
    flaeche.getContext('2d').drawImage(bitmap, 0, 0, flaeche.width, flaeche.height)
    await bildTruhe.merken('hintergrund', flaeche.toDataURL('image/jpeg', 0.8))
    await this.hintergrund()
  },
  async bildLoeschen() {
    try {
      await bildTruhe.loeschen('hintergrund')
    } catch {}
    await this.hintergrund()
  }
}
