const herzListe = {
  lesen(name) {
    return treueSpeicher.holen(name, [])
  },
  hat(name, id) {
    return this.lesen(name).some(eintrag => eintrag.id === id)
  },
  dazu(name, id, text) {
    if (id && !this.hat(name, id)) treueSpeicher.merken(name, [...this.lesen(name), { id, name: text || id }])
  },
  weg(name, id) {
    treueSpeicher.merken(name, this.lesen(name).filter(eintrag => eintrag.id !== id))
  }
}
