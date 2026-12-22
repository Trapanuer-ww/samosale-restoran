const find = selector => document.querySelector(selector)
const video = find('#story')
const play = find('#play')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let autoplay = !motion.matches
let visible = false

function updateButton() {
  play.classList.toggle('paused', video.paused)
  play.setAttribute('aria-label', video.paused ? 'Воспроизвести видео' : 'Приостановить видео')
}

function startVideo() {
  video.play().catch(error => {
    if (error.name === 'NotAllowedError') autoplay = false
    updateButton()
  })
}

function syncVideo() {
  if (!visible || document.hidden || !autoplay) video.pause()
  else startVideo()
}

video.addEventListener('play', updateButton)
video.addEventListener('pause', updateButton)
video.addEventListener('error', () => { play.hidden = true })
play.hidden = Boolean(video.error)
play.onclick = () => {
  autoplay = video.paused
  if (autoplay) startVideo()
  else video.pause()
}
motion.addEventListener('change', () => {
  autoplay = !motion.matches
  syncVideo()
})
document.addEventListener('visibilitychange', syncVideo)
new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= 0.45
  syncVideo()
}, { threshold: 0.45 }).observe(video)

const formats = [
  ['pasta', find('#title').textContent, find('#description').textContent],
  ['table', 'Завтрак, который входит в привычку', 'Гость впервые заглянул на кофе. Предложите ему бонусы на завтрак в будни. Если он станет заходить по утрам, а потом сделает перерыв, бот напомнит о вашем кафе.'],
  ['hall', 'Знакомое место в новом районе', 'Открываете новый ресторан? Пригласите постоянных гостей сети на дегустацию. Так они узнают, где ещё можно заказать любимое блюдо.']
]
const tabs = document.querySelectorAll('.tabs button')
tabs.forEach((tab, i) => tab.onclick = () => {
  tabs.forEach(button => button.setAttribute('aria-pressed', button === tab))
  const [image, title, description] = formats[i]
  find('#formatPhoto').src = 'assets/' + image + '.jpg'
  find('#title').textContent = title
  find('#description').textContent = description
})
const toggle = find('#toggle')
const menu = find('#menu')
const mobile = matchMedia('(max-width:979px)')
const dropdowns = document.querySelectorAll('.dropdown')
const categories = document.querySelectorAll('#catalog details')
function expand(active) {
  dropdowns.forEach(item => {
    item.querySelector('button').setAttribute('aria-expanded', item === active)
    item.querySelector('.panel').hidden = item !== active
  })
}
function closeMenu() {
  expand(null)
  menu.classList.remove('open')
  toggle.setAttribute('aria-expanded', 'false')
}
toggle.onclick = () => {
  if (menu.classList.contains('open')) closeMenu()
  else {
    menu.classList.add('open')
    toggle.setAttribute('aria-expanded', 'true')
  }
}
dropdowns.forEach(item => {
  const button = item.querySelector('button')
  button.onclick = event => {
    const open = button.getAttribute('aria-expanded') === 'true'
    const hovering = !mobile.matches && matchMedia('(hover:hover)').matches && event.detail
    expand(open && !hovering ? null : item)
  }
  item.onpointerenter = e => {
    if (!mobile.matches && e.pointerType === 'mouse') expand(item)
  }
  item.onpointerleave = e => {
    if (!mobile.matches && e.pointerType === 'mouse') expand(null)
  }
})
categories.forEach(category => {
  const summary = category.querySelector('summary')
  function activate() {
    categories.forEach(group => { group.open = group === category })
  }
  summary.onpointerenter = e => {
    if (!mobile.matches && e.pointerType === 'mouse') activate()
  }
  summary.onclick = e => {
    if (!mobile.matches || !category.open) {
      e.preventDefault()
      activate()
    }
  }
})
mobile.addEventListener('change', () => {
  closeMenu()
  categories[0].open = true
})
document.addEventListener('click', e => {
  if (!e.target.closest('header') || e.target.closest('header a')) closeMenu()
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) closeMenu()
  else if (!e.target.closest('.dropdown')) expand(null)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  const open = menu.querySelector('button[aria-expanded=true]')
  if (open) {
    expand(null)
    open.focus()
  } else if (menu.classList.contains('open')) {
    closeMenu()
    toggle.focus()
  }
})
document.querySelectorAll('.trial').forEach(button => button.onclick = () => find('#trial').showModal())

// Integration explorer (block 13)
const tiles = Array.from(document.querySelectorAll('.orbit-tiles button'))
const filters = document.querySelectorAll('.filters button')
const integrationCount = find('.integration-count')
const connect = find('#connect')
const orbit = find('.orbit')
const orbitToggle = find('.orbit-toggle')
orbitToggle.onclick = () => {
  const stopped = orbit.classList.toggle('stopped')
  orbitToggle.setAttribute('aria-label', stopped ? 'Продолжить вращение' : 'Приостановить вращение')
}
const hints = {
  pos: 'Сообщите менеджеру версию кассовой программы и количество точек. Он уточнит, как подключить начисление и списание бонусов.',
  crm: 'Уточните у менеджера, какие данные о гостях можно перенести и как настроить обмен с вашей версией системы.',
  web: 'Расскажите менеджеру, как гости оформляют заказ на сайте. Он подскажет, на каком этапе можно подключить программу лояльности.'
}
function layoutIntegrations(filter) {
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === filter))
  const visibleTiles = tiles.filter(tile => {
    tile.hidden = filter !== 'all' && tile.dataset.group !== filter
    return !tile.hidden
  })
  const n = visibleTiles.length
  integrationCount.querySelector('b').textContent = n
  integrationCount.querySelector('span').textContent = (n === 3 ? 'системы' : 'систем') + ' для подключения'
  // Keep the logos upright, and separate the rings as the selection changes.
  orbit.classList.toggle('show-all', filter === 'all')
  const inner = n > 10 ? 5 : 0
  visibleTiles.forEach((tile, index) => {
    const inside = index < inner
    const radius = inside ? 22.5 : n <= 4 ? 32 : 42
    const angle = (inside ? (index + 0.5) / inner : (index - inner) / (n - inner)) * Math.PI * 2
    tile.style.setProperty('--angle', angle + 'rad')
    tile.style.setProperty('--distance', -radius + 'cqi')
    tile.classList.toggle('inner', inside)
    tile.style.left = (50 + Math.sin(angle) * radius) + '%'
    tile.style.top = (50 - Math.cos(angle) * radius) + '%'
  })
}
filters.forEach(button => button.onclick = () => layoutIntegrations(button.dataset.filter))
layoutIntegrations('all')
tiles.forEach(tile => tile.onclick = () => {
  const logo = tile.querySelector('img')
  find('#system-logo').src = logo.src
  find('#system-name').textContent = logo.alt
  find('#system-info').textContent = hints[tile.dataset.group]
  const link = find('#system-page')
  link.href = tile.dataset.page || 'https://samosale.ru/restoran#rec661834488'
  link.textContent = tile.dataset.page ? 'Подробнее об интеграции' : 'Все интеграции Samosale'
  connect.showModal()
})

// Live message preview (block 11). Inputs stay in this tab.
const venue = find('#venue')
venue.addEventListener('input', () => {
  const name = venue.value.trim() || venue.placeholder
  find('#sender-name').textContent = name
  find('#avatar').textContent = Array.from(name)[0].toLocaleUpperCase('ru')
})
const offers = [
  [find('#reward').textContent, find('#reward-caption').textContent, find('#greeting').textContent],
  ['Десерт в подарок', 'в день рождения', 'Анна, с днём рождения! Приходите отметить праздник с друзьями. Выбирайте любой десерт из меню, он за наш счёт.'],
  ['500 бонусов', 'до воскресенья', 'Анна, давно не виделись! Начислили вам 500 бонусов. До воскресенья ими можно оплатить часть счёта. Увидимся за ужином?']
]
const occasions = document.querySelectorAll('.occasions button')
occasions.forEach((button, index) => button.onclick = () => {
  occasions.forEach(option => option.setAttribute('aria-pressed', option === button))
  const [reward, caption, greeting] = offers[index]
  find('#reward').textContent = reward
  find('#reward-caption').textContent = caption
  find('#greeting').textContent = greeting
})
