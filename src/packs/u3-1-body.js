// TITLE: Move Your Body
// EYEBROW: Poptropica English 1 · Unit 3 · Lessons 1–2 · Части тела
// SUB: Части тела и что ими можно делать: clap your hands, wave your arms, stamp your feet, nod your head… Сначала карточки со звуком, потом игры и подготовка к диктанту.
// BOARD: Твои слова
// HOME: ../index.html
const META = { ls: "p1-u3-body" };
const P = [
  { id: "clap", phrase: "clap your hands", ru: "хлопать в ладоши", img: "clapping-hands" },
  { id: "wave", phrase: "wave your arms", ru: "махать руками", img: "raising-hands" },
  { id: "move", phrase: "move your legs", ru: "двигать ногами", img: "person-running" },
  { id: "stamp", phrase: "stamp your feet", ru: "топать ногами", img: "footprints" },
  { id: "point", phrase: "point your fingers", ru: "показывать пальцами", img: "backhand-index-pointing-right" },
  { id: "shake", phrase: "shake your body", ru: "трясти всем телом", img: "woman-dancing" },
  { id: "nod", phrase: "nod your head", ru: "кивать головой", img: "head-shaking-vertically" },
  { id: "touch", phrase: "touch your toes", ru: "дотронуться до пальцев ног", img: "person-bowing" },
  { id: "head", phrase: "head", ru: "голова", img: "bust-in-silhouette" },
  { id: "arms", phrase: "arms", ru: "руки (от плеча)", img: "flexed-biceps" },
  { id: "hands", phrase: "hands", ru: "кисти рук, ладони", img: "raised-hand" },
  { id: "fingers", phrase: "fingers", ru: "пальцы рук", img: "hand-with-fingers-splayed" },
  { id: "legs", phrase: "legs", ru: "ноги", img: "leg" },
  { id: "feet", phrase: "feet", ru: "ступни (one foot — two feet)", img: "foot foot" },
  { id: "toes", phrase: "toes", ru: "пальцы ног", img: "backhand-index-pointing-down foot" },
  { id: "body", phrase: "body", ru: "тело", img: "person-standing" }
];
const ACT = ["clap", "wave", "move", "stamp", "point", "shake", "nod", "touch"];
const PARTS = ["head", "arms", "hands", "fingers", "legs", "feet", "toes", "body"];
const DRILLS = [
  { type: "listenpic", title: "Послушай и найди: части тела", short: "Слушаем 1", ids: PARTS, instr: "Нажми 🔊, послушай слово и нажми на нужную картинку." },
  { type: "listenpic", title: "Послушай и найди: действия", short: "Слушаем 2", ids: ACT, instr: "Нажми 🔊, послушай и найди картинку. Можешь сам повторить движение!" },
  { type: "pic", title: "Что это?", short: "Что это?", instr: "Посмотри на картинку и выбери слово." },
  { type: "pick", title: "Прочитай и найди", short: "Читаем", instr: "Прочитай и нажми на нужную картинку." },
  { type: "match", title: "Найди пару", short: "Пары", size: 8, instr: "Нажми на английское слово, потом на перевод." },
  { type: "memory", title: "Игра «Память»", short: "Память", size: 8, instr: "Открывай по две карточки. Найди картинку и её слово!" },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери английский вариант." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "sort", title: "Часть тела или действие?", short: "Сортируем", instr: "Это часть тела или действие (что делаем)?",
    buckets: ["🦵 часть тела", "👏 действие"],
    items: [
      { id: "head", img: "bust-in-silhouette", t: "head", b: 0 }, { id: "clap", img: "clapping-hands", t: "clap", b: 1 },
      { id: "arms", img: "flexed-biceps", t: "arms", b: 0 }, { id: "wave", img: "raising-hands", t: "wave", b: 1 },
      { id: "legs", img: "leg", t: "legs", b: 0 }, { id: "stamp", img: "footprints", t: "stamp", b: 1 },
      { id: "fingers", img: "hand-with-fingers-splayed", t: "fingers", b: 0 }, { id: "nod", img: "head-shaking-vertically", t: "nod", b: 1 },
      { id: "toes", img: "backhand-index-pointing-down foot", t: "toes", b: 0 }, { id: "touch", img: "person-bowing", t: "touch", b: 1 },
      { id: "body", img: "person-standing", t: "body", b: 0 }, { id: "shake", img: "woman-dancing", t: "shake", b: 1 },
      { id: "point", img: "backhand-index-pointing-right", t: "point", b: 1 }, { id: "move", img: "person-running", t: "move", b: 1 }
    ] },
  { type: "gaps", title: "Что чем делаем?", short: "Закончи", instr: "Посмотри на картинку и выбери часть тела.",
    items: [
      { id: "hands", img: "clapping-hands", t: "Clap your {{*hands|feet|head}}!" },
      { id: "arms", img: "raising-hands", t: "Wave your {{*arms|toes|head}}!" },
      { id: "legs", img: "person-running", t: "Move your {{*legs|fingers|head}}!" },
      { id: "feet", img: "footprints", t: "Stamp your {{*feet|hands|fingers}}!" },
      { id: "fingers", img: "backhand-index-pointing-right", t: "Point your {{*fingers|toes|legs}}!" },
      { id: "body", img: "woman-dancing", t: "Shake your {{*body|toes|fingers}}!" },
      { id: "head", img: "head-shaking-vertically", t: "Nod your {{*head|feet|arms}}!" },
      { id: "toes", img: "person-bowing", t: "Touch your {{*toes|arms|head}}!" }
    ] },
  { type: "gaps", title: "Какое действие?", short: "Действия", instr: "Выбери нужное действие.",
    items: [
      { id: "clap", img: "clapping-hands", t: "{{*Clap|Nod|Stamp}} your hands!" },
      { id: "wave", img: "raising-hands", t: "{{*Wave|Touch|Nod}} your arms!" },
      { id: "move", img: "person-running", t: "{{*Move|Clap|Point}} your legs!" },
      { id: "stamp", img: "footprints", t: "{{*Stamp|Wave|Nod}} your feet!" },
      { id: "point", img: "backhand-index-pointing-right", t: "{{*Point|Stamp|Shake}} your fingers!" },
      { id: "shake", img: "woman-dancing", t: "{{*Shake|Clap|Touch}} your body!" },
      { id: "nod", img: "head-shaking-vertically", t: "{{*Nod|Wave|Clap}} your head!" },
      { id: "touch", img: "person-bowing", t: "{{*Touch|Wave|Move}} your toes!" }
    ] },
  { type: "gaps", title: "Песенка (стр. 34)", short: "Песенка", keepOrder: true, layout: "text", pic: "🎵🕺", story: "Listen and chant", instr: "Вспомни песенку из учебника и выбери слово.",
    items: [
      { id: "arms", t: "I can wave my {{*arms|toes|head}}." },
      { id: "legs", t: "I can move my {{*legs|hands|fingers}}." },
      { id: "feet", t: "I can stamp my {{*feet|arms|head}}." },
      { id: "hands", t: "I can clap my {{*hands|toes|legs}}." },
      { id: "toes", t: "But I {{*can't|can}} touch my toes!" },
      { id: "wave", t: "He can {{*wave|nod|stamp}} his arms." },
      { id: "move", t: "He can {{*move|clap|nod}} his legs." },
      { id: "stamp", t: "He can {{*stamp|wave|point}} his feet." },
      { id: "clap", t: "He can {{*clap|touch|move}} his hands." },
      { id: "touch", t: "But he can't {{*touch|clap|wave}} his toes!" }
    ] },
  { type: "gaps", title: "I can / I can't", short: "can / can't", instr: "✅ — умею (can), ⛔ — не умею (can't). Выбери.",
    items: [
      { id: "stamp", img: "footprints !yes", t: "I {{*can|can't}} stamp my feet." },
      { id: "touch", img: "person-bowing !no", t: "I {{*can't|can}} touch my toes." },
      { id: "clap", img: "clapping-hands !yes", t: "She {{*can|can't}} clap her hands." },
      { id: "wave", img: "raising-hands !no", t: "He {{*can't|can}} wave his arms." },
      { id: "nod", img: "head-shaking-vertically !yes", t: "He {{*can|can't}} nod his head." },
      { id: "shake", img: "woman-dancing !no", t: "She {{*can't|can}} shake her body." },
      { id: "point", img: "backhand-index-pointing-right !yes", t: "I {{*can|can't}} point my fingers." },
      { id: "move", img: "person-running !no", t: "I {{*can't|can}} move my legs." }
    ] },
  { type: "tf", title: "Правда или нет?", short: "Правда?", instr: "Подходит ли фраза к картинке?",
    items: [
      { id: "clap", img: "clapping-hands", t: "Clap your hands!", ok: true },
      { id: "stamp", img: "footprints", t: "Nod your head!", ok: false, fix: "Stamp your feet!" },
      { id: "wave", img: "raising-hands", t: "Wave your arms!", ok: true },
      { id: "nod", img: "head-shaking-vertically", t: "Touch your toes!", ok: false, fix: "Nod your head!" },
      { id: "shake", img: "woman-dancing", t: "Shake your body!", ok: true },
      { id: "point", img: "backhand-index-pointing-right", t: "Move your legs!", ok: false, fix: "Point your fingers!" },
      { id: "touch", img: "person-bowing", t: "Touch your toes!", ok: true },
      { id: "move", img: "person-running", t: "Clap your hands!", ok: false, fix: "Move your legs!" }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "stamp", img: "footprints", q: "Я умею топать ногами.", s: "I can stamp my feet." },
      { id: "touch", img: "person-bowing", q: "Я не могу достать до пальцев ног.", s: "I can't touch my toes." },
      { id: "clap", img: "clapping-hands", q: "Она умеет хлопать в ладоши.", s: "She can clap her hands." },
      { id: "wave", img: "raising-hands", q: "Он не умеет махать руками.", s: "He can't wave his arms." },
      { id: "nod", img: "head-shaking-vertically", q: "Кивни головой!", s: "Nod your head!" },
      { id: "shake", img: "woman-dancing", q: "Я умею трясти телом.", s: "I can shake my body." }
    ] },
  { type: "race", title: "Игра на скорость", short: "На скорость", instr: "60 секунд! Сколько правильных ответов ты успеешь дать? Побей свой рекорд!" },
  { type: "spell", title: "Собери слово из букв", short: "Буквы", fixed: ["your"], instr: "Нажимай на буквы по порядку. Слово your уже написано." },
  { type: "missing", title: "Вставь пропущенные буквы", short: "Пропуски", fixed: ["your"], instr: "Впиши пропущенные гласные буквы (a, e, i, o, u)." },
  { type: "dictation", title: "Диктант: послушай и напиши", short: "Диктант", instr: "Нажми 🔊 (🐢 — медленно), послушай и напиши. Если трудно — открой картинку-подсказку." },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Посмотри на картинку и перевод, напиши по-английски." }
];
