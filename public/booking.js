import { programs } from './programs.js'

const times = ['10:00', '13:00', '16:00', '18:00', '19:30']
const formatDate = (date, options) =>
  date.toLocaleDateString('ru-RU', { ...options, timeZone: 'Europe/Moscow' })
const weekday = (date) => formatDate(date, { weekday: 'short' })
const long = (date) => formatDate(date, { day: 'numeric', month: 'long', year: 'numeric' })
const groupFor = (g) => (g <= 4 ? 0 : g <= 7 ? 1 : 2)
let grade,
  dateIndex = 0,
  time = ''
export function booking({ show, screen, group, choose, icon }) {
  const days = Array.from({ length: 7 }, (_, i) => new Date(Date.now() + (i + 1) * 86400000))
  if (groupFor(grade) !== group || !grade) grade = [2, 6, 9][group]
  function draw(html) {
    show('Вводный урок', html, 'booking')
  }
  const find = (s) => screen.querySelector(s)
  function pick() {
    draw(`<h2>Выберите время</h2>
    <p>25 минут онлайн · Бесплатно</p>
    <label>Класс ребёнка<select>${Array.from({ length: 11 }, (_, i) => `<option value="${i + 1}" ${grade === i + 1 ? 'selected' : ''}>${i + 1} класс</option>`).join('')}</select></label>
    <div class="field">Дата <span id="date">${long(days[dateIndex])}</span></div>
    <div class="dates">${days.map((d, i) => `<button aria-label="${long(d)}" aria-pressed="${dateIndex === i}"><span>${weekday(d)}</span>${formatDate(d, { day: 'numeric' })}</button>`).join('')}</div>
    <div class="field">Время по Москве</div>
    <div class="times">${times.map((t) => `<button aria-pressed="${time === t}">${t}</button>`).join('')}</div>
    <small>Демо-запись без телефона и почты. Реальное время преподавателя не бронируется.</small>
    <button class="btn primary wide" data-review ${time ? '' : 'disabled'}>Проверить детали ${icon('arrow')}</button>`)
    find('select').onchange = (e) => {
      grade = Number(e.target.value)
    }
    function setup(selector, update) {
      const choices = screen.querySelectorAll(selector + ' button')
      choices.forEach(
        (b, i) =>
          (b.onclick = () => {
            choices.forEach((el) => el.setAttribute('aria-pressed', el === b))
            update(i)
          }),
      )
    }
    setup('.dates', (i) => {
      dateIndex = i
      find('#date').textContent = long(days[i])
    })
    setup('.times', (i) => {
      time = times[i]
      find('[data-review]').disabled = false
    })
    find('[data-review]').onclick = () => review(false)
  }
  function review(done) {
    const selected = groupFor(grade)
    draw(`<h2>${done ? 'Демо-заявка подтверждена!' : 'Проверьте детали'}</h2>
    <p>${done ? 'Вы прошли все шаги записи. Звонков и писем не будет, встреча в календаре не создана.' : 'Преподаватель познакомится с ребёнком, оценит уровень в коротком диалоге и предложит план занятий.'}</p>
    <div class="phrases">
    <div><b>${grade} класс</b><span>${programs[selected].goal}</span></div>
    <div><b>Дата</b><span>${long(days[dateIndex])}</span></div>
    <div><b>Начало</b><span>${time} МСК</span></div>
    <div><b>Формат</b><span>Онлайн, один на один · 25 минут</span></div>
    <div><b>Стоимость</b><span>Бесплатно</span></div></div>
    ${done ? '<button class="btn dark wide" data-try>Пройти мини-урок</button><button class="plain wide" data-close>Закрыть запись</button>' : '<button class="btn primary wide" data-confirm>Подтвердить демо-заявку</button><button class="plain wide" data-change>Изменить выбор</button>'}`)
    if (!done) {
      find('[data-change]').onclick = pick
      find('[data-confirm]').onclick = () => {
        choose(selected)
        review(true)
      }
    }
  }
  pick()
}
