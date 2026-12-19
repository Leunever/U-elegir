const heimatBasis = {
  optionen: [
    { name: 'sprache', text: 'oSprache', werte: [['ar', 'العربية'], ['es', 'Español']] },
    { name: 'nurWeiss', text: 'oNurWeiss' },
    { name: 'musikSperre', text: 'oMusik' },
    { name: 'minDauer', text: 'oMinDauer', werte: [[0, 'aus'], [60, 'min1'], [180, 'min3'], [600, 'min10']] },
    { name: 'startVorschlaege', text: 'oStart' },
    { name: 'untenVorschlaege', text: 'oUnten' },
    { name: 'verlauf', text: 'oVerlauf' },
    { name: 'absicht', text: 'oAbsicht' },
    { name: 'tagesMinuten', text: 'oTag', werte: [[0, 'aus'], [30, 'min30'], [60, 'std1'], [120, 'std2']] }
  ],
  aussehen: [
    { name: 'thema', text: 'oThema', look: true, werte: [['klassisch', 'themaKlassisch'], ['ruhig', 'themaRuhig']] },
    { name: 'knopfForm', text: 'oForm', look: true, werte: [['rund', 'formRund'], ['weich', 'formWeich'], ['schlicht', 'formSchlicht']] },
    { name: 'navSymbole', text: 'oSymbole', look: true },
    { name: 'schleier', text: 'oSchleier', look: true, werte: [[60, '60%'], [75, '75%'], [85, '85%'], [95, '95%']] }
  ],
  listen: [
    ['gesperrt', 'lGesperrt'],
    ['weiss', 'lWeiss'],
    ['quellKanal', 'lQuellKanal'],
    ['quellWort', 'lQuellWort']
  ],
  wechseln(seite) {
    if (seite !== 'spieler') klangSpieler.stoppen()
    document.querySelectorAll('main section').forEach(teil => teil.hidden = teil.id !== seite)
    document.querySelectorAll('nav button').forEach(knopf => knopf.classList.toggle('aktiv', knopf.dataset.seite === seite))
    if (seite === 'einstellungen') {
      this.listenZeigen()
      this.farbenZeigen()
    }
    if (seite === 'verlauf') this.verlaufZeigen()
    scrollTo(0, 0)
  },
  verlaufZeigen() {
    const eintraege = bluetenBuch.verlauf()
    document.getElementById('verlaufLeer').hidden = eintraege.length > 0
    bieneSuche.karten(eintraege, document.getElementById('verlaufListe'))
  },
  geaendert() {
    if (bieneSuche.herkunft === 'feed') bieneSuche.videos = []
    bieneSuche.zeigen()
    bieneSuche.feed()
  },
  optionenBauen() {
    this.baue('optionen', this.optionen)
    this.baue('aussehen', this.aussehen)
  },
  baue(zielId, optionen) {
    document.getElementById(zielId).replaceChildren(...optionen.map(option => {
      const zeile = bieneSuche.bauen('label', 'zeile')
      let eingabe
      if (option.werte) {
        eingabe = bieneSuche.bauen('select')
        option.werte.forEach(([wert, text]) => {
          const eintrag = bieneSuche.bauen('option', '', sprachSchatz.t(text))
          eintrag.value = wert
          eingabe.append(eintrag)
        })
        eingabe.value = erikaConfig.wert(option.name)
        if (!eingabe.value) eingabe.value = option.werte[0][0]
      } else {
        eingabe = bieneSuche.bauen('input')
        eingabe.type = 'checkbox'
        eingabe.checked = erikaConfig.wert(option.name)
      }
      eingabe.onchange = () => {
        const zahl = typeof erikaConfig.standard[option.name] === 'number'
        erikaConfig.setzen(option.name, option.werte ? (zahl ? Number(eingabe.value) : eingabe.value) : eingabe.checked)
        if (option.name === 'sprache') this.neuLaden()
        else if (option.look) {
          if (option.name === 'thema') farbGarten.alleZurueck()
          farbGarten.anwenden()
          this.farbenZeigen()
        }
        else this.geaendert()
      }
      zeile.append(bieneSuche.bauen('span', '', sprachSchatz.t(option.text)), eingabe)
      return zeile
    }))
  },
  neuLaden() {
    sprachSchatz.anwenden()
    morgenLicht.starten()
    this.optionenBauen()
    this.listenZeigen()
    this.farbenZeigen()
    farbGarten.hintergrund()
    this.geaendert()
  },
  farbenZeigen() {
    document.querySelectorAll('[data-farbe]').forEach(feld => feld.value = farbGarten.aktuell(feld.dataset.farbe))
  },
  listenZeigen() {
    document.getElementById('listen').replaceChildren(...this.listen.flatMap(([name, titel]) => {
      const liste = bieneSuche.bauen('ul')
      liste.append(...herzListe.lesen(name).map(eintrag => {
        const zeile = bieneSuche.bauen('li', 'zeile')
        const knopf = bieneSuche.bauen('button', '', sprachSchatz.t('entfernen'))
        knopf.onclick = () => {
          herzListe.weg(name, eintrag.id)
          this.listenZeigen()
          this.geaendert()
        }
        zeile.append(bieneSuche.bauen('span', '', eintrag.name), knopf)
        return zeile
      }))
      return [bieneSuche.bauen('h2', '', sprachSchatz.t(titel)), liste]
    }))
  },
  quelleDazu(name, feld, gueltig) {
    const text = feld.value.trim()
    const info = document.getElementById('quellInfo')
    info.textContent = ''
    if (!text) return
    if (!gueltig.test(text)) return info.textContent = sprachSchatz.t('idFalsch')
    herzListe.dazu(name, text, text)
    feld.value = ''
    this.listenZeigen()
    this.geaendert()
  },
  starten() {
    sprachSchatz.anwenden()
    morgenLicht.starten()
    farbGarten.hintergrund()
    document.getElementById('lichtKnopf').onclick = () => {
      morgenLicht.wechseln()
      this.farbenZeigen()
    }
    document.getElementById('blume').onclick = () => kleineBlume.tippen()
    document.querySelectorAll('nav button').forEach(knopf => knopf.onclick = () => this.wechseln(knopf.dataset.seite))
    const art = document.getElementById('artWahl')
    art.value = erikaConfig.wert('suchArt')
    art.onchange = () => erikaConfig.setzen('suchArt', art.value)
    document.getElementById('suchForm').onsubmit = ereignis => {
      ereignis.preventDefault()
      bieneSuche.los(document.getElementById('suchFeld').value)
    }
    const schluessel = document.getElementById('schluesselFeld')
    schluessel.value = erikaConfig.schluessel
    document.getElementById('schluesselForm').onsubmit = ereignis => {
      ereignis.preventDefault()
      erikaConfig.schluessel = schluessel.value.trim()
      document.getElementById('schluesselInfo').textContent = sprachSchatz.t('gespeichert')
      this.geaendert()
    }
    document.getElementById('wortForm').onsubmit = ereignis => {
      ereignis.preventDefault()
      this.quelleDazu('quellWort', document.getElementById('wortFeld'), /./)
    }
    document.getElementById('kanalForm').onsubmit = ereignis => {
      ereignis.preventDefault()
      this.quelleDazu('quellKanal', document.getElementById('kanalFeld'), /^UC[\w-]{22}$/)
    }
    document.getElementById('verlaufLeeren').onclick = () => {
      bluetenBuch.leeren()
      this.verlaufZeigen()
    }
    document.getElementById('sitzungWahl').onchange = ereignis => taktTimer.sitzung(Number(ereignis.target.value))
    const info = document.getElementById('aussehenInfo')
    document.querySelectorAll('[data-farbe]').forEach(feld => feld.oninput = () => farbGarten.farbeSetzen(feld.dataset.farbe, feld.value))
    document.getElementById('farbZurueck').onclick = () => {
      farbGarten.zurueck()
      this.farbenZeigen()
    }
    const bildFeld = document.getElementById('bildFeld')
    bildFeld.onchange = async () => {
      info.textContent = ''
      try {
        if (bildFeld.files[0]) await farbGarten.bildWaehlen(bildFeld.files[0])
      } catch {
        info.textContent = sprachSchatz.t('bildFehler')
      }
      bildFeld.value = ''
    }
    document.getElementById('bildWeg').onclick = () => farbGarten.bildLoeschen()
    document.getElementById('exportKnopf').onclick = () => koffer.speichern()
    const importFeld = document.getElementById('importFeld')
    importFeld.onchange = async () => {
      try {
        if (importFeld.files[0]) await koffer.laden(importFeld.files[0])
        info.textContent = sprachSchatz.t('importFertig')
        this.neuLaden()
      } catch {
        info.textContent = sprachSchatz.t('importFehler')
      }
      importFeld.value = ''
    }
    this.optionenBauen()
    this.wechseln('start')
    bieneSuche.feed()
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js')
  }
}

heimatBasis.starten()
