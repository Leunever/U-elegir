const pfadFinder = {
  videoId(text) {
    let url
    try {
      url = new URL(/^(www\.|m\.|youtu)/.test(text) ? 'https://' + text : text)
    } catch {
      return null
    }
    const host = url.hostname.replace(/^(www|m|music)\./, '')
    let id = null
    if (host === 'youtu.be') id = url.pathname.slice(1)
    if (host === 'youtube.com') {
      id = url.searchParams.get('v') || (url.pathname.match(/^\/(shorts|embed|live)\/([^/]+)/) || [])[2]
    }
    return /^[\w-]{11}$/.test(id || '') ? id : null
  }
}
