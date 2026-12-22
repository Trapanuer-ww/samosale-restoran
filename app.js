const find = selector => document.querySelector(selector)
const slides = [
  ['table', find('#message').textContent],
  ['pasta', 'Анна, как вам сегодняшняя паста? Оцените ужин по шкале от 1 до 5.'],
  ['hall', 'Анна, давно не виделись! В пятницу дарим десерт к вашему ужину.']
]
let current = 0
function show(step) {
  current = (current + step + slides.length) % slides.length
  const [image, message] = slides[current]
  find('#photo').src = 'assets/' + image + '.jpg'
  find('#message').textContent = message
  find('#dots').innerHTML = slides.map((_, i) => i === current ? '<i class="active"></i>' : '<i></i>').join('')
}
show(0)
find('#next').onclick = () => show(1)
find('#prev').onclick = () => show(-1)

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
