const honigFilter = {
  istGesperrt(kanalId) {
    return herzListe.hat('gesperrt', kanalId)
  },
  istMusik(video) {
    return video.kategorie === '10' || /official (music )?video|lyrics|music video|remix|أغنية|اغنية|كليب|موسيقى/i.test(video.titel)
  },
  sieben(videos) {
    const weiss = herzListe.lesen('weiss').map(kanal => kanal.id)
    return videos.filter(video => {
      if (this.istGesperrt(video.kanalId)) return false
      if (erikaConfig.wert('nurWeiss') && weiss.length && !weiss.includes(video.kanalId)) return false
      if (video.art !== 'video') return true
      if (video.dauer < erikaConfig.wert('minDauer')) return false
      return !(erikaConfig.wert('musikSperre') && this.istMusik(video))
    })
  }
}
