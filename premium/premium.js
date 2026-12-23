const el = id => document.getElementById(id)
const menu = el('menu')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus()
  }
})

const player = el('player')
const video = el('story')
const toggle = el('toggle')
const seek = el('seek')
const expand = el('expand')
const controls = player.querySelector('.controls')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let wantsPlayback = !motion.matches
let visible = false

function displayTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}
function updateTime() {
  if (Number.isFinite(video.duration)) {
    seek.max = video.duration
    el('duration').textContent = displayTime(video.duration)
  }
  seek.value = video.currentTime
  seek.style.setProperty('--progress', (100 * video.currentTime / seek.max) + '%')
  const time = displayTime(video.currentTime)
  el('elapsed').textContent = time
  seek.setAttribute('aria-valuetext', time + ' из ' + el('duration').textContent)
}
function updatePlayState() {
  toggle.classList.toggle('paused', video.paused)
  toggle.setAttribute('aria-label', video.paused ? 'Воспроизвести видео' : 'Приостановить видео')
}
function syncPlayback() {
  if (!wantsPlayback || document.hidden || !visible || document.querySelector('dialog[open]')) {
    video.pause()
    return
  }
  video.play().catch(updatePlayState)
}
function togglePlayback() {
  wantsPlayback = video.paused
  if (wantsPlayback) visible = true
  syncPlayback()
}
function unavailable() {
  controls.hidden = true
  el('video-link').hidden = false
}
video.controls = false
controls.hidden = false
if (video.error) unavailable()
video.addEventListener('error', unavailable)
video.addEventListener('loadedmetadata', updateTime)
video.addEventListener('timeupdate', updateTime)
video.addEventListener('play', updatePlayState)
video.addEventListener('pause', updatePlayState)
seek.oninput = () => { video.currentTime = Number(seek.value); updateTime() }
toggle.onclick = video.onclick = togglePlayback
updateTime()
document.addEventListener('visibilitychange', syncPlayback)
motion.addEventListener('change', () => {
  wantsPlayback = !motion.matches
  syncPlayback()
})
new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= 0.4
  syncPlayback()
}, { threshold: 0.4 }).observe(video)
new MutationObserver(syncPlayback).observe(document.body, {subtree:true,attributeFilter:['open']})

const canExpand = document.fullscreenEnabled && player.requestFullscreen
expand.hidden = !canExpand && !video.webkitEnterFullscreen
expand.onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen()
  if (canExpand) {
    try { await player.requestFullscreen(); return } catch { /* Native player fallback */ }
  }
  if (video.webkitEnterFullscreen) video.webkitEnterFullscreen()
  else window.open(video.currentSrc || video.src, '_blank', 'noopener')
}
document.addEventListener('fullscreenchange', () => {
  expand.setAttribute('aria-label', document.fullscreenElement ? 'Выйти из полноэкранного режима' : 'На весь экран')
})

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = event => {
    const rect = dialog.getBoundingClientRect()
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close()
  }
})

const teams = [
  {
    title: 'Когда стоит подключать всю сеть?',
    explanation: 'Вместе выберем рестораны для теста. До старта договоримся, какой результат оправдает запуск в других точках и когда стоит остановиться.',
    list: ['План пилота с ответственными и сроками', 'Критерии расширения программы', 'Краткая записка для совета директоров'],
    decision: 'Утвердить бюджет пилота, срок проверки и условия расширения.'
  },
  {
    title: 'Кому, когда и что предложить?',
    explanation: 'Разберём привычки ваших гостей. Для тех, кто бывает на завтраках, и тех, кто заходит на семейный ужин, подберём разную частоту и тон приглашений.',
    list: ['Сегменты гостей и поводы для контакта', 'Примеры сообщений в стиле вашей сети', 'Ограничения частоты и контрольная группа'],
    decision: 'Выбрать аудиторию, текст сообщения и частоту приглашений.'
  },
  {
    title: 'Как связать программу с кассами?',
    explanation: 'Вместе с ИТ и интегратором сверим версии систем. До работы с базой гостей обсудим, какие данные нужны, как они передаются и кто получит доступ.',
    list: ['Список касс, версий и лицензий', 'Схема передачи данных и права доступа', 'Проверки списания, возврата и отмены чека'],
    decision: 'Согласовать доступы, обмен данными и тестовые операции на кассе.'
  },
  {
    title: 'Как посчитать отдачу от бонусов?',
    explanation: 'Сравним визиты с контрольной группой и посчитаем маржинальный доход от дополнительных заказов. Учтём стоимость бонусов, сервиса и подключения.',
    list: ['Модель расходов на пилот', 'Лимиты начисления и списания бонусов', 'Правила расчётов между ресторанами'],
    decision: 'Определить стоимость вознаграждения и порядок расчётов между точками.'
  },
  {
    title: 'Что изменится для сотрудников зала?',
    explanation: 'Пройдём путь гостя вместе с управляющим — от приглашения в программу до оплаты. Отдельно разберём, что делать, если гость не видит бонусы.',
    list: ['Памятка для кассира и официанта', 'Сценарий обучения перед сменой', 'Порядок обращения за помощью'],
    decision: 'Назначить ответственных за обучение и разбор вопросов на смене.'
  }
]
const form = el('brief')
const roles = [...document.querySelectorAll('.role-menu button')]
function line(tag, text) {
  const node = document.createElement(tag)
  node.textContent = text
  return node
}
function selectRole(index) {
  const team = teams[index]
  roles.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)))
  el('order').textContent = '0' + (index + 1) + ' / 05'
  el('question').textContent = team.title
  el('response').textContent = team.explanation
  el('deliverables').replaceChildren(...team.list.map(item => line('li', item)))
}
roles.forEach((button, index) => {
  button.onclick = () => {
    selectRole(index)
    if (!form.hidden) el('stakeholder').selectedIndex = index + 1
  }
})
selectRole(0)

const tasks = [
  ['Определим привычную частоту посещений. Гостям, которые стали бывать реже и согласились на сообщения, предложим персональный повод вернуться.',
    'Сравнить повторные визиты и маржинальный доход с контрольной группой за одинаковый срок. Вычесть расходы на поощрения и сервис.'],
  ['Разберём тестовую выгрузку действующей базы. Сверим согласия, дубли и остатки бонусов. До переключения утвердим порядок отката.',
    'Сверить балансы до и после переноса. Разобрать расхождения и подтвердить корректность операций до отключения старой программы.'],
  ['Подготовим приглашение на открытие для гостей с подходящими согласиями и отдельное предложение для посетителей нового ресторана.',
    'Проверить, сколько приглашённых пришли, сколько вернулись и как изменилось число визитов в соседние точки сети.'],
  ['Выберем момент для приглашения гостя в программу. Проверим регистрацию в боте и первую покупку с начислением бонусов на кассе.',
    'Сравнить количество регистраций относительно числа чеков, долю вторых визитов и время обслуживания на кассе.']
]
const posChecks = [
  'Уточнить версию iiko (от 8), лицензию iikoConnector for Samosale и установку плагина с вашим дилером.',
  'Сверить версию r_keeper, модули и доступные способы обмена с вашим интегратором.',
  'Уточнить модель терминала Эвотор, версию ПО и условия подключения.',
  'Составить карту касс по точкам и отдельно проверить каждую конфигурацию.',
  'Получить название и версию ПО, проверить варианты обмена с поставщиком.',
  'Вместе с ИТ собрать список касс, версий и действующих лицензий.',
  'Согласовать с интегратором Tillypad версию системы, доступные операции и пробный обмен данными.'
]
function pilot(n) {
  if (n === 1) return 'Начать в одном ресторане с одной смены и проверить сценарий с управляющим.'
  if (n < 6) return 'Начать в одном ресторане. Подключать остальные после разбора с командой первой точки.'
  if (n < 30) return 'Начать с двух ресторанов с разным потоком гостей. После проверки составить график для остальных точек.'
  return 'Выбрать по представителю каждого формата и региона. Расширять программу по группам ресторанов, назначив ответственных в регионах.'
}

const summary = el('summary')
const result = el('result')
let message = ''
form.onsubmit = event => {
  event.preventDefault()
  const name = el('company').value.trim() || 'Ваша сеть'
  const n = el('count').valueAsNumber
  const role = el('stakeholder').selectedIndex - 1
  const [scenario, metric] = tasks[el('task').selectedIndex]
  const scope = 'Ресторанов — ' + n + ' · Касса — ' + el('pos').value
  const task = el('task').value
  const list = document.createElement('ul')
  teams.forEach((team, i) => {
    if (role === -1 || i === role) list.append(line('li', roles[i].textContent + '. ' + team.decision))
  })
  if (role !== -1) teams[role].list.forEach(item => list.append(line('li', item)))
  summary.replaceChildren(line('h3', name), line('p', scope),
    line('h4', '01. ' + task), line('p', scenario),
    line('h4', '02. Подготовить пилот'), line('p', pilot(n)), line('p', posChecks[el('pos').selectedIndex]),
    line('h4', '03. Согласовать на встрече'), list,
    line('h4', '04. Оценить результат'), line('p', metric),
    line('small', 'Предварительный план. Состав работ и сроки обсудим с менеджером Samosale.'))
  message = ['Здравствуйте! Хочу обсудить запуск Samosale.', el('company').value.trim(), scope,
    'Задача — ' + task.toLowerCase() + '.', 'Согласование — ' + el('stakeholder').value.toLowerCase() + '.',
    'Какие материалы нам подготовить для первой встречи?'].filter(Boolean).join('\n')
  el('feedback').textContent = ''
  form.hidden = true
  result.hidden = false
  summary.focus({preventScroll:true})
  result.scrollIntoView({block:'start'})
}
el('revise').onclick = () => {
  result.hidden = true
  form.hidden = false
  message = ''
  el('company').focus({preventScroll:true})
  form.scrollIntoView({block:'start'})
}
el('save').onclick = () => window.print()
el('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText('Samosale · План пилота\n' + summary.innerText)
    el('feedback').textContent = 'План скопирован. Его можно отправить коллегам.'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(summary)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    el('feedback').textContent = 'Текст выделен. Выберите «Скопировать» в меню браузера.'
  }
}
const fallback = el('advice').textContent
document.querySelectorAll('[data-contact]').forEach(button => button.onclick = () => {
  const content = message || 'Здравствуйте! Хочу обсудить программу лояльности для сети ресторанов. Когда можно провести первую встречу?'
  el('mail').href = 'mailto:fsv@samosale.ru?subject=' + encodeURIComponent('Samosale для ресторанной сети') + '&body=' + encodeURIComponent(content)
  el('advice').textContent = message
    ? 'Мы добавили ваши ответы в черновик письма. Для Telegram скопируйте план и вставьте его в диалог с менеджером.'
    : fallback
  el('contact').showModal()
})

// The same choice carries through from a till or meeting into the pilot brief.
document.querySelectorAll('[data-pos]').forEach(button => {
  button.onclick = () => {
    const index = [...el('pos').options].findIndex(option => option.value === button.dataset.pos)
    el('posTitle').textContent = button.dataset.pos === 'Другая' ? 'Какая касса у вас?' : button.dataset.pos
    el('requirements').textContent = posChecks[index] + ' До запуска проверим начисление бонусов, списание и отмену чека.'
    el('usePos').onclick = () => {
      el('posInfo').close()
      if (form.hidden) el('revise').click()
      el('pos').selectedIndex = index
      location.hash = 'plan'
      el('plan').scrollIntoView()
    }
    el('posInfo').showModal()
  }
})
document.querySelector('.paper a').onclick = () => {
  if (form.hidden) el('revise').click()
  el('stakeholder').selectedIndex = roles.findIndex(b => b.getAttribute('aria-pressed') === 'true') + 1
}
const visitEnding = new Intl.PluralRules('ru')
const visitNames = {one:'дополнительный визит',few:'дополнительных визита',many:'дополнительных визитов'}
function showThreshold() {
  const output = el('visits')
  const cost = el('cost')
  const margin = el('margin')
  if (!cost.validity.valid || !margin.validity.valid) {
    output.textContent = 'Укажите положительные суммы в целых рублях.'
    return
  }
  const visits = Math.ceil(cost.valueAsNumber / margin.valueAsNumber)
  output.textContent = visits.toLocaleString('ru-RU') + ' ' + visitNames[visitEnding.select(visits)] + ' для окупаемости'
}
el('economics').oninput = showThreshold
showThreshold()
