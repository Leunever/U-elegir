const bieneSuche = {
  videos: [],
  herkunft: 'feed',
  melden(text) {
    document.getElementById('meldung').textContent = text
  },
  bauen(tag, klasse, text) {
    const element = document.createElement(tag)
    if (klasse) element.className = klasse
    if (text) element.textContent = text
    return element
  },
  laenge(sekunden) {
    const stunden = Math.floor(sekunden / 3600)
    const minuten = Math.floor(sekunden % 3600 / 60)
    const rest = String(sekunden % 60).padStart(2, '0')
    return stunden ? `${stunden}:${String(minuten).padStart(2, '0')}:${rest}` : `${minuten}:${rest}`
  },
  karten(videos, ziel) {
    const artText = { channel: sprachSchatz.t('channel'), playlist: sprachSchatz.t('playlist') }
    ziel.replaceChildren(...videos.map(video => {
      const zeile = this.bauen('li')
      const knopf = this.bauen('button', 'karte')
      const box = this.bauen('div', 'bildBox')
      const bild = this.bauen('img')
      const info = this.bauen('div', 'info')
      bild.src = video.bild
      bild.alt = ''
      bild.loading = 'lazy'
      box.append(bild)
      if (video.dauer) box.append(this.bauen('span', 'dauer', this.laenge(video.dauer)))
      info.append(this.bauen('strong', '', video.titel), this.bauen('small', '', [video.kanal, artText[video.art]].filter(Boolean).join(' • ')))
      knopf.append(box, info)
      knopf.onclick = () => this.waehlen(video)
      zeile.append(knopf)
      return zeile
    }))
  },
  zeigen() {
    const sichtbar = honigFilter.sieben(this.videos)
    this.melden(this.videos.length && !sichtbar.length ? sprachSchatz.t('alleVerborgen') : '')
    this.karten(sichtbar, document.getElementById('trefferListe'))
  },
  async feed() {
    if (this.herkunft === 'suche' && this.videos.length) return
    if (!erikaConfig.wert('startVorschlaege') || !erikaConfig.schluessel) return
    try {
      this.videos = await schwarmFetch.laden()
      this.herkunft = 'feed'
      this.zeigen()
    } catch (fehler) {
      this.melden(fehler.message)
    }
  },
  async los(eingabe) {
    const text = eingabe.trim()
    if (!text) return
    const id = pfadFinder.videoId(text)
    if (!id && !erikaConfig.schluessel) return this.melden(sprachSchatz.t('schluesselNoetig'))
    this.melden(sprachSchatz.t('warten'))
    try {
      if (id) {
        const [video] = erikaConfig.schluessel
          ? await nektarSammler.einzelheiten([id])
          : [{ art: 'video', id, titel: sprachSchatz.t('clip') + id, kanal: '', dauer: 0 }]
        if (!video) return this.melden(sprachSchatz.t('nichtGefunden'))
        if (honigFilter.istGesperrt(video.kanalId)) return this.melden(sprachSchatz.t('gesperrtMeldung'))
        this.melden('')
        return this.oeffnen(video)
      }
      this.videos = await nektarSammler.suchen(text, erikaConfig.wert('suchArt'))
      this.herkunft = 'suche'
      this.zeigen()
    } catch (fehler) {
      this.melden(fehler.message)
    }
  },
  async liste(playlistId) {
    this.melden(sprachSchatz.t('warten'))
    try {
      this.videos = await nektarSammler.hochgeladen(playlistId)
      this.herkunft = 'suche'
      this.zeigen()
    } catch (fehler) {
      this.melden(fehler.message)
    }
  },
  waehlen(video) {
    if (video.art === 'channel') return this.liste('UU' + video.id.slice(2))
    if (video.art === 'playlist') return this.liste(video.id)
    this.oeffnen(video)
  },
  umschalter(knopfId, name, video, an, aus) {
    const knopf = document.getElementById(knopfId)
    const zeigen = () => knopf.textContent = herzListe.hat(name, video.kanalId) ? aus : an
    knopf.hidden = !video.kanalId
    zeigen()
    knopf.onclick = () => {
      if (herzListe.hat(name, video.kanalId)) herzListe.weg(name, video.kanalId)
      else herzListe.dazu(name, video.kanalId, video.kanal)
      zeigen()
      if (name !== 'gesperrt') return
      heimatBasis.wechseln('start')
      this.zeigen()
    }
  },
  async oeffnen(video) {
    if (taktTimer.erschoepft()) {
      heimatBasis.wechseln('start')
      return this.melden(sprachSchatz.t('tagesLimit'))
    }
    const absicht = erikaConfig.wert('absicht') ? await stilleModus.fragen() : ''
    heimatBasis.wechseln('spieler')
    document.getElementById('videoTitel').textContent = video.titel
    document.getElementById('kanalName').textContent = video.kanal
    document.getElementById('absichtZeile').textContent = absicht ? sprachSchatz.t('absicht') + absicht : ''
    this.umschalter('sperrKnopf', 'gesperrt', video, sprachSchatz.t('btnSperr'), sprachSchatz.t('btnEntsperr'))
    this.umschalter('weissKnopf', 'weiss', video, sprachSchatz.t('btnWeiss'), sprachSchatz.t('btnWeissWeg'))
    this.umschalter('quellKnopf', 'quellKanal', video, sprachSchatz.t('btnQuelle'), sprachSchatz.t('btnQuelleWeg'))
    const notiz = document.getElementById('notizFeld')
    notiz.value = bluetenBuch.notiz(video.id)
    notiz.oninput = () => bluetenBuch.notizSchreiben(video.id, notiz.value.trim())
    bluetenBuch.merken(video)
    const unten = document.getElementById('untenListe')
    unten.replaceChildren()
    if (erikaConfig.wert('untenVorschlaege') && erikaConfig.schluessel) {
      schwarmFetch.laden()
        .then(liste => this.karten(honigFilter.sieben(liste).filter(eintrag => eintrag.id !== video.id).slice(0, 6), unten))
        .catch(() => {})
    }
    klangSpieler.spielen(video.id).catch(fehler => {
      heimatBasis.wechseln('start')
      this.melden(fehler.message)
    })
  }
}
