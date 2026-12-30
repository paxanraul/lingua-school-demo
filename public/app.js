import { programs } from './programs.js'
import { lessonUI } from './lesson-ui.js'
import { booking } from './booking.js'
import { chat } from './chat.js'

const $ = (s) => document.querySelector(s)
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>'
let group = 1
function choose(index) {
  group = index
  document
    .querySelectorAll('[data-group]')
    .forEach((el, i) => el.setAttribute('aria-pressed', i === group))
  const p = programs[group]
  $('#program').innerHTML = `
    <div><h3>${p.goal}</h3><p>${p.topics}</p>
    <ul>${p.skills.map((t) => '<li>' + icon('check') + t + '</li>').join('')}</ul></div>
    <div class="sample"><div class="sample-top"><img width="46" height="46" src="/assets/face.svg" alt="">${p.title}</div>
    <p>${p.preview}</p><strong lang="en">${p.line}</strong>
    <div class="quick">${p.options.map((o, i) => `<button data-pick="${i}">${o}</button>`).join('')}</div><div class="hint"></div><button class="btn dark" data-start>Начать мини-урок ${icon('arrow')}</button> <small>3–5 минут</small></div>`
}
document.querySelectorAll('[data-group]').forEach(
  (el, i) =>
    (el.onclick = () => {
      if (group !== i) choose(i)
    }),
)
choose(group)

const dialog = $('dialog'),
  screen = $('#screen')
const menu = $('.menu'),
  nav = $('nav')
function toggle(open) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}
menu.onclick = () => toggle(!nav.classList.contains('open'))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
function show(name, html, mode = 'lesson') {
  screen.querySelector('audio')?.pause()
  dialog.className = mode
  $('#modalName').textContent = name
  screen.innerHTML = html
  if (!dialog.open) dialog.showModal()
  screen.scrollTop = 0
  screen.focus({ preventScroll: true })
}
dialog.addEventListener('close', () => screen.querySelector('audio')?.pause())
function start(i) {
  choose(i)
  lessonUI({ show, icon, screen, group, choose: start })
}
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggle(false)
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if ('close' in d) dialog.close()
  if ('try' in d || 'start' in d) start(group)
  if ('book' in d) booking({ show, screen, group, choose, icon })
  if ('chat' in d) chat({ show, screen, icon })
  if ('pick' in d) {
    const p = programs[group],
      ok = p.correct === Number(d.pick)
    $('.sample strong').textContent = p.line.replace('___', p.options[p.correct])
    $('.hint').textContent = (ok ? 'Верно! ' : 'Ответ — ' + p.options[p.correct] + '. ') + p.note
    b.className = 'no'
    document.querySelectorAll('[data-pick]').forEach((el, i) => {
      if (i === p.correct) el.className = 'yes'
      el.disabled = true
    })
  }
})
