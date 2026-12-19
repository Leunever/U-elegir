const kleineBlume = {
  zaehler: 0,
  uhr: null,
  tippen() {
    clearTimeout(this.uhr)
    this.uhr = setTimeout(() => this.zaehler = 0, 1500)
    if (++this.zaehler < 7) return
    this.zaehler = 0
    bieneSuche.oeffnen({ id: atob('ZFF3NHc5V2dYY1E='), titel: '🌼', kanal: '' })
  }
}
