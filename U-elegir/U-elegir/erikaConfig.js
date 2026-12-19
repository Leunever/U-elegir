const erikaConfig = {
  adresse: 'https://www.googleapis.com/youtube/v3/',
  anzahl: 25,
  standard: {
    suchArt: 'video',
    nurWeiss: false,
    musikSperre: false,
    minDauer: 0,
    startVorschlaege: true,
    untenVorschlaege: true,
    verlauf: true,
    absicht: false,
    tagesMinuten: 0,
    sprache: 'ar',
    thema: 'klassisch',
    knopfForm: 'rund',
    navSymbole: false,
    schleier: 85
  },
  wert(name) {
    return { ...this.standard, ...treueSpeicher.holen('einstellungen', {}) }[name]
  },
  setzen(name, wert) {
    treueSpeicher.merken('einstellungen', { ...treueSpeicher.holen('einstellungen', {}), [name]: wert })
  },
  get schluessel() {
    return treueSpeicher.holen('schluessel', '')
  },
  set schluessel(wert) {
    treueSpeicher.merken('schluessel', wert)
  }
}
