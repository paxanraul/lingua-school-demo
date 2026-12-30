// Each exercise has either a choice index, or the solution as an ordered list of tiles.
export const lessons = [
  {
    audio: 'cat',
    transcript: 'Where’s my cat? Oh! Look under the chair!',
    intro:
      'Кот Пиксель играет с Флиппо в прятки. Помоги проверить все тайники. Сначала запомни три коротких слова.',
    phrases: [
      ['in the box', 'в коробке'],
      ['on the box', 'на коробке'],
      ['under the chair', 'под стулом'],
    ],
    final:
      'Пиксель нашёлся! Теперь попробуй описать свою комнату. Где твой рюкзак — на стуле или под ним?',
    tasks: [
      {
        q: 'Куда заглянуть сначала?',
        line: 'Look in the box!',
        options: ['Под коробку', 'В коробку', 'На коробку'],
        correct: 1,
        why: 'In — внутри. Загляни в коробку. Там только клубок!',
      },
      {
        q: 'Клубок теперь сверху. Как это сказать?',
        line: 'The ball is ___ the box.',
        options: ['on', 'under', 'in'],
        correct: 0,
        why: 'On — на поверхности. The ball is on the box.',
      },
      {
        q: 'Спроси, где кот',
        sub: 'Нажимай на слова по порядку. Начни с «Где».',
        tiles: ['my', 'cat', 'Where', 'is'],
        solution: ['Where', 'is', 'my', 'cat'],
        end: '?',
        why: 'Where is my cat? Так Флиппо спрашивает, где его кот.',
      },
      {
        q: 'Послушай подсказку Флиппо',
        sub: 'Где стоит поискать Пикселя?',
        listen: true,
        options: ['В коробке', 'На стуле', 'Под стулом'],
        correct: 2,
        why: 'Under the chair — под стулом. Видишь хвост?',
      },
      {
        q: 'Какое слово значит «под»?',
        line: 'Look ___ the chair!',
        options: ['in', 'under', 'on'],
        correct: 1,
        why: 'Под стулом виден хвост Пикселя. Скажи вслух «under the chair».',
      },
      {
        q: 'Расскажи, где Пиксель',
        sub: 'Собери фразу «Кот под стулом».',
        tiles: ['the chair', 'is', 'The cat', 'under'],
        solution: ['The cat', 'is', 'under', 'the chair'],
        why: 'The cat is under the chair. Сначала называем кота, потом говорим, где он.',
      },
    ],
  },
  {
    audio: 'skate',
    transcript: 'Hey! Let’s meet at the skate park on Saturday. How about five o’clock?',
    intro:
      'Флиппо зовёт тебя кататься. Научимся предлагать время встречи и менять планы, если в этот час ты занят.',
    phrases: [
      ['Let’s meet…', 'Давай встретимся…'],
      ['How about…?', 'Как насчёт…?'],
      ['on Saturday · at five', 'в субботу · в пять'],
    ],
    final: 'Вы договорились о встрече! Теперь позови друга в кино. Скажи, где и когда вы встретитесь.',
    tasks: [
      {
        q: 'Как позвать друга кататься?',
        line: '___ go skating!',
        options: ['Where', 'Let’s', 'How'],
        correct: 1,
        why: 'Let’s + глагол — предложение сделать что-то вместе. Let’s go skating!',
      },
      {
        q: 'Когда Флиппо предлагает встретиться?',
        sub: 'Послушай голосовое сообщение и выбери день и время.',
        listen: true,
        options: ['В воскресенье в пять', 'В субботу в четыре', 'В субботу в пять'],
        correct: 2,
        why: 'On Saturday — в субботу. Five o’clock — пять часов. Повтори за Флиппо последнюю фразу.',
      },
      {
        q: 'Уточни день встречи',
        line: 'Are you free ___ Saturday?',
        options: ['on', 'at', 'in'],
        correct: 0,
        why: 'Перед днём недели ставим on. Are you free on Saturday? — Ты свободен в субботу?',
      },
      {
        q: 'В пять у тебя тренировка',
        sub: 'Предложи другое время. Собери вопрос «Как насчёт шести часов?»',
        tiles: ['six', 'How', 'o’clock', 'about'],
        solution: ['How', 'about', 'six', 'o’clock'],
        end: '?',
        why: 'How about six o’clock? После How about можно сразу назвать время, без at.',
      },
      {
        q: 'Флиппо согласен. Что ответишь?',
        line: 'Six works for me. See you there!',
        options: ['No, I don’t like it.', 'Great! See you at six!', 'Sorry, what day is it?'],
        correct: 1,
        why: 'Six works for me значит «Мне подходит шесть». Подтверди время с помощью at.',
      },
      {
        q: 'Отправь другу план встречи',
        sub: '«Давай встретимся в скейт-парке в субботу в шесть». Сначала место, затем день и время.',
        tiles: ['at six', 'on Saturday', 'Let’s', 'at the skate park', 'meet'],
        solution: ['Let’s', 'meet', 'at the skate park', 'on Saturday', 'at six'],
        why: 'Let’s meet at the skate park on Saturday at six. Попробуй сказать всю фразу без подсказки.',
      },
    ],
  },
  {
    audio: 'show',
    transcript:
      'I think we should interview a student for our first podcast because our listeners can relate to their story.',
    intro:
      'Вы с Флиппо готовите первый выпуск школьного подкаста. Нужно выбрать гостя, обосновать выбор и договориться с соведущим.',
    phrases: [
      ['I think we should…', 'Думаю, нам стоит…'],
      ['because…', 'потому что…'],
      ['I see your point, but…', 'Понимаю твою мысль, но…'],
    ],
    final:
      'У выпуска появился план! Придумай тему второго эпизода и объясни свой выбор одним предложением с because.',
    tasks: [
      {
        q: 'Предложи идею команде',
        sub: 'Какая фраза выражает мнение и оставляет место для обсуждения?',
        options: [
          'You must invite my friend.',
          'I think we should invite a coach.',
          'There’s nothing to discuss.',
        ],
        correct: 1,
        why: 'I think we should звучит как предложение. Must здесь звучало бы как требование.',
      },
      {
        q: 'В чём аргумент Флиппо?',
        sub: 'Послушай сообщение. Почему он хочет пригласить ученика?',
        listen: true,
        options: [
          'Слушатели узнают себя в его истории',
          'Это обойдётся дешевле',
          'Ученик уже вёл подкаст',
        ],
        correct: 0,
        why: 'Relate to their story значит «увидеть в этой истории что-то близкое себе».',
      },
      {
        q: 'Свяжи идею с причиной',
        line: 'A coach would be a great guest ___ she knows how to motivate people.',
        options: ['although', 'so', 'because'],
        correct: 2,
        why: 'Because вводит причину. So показывает следствие, а although — уступку.',
      },
      {
        q: 'Предложи альтернативу',
        sub: 'Начни со слов «Понимаю твою мысль», затем предложи пригласить обоих.',
        tiles: ['invite both', 'your point,', 'we could', 'I see', 'but'],
        solution: ['I see', 'your point,', 'but', 'we could', 'invite both'],
        why: 'I see your point, but we could invite both. Так ты признаёшь аргумент собеседника и добавляешь свою идею.',
      },
      {
        q: 'Какая деталь усилит аргумент?',
        line: 'We should invite both to get different perspectives.',
        options: [
          'They both have phones.',
          'The coach can explain a drill and the student can describe trying it.',
          'Our podcast starts at ten.',
        ],
        correct: 1,
        why: 'Вторая фраза даёт конкретный пример двух точек зрения. Остальные факты не объясняют, зачем нужны оба гостя.',
      },
      {
        q: 'Подведи итог обсуждения',
        sub: '«Думаю, нам стоит пригласить обоих, потому что у них разные взгляды». Начни с мнения.',
        tiles: ['invite both', 'I think', 'different views', 'because', 'we should', 'they have'],
        solution: ['I think', 'we should', 'invite both', 'because', 'they have', 'different views'],
        why: 'I think we should invite both because they have different views. Повтори вслух, сделав паузу перед because.',
      },
    ],
  },
]
