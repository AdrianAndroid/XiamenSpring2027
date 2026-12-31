(() => {
  const get = id => document.getElementById(id)
  const maps = [get('map1'), get('map2')]
  const filter = get('filter-day')
  const viewport = get('viewport')
  const alternatives = get('alternatives')
  const back = get('back-day')
  let active = maps[0]
  let zoom = 1
  let selected = null

  function center(x, y) {
    viewport.scrollLeft = x * active.clientWidth - viewport.clientWidth / 2
    viewport.scrollTop = y * active.clientHeight - viewport.clientHeight / 2
  }

  function zoomTo(value) {
    const x = (viewport.scrollLeft + viewport.clientWidth / 2) / active.clientWidth
    const y = (viewport.scrollTop + viewport.clientHeight / 2) / active.clientHeight
    zoom = Math.max(1, Math.min(3, value))
    active.style.width = zoom * 100 + '%'
    get('zoom-in').disabled = zoom === 3
    get('zoom-out').disabled = zoom === 1
    center(x, y)
  }

  function selectPlace(pin) {
    selected?.classList.remove('selected')
    selected = pin
    pin.classList.add('selected')
    get('place').textContent = pin.getAttribute('aria-label')
    for (const button of get('locations').children) {
      button.setAttribute('aria-pressed', button.textContent === pin.lastElementChild.textContent)
    }
    const point = pin.transform.baseVal.getItem(0).matrix
    const box = active.viewBox.baseVal
    center(point.e / box.width, point.f / box.height)
  }

  function showMap(near) {
    if (!near) alternatives.checked = false
    const day = filter.value
    active = maps[Number(near)]
    for (const map of maps) map.toggleAttribute('hidden', map !== active)
    get('wide').setAttribute('aria-pressed', !near)
    get('near').setAttribute('aria-pressed', near)
    get('hotels').hidden = !alternatives.checked || !near
    get('locations').replaceChildren()
    selected?.classList.remove('selected')
    selected = null
    let count = 0
    for (const pin of active.querySelectorAll('.pin')) {
      const alt = pin.classList.contains('alt')
      const off = alt && !alternatives.checked
      const dim = day !== '0' && pin.dataset.day !== '0' && pin.dataset.day !== day && pin.dataset.alsoDay !== day
      pin.classList.toggle('off', off)
      pin.classList.toggle('dim', dim)
      pin.setAttribute('tabindex', dim || off ? '-1' : '0')
      pin.setAttribute('aria-hidden', String(dim || off))
      if (off || dim) continue
      if (pin.dataset.day !== '0') count++
      const button = document.createElement('button')
      button.textContent = pin.lastElementChild.textContent
      button.onclick = () => selectPlace(pin)
      get('locations').append(button)
    }
    get('place').textContent = !count ? '当天景点在这张图外，请切换到全岛与集美。' :
      (near ? '点选地名，查看距首选汉庭的直线距离。' : '点选地名看直线距离。切到酒店周边可看老城和鼓浪屿细节。')
    zoomTo(1)
    center(.5, .5)
  }

  function itinerary(day, nearby = ['1','2','3','7','8'].includes(day)) {
    filter.value = day
    back.href = '#day-' + day
    back.textContent = day === '0' ? '返回出发日 ↑' : '返回第 ' + day + ' 天 ↑'
    showMap(nearby)
  }

  document.querySelectorAll('.map-link[data-for]').forEach(link => {
    link.onclick = () => itinerary(link.dataset.for, !['4','5','6'].includes(link.dataset.for))
  })
  document.querySelector('nav a[href="#map"]').onclick = () => itinerary('0')
  filter.onchange = () => itinerary(filter.value)
  alternatives.onchange = () => {
    showMap(alternatives.checked || active === maps[1])
  }
  get('wide').onclick = () => showMap(false)
  get('near').onclick = () => showMap(true)
  get('zoom-in').onclick = () => zoomTo(zoom + .5)
  get('zoom-out').onclick = () => zoomTo(zoom - .5)
  get('fit').onclick = () => { zoomTo(1); center(.5, .5) }
  document.querySelectorAll('.pin').forEach(pin => {
    pin.onclick = () => selectPlace(pin)
    pin.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        selectPlace(pin)
      }
    }
  })
  itinerary('0')
})()
