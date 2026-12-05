// TITLE: Can You Swim?
// EYEBROW: Poptropica English 1 · Unit 3 · Lesson 3 · Что я умею
// SUB: Глаголы swim, climb, throw a ball, catch a ball, stand on your head, swing, do cartwheels, do the splits — и вопросы «Can you…? Yes, I can. / No, I can't.» Карточки со звуком, игры и подготовка к диктанту.
// BOARD: Твои слова
// HOME: ../index.html
const META = { ls: "p1-u3-can" };
const P = [
  { id: "swim", phrase: "swim", ru: "плавать", img: "person-swimming" },
  { id: "climb", phrase: "climb", ru: "лазить, карабкаться", img: "person-climbing" },
  { id: "throw", phrase: "throw a ball", ru: "бросать мяч", img: "person-playing-handball" },
  { id: "catch", phrase: "catch a ball", ru: "ловить мяч", img: "raising-hands basketball" },
  { id: "stand", phrase: "stand on your head", ru: "стоять на голове", img: "stand-on-head" },
  { id: "swing", phrase: "swing", ru: "качаться на качелях", img: "swing" },
  { id: "cartwheels", phrase: "do cartwheels", ru: "делать «колесо»", img: "person-cartwheeling" },
  { id: "splits", phrase: "do the splits", ru: "садиться на шпагат", img: "splits" }
];
const DRILLS = [
  { type: "listenpic", title: "Послушай и найди", short: "Слушаем", instr: "Нажми 🔊, послушай и нажми на нужную картинку." },
  { type: "pic", title: "Что это?", short: "Что это?", instr: "Посмотри на картинку и выбери слово." },
  { type: "pick", title: "Прочитай и найди", short: "Читаем", instr: "Прочитай и нажми на нужную картинку." },
  { type: "match", title: "Найди пару", short: "Пары", size: 8, instr: "Нажми на английское слово, потом на перевод." },
  { type: "memory", title: "Игра «Память»", short: "Память", size: 8, instr: "Открывай по две карточки. Найди картинку и её слово!" },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери английский вариант." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "Допиши фразу", short: "Фразы", instr: "Посмотри на картинку и выбери слово.",
    items: [
      { id: "throw", img: "person-playing-handball", t: "{{*throw|catch|swim}} a ball" },
      { id: "catch", img: "raising-hands basketball", t: "{{*catch|throw|climb}} a ball" },
      { id: "stand", img: "stand-on-head", t: "stand on your {{*head|feet|ball}}" },
      { id: "cartwheels", img: "person-cartwheeling", t: "do {{*cartwheels|the splits|a ball}}" },
      { id: "splits", img: "splits", t: "do the {{*splits|cartwheels|swing}}" },
      { id: "swim", img: "person-swimming", t: "I can {{*swim|climb|swing}}." },
      { id: "climb", img: "person-climbing", t: "I can {{*climb|swim|swing}}." },
      { id: "swing", img: "swing", t: "I can {{*swing|swim|climb}}." }
    ] },
  { type: "gaps", title: "Песенка (стр. 36)", short: "Песенка", keepOrder: true, layout: "text", pic: "🎵", story: "Listen and sing", instr: "Вспомни песенку из учебника и выбери слово.",
    items: [
      { id: "swim", t: "Can you {{*swim|climb|swing}}? Yes, I can. I can swim! Hurray!" },
      { id: "climb", t: "Can you {{*climb|swim|do the splits}}? No, I can't. I can't climb. Boo hoo!" },
      { id: "swing", t: "Can you {{*swing|climb|swim}}? Yes, I can. I can swing! Hurray!" },
      { id: "splits", t: "Can you {{*do the splits|swim|swing}}? No, I can't. Boo hoo!" }
    ] },
  { type: "sort", title: "Yes, I can или No, I can't?", short: "Да / Нет", instr: "✅ — умеет, ⛔ — не умеет. Как ответить на вопрос?",
    buckets: ["👍 Yes, I can.", "👎 No, I can't."],
    items: [
      { id: "swim", img: "person-swimming !yes", t: "Can you swim?", b: 0 },
      { id: "climb", img: "person-climbing !no", t: "Can you climb?", b: 1 },
      { id: "swing", img: "swing !yes", t: "Can you swing?", b: 0 },
      { id: "splits", img: "splits !no", t: "Can you do the splits?", b: 1 },
      { id: "throw", img: "person-playing-handball !yes", t: "Can you throw a ball?", b: 0 },
      { id: "catch", img: "raising-hands basketball !no", t: "Can you catch a ball?", b: 1 },
      { id: "cartwheels", img: "person-cartwheeling !yes", t: "Can you do cartwheels?", b: 0 },
      { id: "stand", img: "stand-on-head !no", t: "Can you stand on your head?", b: 1 }
    ] },
  { type: "gaps", title: "can или can't?", short: "can / can't", instr: "✅ — умею (can), ⛔ — не умею (can't). Выбери.",
    items: [
      { id: "swim", img: "person-swimming !yes", t: "I {{*can|can't}} swim." },
      { id: "climb", img: "person-climbing !no", t: "I {{*can't|can}} climb." },
      { id: "throw", img: "person-playing-handball !yes", t: "He {{*can|can't}} throw a ball." },
      { id: "catch", img: "raising-hands basketball !no", t: "She {{*can't|can}} catch a ball." },
      { id: "stand", img: "stand-on-head !yes", t: "He {{*can|can't}} stand on his head." },
      { id: "swing", img: "swing !no", t: "I {{*can't|can}} swing." },
      { id: "cartwheels", img: "person-cartwheeling !no", t: "She {{*can't|can}} do cartwheels." },
      { id: "splits", img: "splits !yes", t: "She {{*can|can't}} do the splits." }
    ] },
  { type: "tf", title: "Правда или нет?", short: "Правда?", instr: "Подходит ли фраза к картинке?",
    items: [
      { id: "swim", img: "person-swimming", t: "I can swim.", ok: true },
      { id: "climb", img: "person-climbing", t: "I can swing.", ok: false, fix: "I can climb." },
      { id: "splits", img: "splits", t: "She can do the splits.", ok: true },
      { id: "cartwheels", img: "person-cartwheeling", t: "He can throw a ball.", ok: false, fix: "He can do cartwheels." },
      { id: "stand", img: "stand-on-head", t: "He can stand on his head.", ok: true },
      { id: "swing", img: "swing", t: "She can swim.", ok: false, fix: "She can swing." },
      { id: "throw", img: "person-playing-handball", t: "He can throw a ball.", ok: true },
      { id: "catch", img: "raising-hands basketball", t: "I can climb.", ok: false, fix: "I can catch a ball." }
    ] },
  { type: "order", title: "Собери предложение", short: "Собери", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "swim", img: "person-swimming", q: "Ты умеешь плавать?", s: "Can you swim?" },
      { id: "climb", img: "person-climbing", q: "Я не умею лазить.", s: "I can't climb." },
      { id: "splits", img: "splits", q: "Ты умеешь садиться на шпагат?", s: "Can you do the splits?" },
      { id: "stand", img: "stand-on-head", q: "Я умею стоять на голове.", s: "I can stand on my head." },
      { id: "catch", img: "raising-hands basketball", q: "Она умеет ловить мяч.", s: "She can catch a ball." },
      { id: "cartwheels", img: "person-cartwheeling", q: "Он не умеет делать колесо.", s: "He can't do cartwheels." }
    ] },
  { type: "race", title: "Игра на скорость", short: "На скорость", instr: "60 секунд! Сколько правильных ответов ты успеешь дать? Побей свой рекорд!" },
  { type: "spell", title: "Собери слово из букв", short: "Буквы", fixed: ["a", "the", "do", "on", "your"], instr: "Нажимай на буквы по порядку. Маленькие слова (a, the, do…) уже написаны." },
  { type: "missing", title: "Вставь пропущенные буквы", short: "Пропуски", fixed: ["a", "the", "do", "on", "your"], instr: "Впиши пропущенные гласные буквы (a, e, i, o, u)." },
  { type: "dictation", title: "Диктант: послушай и напиши", short: "Диктант", instr: "Нажми 🔊 (🐢 — медленно), послушай и напиши. Если трудно — открой картинку-подсказку." },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Посмотри на картинку и перевод, напиши по-английски." }
];
