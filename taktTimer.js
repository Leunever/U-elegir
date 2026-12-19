const taktTimer = {
  uhr: null,
  ende: null,
  heute() {
    return new Date().toLocaleDateString('sv')
  },
  gesehen() {
    const stand = treueSpeicher.holen('gesehen', {})
    return stand.tag === this.heute() ? stand.sekunden : 0
  },
  erschoepft() {
    const minuten = erikaConfig.wert('tagesMinuten')
    return minuten > 0 && this.gesehen() >= minuten * 60
  },
  sitzung(minuten) {
    this.ende = minuten ? Date.now() + minuten * 60000 : null
  },
  laeuft(an) {
    clearInterval(this.uhr)
    this.uhr = an ? setInterval(() => this.takt(), 5000) : null
  },
  takt() {
    treueSpeicher.merken('gesehen', { tag: this.heute(), sekunden: this.gesehen() + 5 })
    const sitzungFertig = this.ende && Date.now() >= this.ende
    if (!this.erschoepft() && !sitzungFertig) return
    this.ende = null
    document.getElementById('sitzungWahl').value = '0'
    heimatBasis.wechseln('start')
    bieneSuche.melden(sitzungFertig ? sprachSchatz.t('sitzungEnde') : sprachSchatz.t('tagesLimit'))
  }
}
