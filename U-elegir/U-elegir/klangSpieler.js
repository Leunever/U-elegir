const klangSpieler = {
  geraet: null,
  bereit: null,
  nummer: 0,
  laden() {
    this.bereit ||= new Promise((fertig, fehler) => {
      window.onYouTubeIframeAPIReady = fertig
      const skript = document.createElement('script')
      skript.src = 'https://www.youtube.com/iframe_api'
      skript.onerror = () => {
        this.bereit = null
        skript.remove()
        fehler(new Error(sprachSchatz.t('playerFehler')))
      }
      document.head.append(skript)
    })
    return this.bereit
  },
  async spielen(id) {
    this.stoppen()
    const nummer = this.nummer
    await this.laden()
    if (nummer !== this.nummer) return
    this.geraet = new YT.Player('ytPlatz', {
      videoId: id,
      playerVars: { rel: 0, playsinline: 1, autoplay: 1 },
      events: {
        onStateChange: ereignis => {
          taktTimer.laeuft(ereignis.data === YT.PlayerState.PLAYING)
          if (ereignis.data !== YT.PlayerState.ENDED) return
          this.stoppen()
          const knopf = document.getElementById('nochmal')
          knopf.hidden = false
          knopf.onclick = () => this.spielen(id)
        }
      }
    })
  },
  stoppen() {
    this.nummer++
    taktTimer.laeuft(false)
    document.getElementById('nochmal').hidden = true
    if (!this.geraet) return
    this.geraet.destroy()
    this.geraet = null
  }
}
