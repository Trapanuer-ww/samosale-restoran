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
  ['table', 'Больше гостей в тихие часы', 'Пригласите завсегдатаев на поздний завтрак или предложите бонусы за визит с другом в будний день. Отправьте предложение в привычный мессенджер.'],
  ['hall', 'Знакомьте гостей с новыми точками', 'При открытии ресторана пригласите постоянных гостей сети на дегустацию. До запуска обсудите с менеджером, как учитывать бонусы в разных заведениях и подключить кассы.']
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
document.querySelectorAll('.trial').forEach(button => button.onclick = () => find('dialog').showModal())
