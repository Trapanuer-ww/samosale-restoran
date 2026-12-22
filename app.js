const find = selector => document.querySelector(selector)
const slides = [
  [find('#result').textContent, find('#message').textContent],
  ['Бот приглашает снова', 'Анна давно не заходила. Бот предлагает десерт в подарок к ужину.'],
  ['Повторный визит', 'Анна приходит на ужин с другом. У ресторана ещё один новый гость.']
]
const scene = find('.scene')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const play = find('#play')
const bars = document.querySelectorAll('#progress i')
const frames = document.querySelectorAll('.frames i')
let current = 0
let paused = motion.matches
let inView = false

function syncStory() {
  scene.classList.toggle('stopped', paused || !inView || document.hidden)
  play.classList.toggle('paused', paused)
  play.setAttribute('aria-label', paused ? 'Продолжить показ' : 'Приостановить показ')
  find('#caption').setAttribute('aria-live', paused ? 'polite' : 'off')
}
function show(step) {
  current = (current + step + slides.length) % slides.length
  frames.forEach((frame, i) => frame.classList.toggle('visible', current === i))
  bars.forEach((bar, i) => {
    bar.className = i === current ? 'now' : i < current ? 'done' : ''
  })
  find('#step').textContent = '0' + (current + 1) + ' / 03'
  find('#result').textContent = slides[current][0]
  find('#message').textContent = slides[current][1]
}
function manual(step) {
  paused = true
  syncStory()
  show(step)
}
find('#next').onclick = () => manual(1)
find('#prev').onclick = () => manual(-1)
play.onclick = () => {
  paused = !paused
  syncStory()
}
find('#progress').onanimationend = () => show(1)
document.addEventListener('visibilitychange', syncStory)
motion.addEventListener('change', () => {
  paused = motion.matches
  syncStory()
})
new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= 0.5
  syncStory()
}, { threshold: 0.5 }).observe(scene)
syncStory()
show(0)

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
