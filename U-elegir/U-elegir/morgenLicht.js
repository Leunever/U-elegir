const morgenLicht = {
  setzen(licht) {
    document.documentElement.dataset.licht = licht
    const beschriftung = sprachSchatz.t(licht === 'nacht' ? 'tagModus' : 'nachtModus')
    document.getElementById('lichtKnopf').setAttribute('aria-label', beschriftung)
    document.getElementById('lichtKnopf').title = beschriftung
    document.querySelector('meta[name=theme-color]').content = licht === 'nacht' ? '#0f0f0f' : '#ffffff'
    treueSpeicher.merken('licht', licht)
    farbGarten.anwenden()
  },
  wechseln() {
    this.setzen(document.documentElement.dataset.licht === 'nacht' ? 'tag' : 'nacht')
  },
  starten() {
    const dunkel = matchMedia('(prefers-color-scheme: dark)').matches
    this.setzen(treueSpeicher.holen('licht', dunkel ? 'nacht' : 'tag'))
  }
}
