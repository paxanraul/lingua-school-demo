import { lessons } from './lessons.js'
import { programs } from './programs.js'

export function lessonUI({ show, icon, choose, group, screen }) {
  const program = programs[group],
    lesson = lessons[group]
  const name = program.title
  const picture = (file, alt = '') =>
    `<img class="scene" src="/assets/${file}" alt="${alt}" width="145" height="93">`
  const phrases = lesson.phrases
    .map(
      ([en, ru], i) =>
        `<div>${group === 0 ? picture('cat.svg#' + ['in', 'on', 'under'][i]) : ''}<b lang="en">${en}</b><span>${ru}</span></div>`,
    )
    .join('')
  const art = group === 0 ? picture('cat.svg#in', 'Пиксель в коробке') : picture(lesson.audio + '.svg')
  const full = lesson.tasks.map((_, i) => i)
  let ids = full,
    wrong = [],
    step = 0
  const nextButton = (label) =>
    `<button class="btn primary wide" data-next>${label} ${icon('arrow')}</button>`
  function intro() {
    show(
      'Мини-урок · 3–5 минут',
      `
    <div class="switch" aria-label="Выбор программы" role="group">${programs.map((p, i) => `<button data-index="${i}" aria-pressed="${group === i}">${p.grades} классы</button>`).join('')}</div>
    ${art}<h2>${name}</h2><p>${lesson.intro}</p>
    <div class="phrases">${phrases}</div>
    ${nextButton('Начать урок')}`,
    )
    screen.querySelectorAll('[data-index]').forEach((el, i) => (el.onclick = () => choose(i)))
    screen.querySelector('[data-next]').onclick = task
  }
  function task() {
    const item = lesson.tasks[ids[step]]
    let selected = [],
      locked = false
    const target = item.solution?.join(' ')
    const end = item.end || '.'
    const options = item.solution
      ? `<div class="tiles answer" aria-label="Твой ответ"></div><div class="tiles bank">${item.tiles.map((word, i) => `<button data-tile="${i}">${word}</button>`).join('')}</div>`
      : `<div class="choices">${item.options.map((o, i) => `<button data-answer="${i}"><span>${i + 1}</span>${o}</button>`).join('')}</div>`
    const audio = item.listen
      ? `<div class="listening"><audio src="/assets/${lesson.audio}.mp3" preload="auto"></audio><button class="play" aria-label="Слушать">${icon('sound')} Слушать</button><details><summary>Текст записи</summary><p lang="en">${lesson.transcript}</p></details></div>`
      : ''
    show(
      name,
      `<div class="step"><progress aria-label="Выполнено заданий" value="${step}" max="${ids.length}"></progress>${step + 1} из ${ids.length}</div>
    ${group === 0 && ids[step] === 1 ? picture('cat.svg#ball', 'Клубок на коробке') : ''}
    ${group === 0 && ids[step] >= 4 ? picture('cat.svg#under', 'Пиксель под стулом') : ''}
    ${group !== 0 && (ids[step] === 0 || item.listen) ? art : ''}
    <h2>${item.q}</h2>
    ${item.sub ? '<p>' + item.sub + '</p>' : ''}
    ${item.line ? '<div class="line" lang="en">' + item.line + '</div>' : ''}${audio}
    ${options}
    <div role="status" id="feedback"></div>
    ${item.solution ? '<button class="btn primary wide" data-submit disabled>Проверить</button>' : ''}
   `,
    )
    const find = (s) => screen.querySelector(s)
    if (item.listen) {
      const player = find('audio'),
        play = find('.play')
      function state(label) {
        play.innerHTML = icon('sound') + label
        play.setAttribute('aria-label', label)
      }
      player.onplay = () => state('Пауза')
      player.onpause = () => state('Слушать')
      player.onended = () => state('Ещё раз')
      play.onclick = async () => {
        if (!player.paused) {
          player.pause()
          return
        }
        try {
          await player.play()
        } catch {
          find('details').open = true
          state('Повторить')
        }
      }
    }
    function check(ok) {
      if (locked) return
      locked = true
      find('audio')?.pause()
      if (!ok) wrong.push(ids[step])
      find('progress').value = step + 1
      find('[data-submit]')?.remove()
      screen.querySelectorAll('.tiles button,.choices button').forEach((el) => (el.disabled = true))
      const last = step === ids.length - 1
      find('#feedback').innerHTML =
        `<div class="review ${ok ? 'yes' : 'no'}"><b>${ok ? 'Верно!' : 'Давай разберём'}</b>
      ${!ok ? '<div>Ответ — <strong>' + (target ? target + end : item.options[item.correct]) + '</strong></div>' : ''}
      ${item.why}</div>${nextButton(last ? 'Посмотреть результат' : 'Дальше')}`
      const next = find('[data-next]')
      next.onclick = () => {
        step++
        last ? result() : task()
      }
      next.focus({ preventScroll: true })
      if (next.getBoundingClientRect().bottom > screen.getBoundingClientRect().bottom - 12)
        screen.scrollTop = screen.scrollHeight
    }
    if (item.solution) {
      const bank = Array.from(screen.querySelectorAll('[data-tile]'))
      function refresh() {
        find('.answer').innerHTML = selected.length
          ? selected
              .map((i) => `<button aria-label="Убрать ${item.tiles[i]}">${item.tiles[i]}</button>`)
              .join('')
          : '<span>Выбери слова ниже</span>'
        screen.querySelectorAll('.answer button').forEach(
          (b, j) =>
            (b.onclick = () => {
              selected.splice(j, 1)
              refresh()
            }),
        )
        bank.forEach((b, i) => (b.disabled = selected.includes(i)))
        find('[data-submit]').disabled = selected.length !== item.tiles.length
      }
      bank.forEach(
        (b, i) =>
          (b.onclick = () => {
            selected.push(i)
            refresh()
          }),
      )
      find('[data-submit]').onclick = () =>
        check(selected.map((i) => item.tiles[i]).join(' ') === target)
      refresh()
    } else {
      const choices = screen.querySelectorAll('[data-answer]')
      choices.forEach(
        (b, i) =>
          (b.onclick = () => {
            b.classList.add('no')
            choices[item.correct].className = 'yes'
            choices[item.correct].innerHTML += icon('check')
            check(i === item.correct)
          }),
      )
    }
  }
  function result() {
    const score = ids.length - wrong.length
    show(
      name,
      `<div class="result"><img src="/assets/face.svg" width="76" height="76" alt="">
    <h2>${wrong.length ? 'Урок пройден!' : 'Отличная работа!'}</h2>
    <b>${ids === full ? 'Правильных ответов' : 'За повторение'} — ${score} из ${ids.length}</b>
    <p>${wrong.length ? 'Вернись к сложным заданиям. Вот фразы, которые помогут.' : lesson.final}</p></div>
    <div class="phrases">${phrases}</div>
    ${wrong.length ? nextButton('Повторить ошибки') : '<button class="btn primary wide" data-book>Записаться на вводный урок</button>'}
    <button class="wide plain" data-restart>Пройти заново</button>`,
    )
    const retry = screen.querySelector('[data-next]')
    if (retry)
      retry.onclick = () => {
        ids = wrong
        wrong = []
        step = 0
        task()
      }
    screen.querySelector('[data-restart]').onclick = () => {
      ids = full
      wrong = []
      step = 0
      intro()
    }
  }
  intro()
}
