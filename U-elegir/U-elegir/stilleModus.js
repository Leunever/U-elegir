const stilleModus = {
  fragen() {
    const fenster = document.getElementById('absichtFenster')
    const feld = document.getElementById('absichtFeld')
    feld.value = ''
    return new Promise(fertig => {
      fenster.onclose = () => fertig(fenster.returnValue === 'ok' ? feld.value.trim() : '')
      fenster.showModal()
    })
  }
}
