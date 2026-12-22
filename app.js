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
function menu(open) {
  find('nav').classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', open)
  toggle.textContent = open ? '×' : '☰'
}
toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true')
find('nav').onclick = () => menu(false)
document.addEventListener('keydown', event => { if (event.key === 'Escape') menu(false) })
document.querySelectorAll('.trial').forEach(button => button.onclick = () => find('dialog').showModal())
