const prompts = [
  'Что подойдёт семикласснику, который боится говорить?',
  'Как проходит вводный урок?',
  'Сколько стоят занятия?',
]
let entries = [],
  busy = false
export function chat({ show, screen, icon }) {
  show(
    'AI-консультант',
    `<div class="messages" role="log" aria-label="Переписка">
   <div class="bot">Я помощник Flippo. Спросите о программе для вашего класса, расписании, стоимости или вводном уроке.</div>
   <div class="suggestions">${prompts.map((q) => '<button>' + q + '</button>').join('')}</div>
   <div id="thread"></div></div>
   <form><input autocomplete="off" maxlength="400" required aria-label="Вопрос о школе" placeholder="Например, как записаться?"><button aria-label="Отправить" class="btn dark">${icon('arrow')}</button></form>
   <small>Вопросы обрабатывает DeepSeek. Не указывайте личные данные.</small>`,
    'chat',
  )
  const input = screen.querySelector('input'),
    form = screen.querySelector('form')
  const history = screen.querySelector('#thread'),
    messages = screen.querySelector('.messages')
  function render() {
    const list = document.createDocumentFragment()
    for (const e of entries) {
      const box = document.createElement('div')
      box.className = e.question ? 'user' : 'bot'
      box.textContent = e.text
      if (e.sources?.length) {
        const header = document.createElement('b')
        header.textContent = 'Источники'
        box.append(header)
        e.sources.forEach((src) => {
          const details = document.createElement('details'),
            title = document.createElement('summary'),
            p = document.createElement('p')
          title.textContent = src.title
          p.textContent = src.content
          details.append(title, p)
          box.append(details)
        })
      }
      if (e.retry) {
        const b = document.createElement('button')
        b.textContent = 'Попробовать снова'
        b.onclick = () => ask(e.retry)
        b.disabled = busy
        box.append(b)
      }
      list.append(box)
    }
    if (busy) {
      const pending = document.createElement('div')
      pending.className = 'bot'
      pending.textContent = 'Ищу в базе школы…'
      list.append(pending)
    }
    history.replaceChildren(list)
    screen.querySelectorAll('.suggestions button,form button').forEach((b) => (b.disabled = busy))
    messages.scrollTop = messages.scrollHeight
  }
  async function ask(question) {
    if (busy || !question) return
    input.value = ''
    busy = true
    entries.push({ question: true, text: question })
    render()
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
        signal: AbortSignal.timeout(26000),
      })
      if (!r.ok) throw Error(String(r.status))
      const { answer, sources } = await r.json()
      entries.push({ text: answer, sources })
    } catch (error) {
      entries.push({
        text:
          error.message === '429'
            ? 'Много вопросов подряд. Подождите минуту.'
            : 'Не удалось получить ответ от DeepSeek. Попробуйте чуть позже.',
        retry: question,
      })
    } finally {
      busy = false
      updateChat()
    }
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    ask(input.value.trim())
  }
  screen.querySelectorAll('.suggestions button').forEach((b, i) => (b.onclick = () => ask(prompts[i])))
  updateChat = render
  render()
}
let updateChat = () => {}
