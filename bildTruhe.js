const bildTruhe = {
  oeffnen() {
    return new Promise((fertig, fehler) => {
      const anfrage = indexedDB.open('uelegir', 1)
      anfrage.onupgradeneeded = () => anfrage.result.createObjectStore('bilder')
      anfrage.onsuccess = () => fertig(anfrage.result)
      anfrage.onerror = () => fehler(anfrage.error)
    })
  },
  async tun(art, schluessel, wert) {
    const datenbank = await this.oeffnen()
    return new Promise((fertig, fehler) => {
      const lager = datenbank.transaction('bilder', art === 'get' ? 'readonly' : 'readwrite').objectStore('bilder')
      const anfrage = art === 'get' ? lager.get(schluessel) : art === 'put' ? lager.put(wert, schluessel) : lager.delete(schluessel)
      anfrage.onsuccess = () => fertig(anfrage.result)
      anfrage.onerror = () => fehler(anfrage.error)
    })
  },
  holen(schluessel) {
    return this.tun('get', schluessel)
  },
  merken(schluessel, wert) {
    return this.tun('put', schluessel, wert)
  },
  loeschen(schluessel) {
    return this.tun('delete', schluessel)
  }
}
