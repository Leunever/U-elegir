const treueSpeicher = {
  holen(name, ersatz) {
    try {
      const wert = localStorage.getItem('uelegir.' + name)
      return wert === null ? ersatz : JSON.parse(wert)
    } catch {
      return ersatz
    }
  },
  merken(name, wert) {
    try {
      localStorage.setItem('uelegir.' + name, JSON.stringify(wert))
    } catch {}
  }
}
