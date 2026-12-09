// TITLE: My Face
// EYEBROW: Poptropica English 1 · Unit 4 · Lesson 1 · Лицо
// SUB: Слова hair, eyes, mouth, nose, ears, big, small, long, short и фразы «I've got big eyes. / She hasn't got a big nose.» Карточки со звуком, игры, have got / has got и подготовка к диктанту.
// BOARD: Твои слова
// HOME: ../index.html
const META = { ls: "p1-u4-face" };
const P = [
  { id: "hair", phrase: "hair", ru: "волосы", img: "curly-haired", grp: "hair" },
  { id: "eyes", phrase: "eyes", ru: "глаза", img: "eyes" },
  { id: "mouth", phrase: "mouth", ru: "рот", img: "mouth" },
  { id: "nose", phrase: "nose", ru: "нос", img: "nose" },
  { id: "ears", phrase: "ears", ru: "уши", img: "ear ear" },
  { id: "big", phrase: "big", ru: "большой", img: "elephant" },
  { id: "small", phrase: "small", ru: "маленький", img: "mouse" },
  { id: "long", phrase: "long", ru: "длинный (длинные волосы)", img: "woman", grp: "hair" },
  { id: "short", phrase: "short", ru: "короткий (короткие волосы)", img: "boy", grp: "hair" }
];
const DRILLS = [
  { type: "listen", title: "Послушай и переведи", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод." },
  { type: "pic", title: "Что это?", short: "Что это?", instr: "Посмотри на картинку и выбери слово." },
  { type: "odd", title: "Найди лишнее слово", short: "Лишнее", instr: "Какое слово лишнее? Нажми на него.",
    items: [
      { id: "big", o: ["big", "eyes", "nose", "mouth"], why: "big — это «большой», остальные — части лица." },
      { id: "small", o: ["small", "ears", "hair", "eyes"], why: "small — это «маленький», остальные — части лица." },
      { id: "long", o: ["long", "nose", "mouth", "ears"], why: "long — это «длинный», остальные — части лица." },
      { id: "short", o: ["short", "hair", "eyes", "nose"], why: "short — это «короткий», остальные — части лица." },
      { id: "hair", o: ["hair", "big", "small", "long"], why: "hair — это «волосы», остальные — какой? (размер, длина)." },
      { id: "nose", o: ["nose", "big", "short", "small"], why: "nose — это «нос», остальные отвечают на вопрос «какой?»." },
      { id: "ears", o: ["ears", "I've got", "She's got", "He's got"], why: "ears — это «уши», остальные — «у меня/у неё/у него есть»." }
    ] },
  { type: "gaps", title: "Противоположности", short: "Наоборот", layout: "text", instr: "Выбери слово с противоположным значением.",
    items: [
      { id: "big", t: "small — {{*big|long|nose}}" },
      { id: "small", t: "big — {{*small|short|eyes}}" },
      { id: "long", t: "short — {{*long|big|hair}}" },
      { id: "short", t: "long — {{*short|small|ears}}" },
      { id: "eyes", t: "big eyes — small {{*eyes|nose|hair}}" },
      { id: "hair", t: "long hair — short {{*hair|ears|mouth}}" }
    ] },
  { type: "gaps", title: "Какое слово подходит?", short: "Слова", layout: "text", instr: "Прочитай и выбери подходящее слово.",
    items: [
      { id: "hair", t: "I've got long {{*hair|nose|mouth}}." },
      { id: "eyes", t: "I can see with my {{*eyes|ears|hair}}." },
      { id: "ears", t: "I can hear with my {{*ears|eyes|nose}}." },
      { id: "nose", t: "She's got a small {{*nose|hair|eyes}}." },
      { id: "mouth", t: "He's got a big {{*mouth|ears|hair}}." },
      { id: "short", t: "He hasn't got long hair. He's got {{*short|big|small}} hair." },
      { id: "big", t: "An elephant has got {{*big|small}} ears." },
      { id: "small", t: "A mouse has got {{*small|big}} ears." }
    ] },
  { type: "match", title: "Найди пару", short: "Пары", size: 9, instr: "Нажми на английское слово, потом на перевод." },
  { type: "memory", title: "Игра «Память»", short: "Память", size: 8, instr: "Открывай по две карточки. Найди картинку и её слово!" },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери английский вариант." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "big или small?", short: "big / small", instr: "Посмотри на картинку: большой или маленький? Выбери слово.",
    items: [
      { id: "big", img: "eyes !big", t: "{{*big|small}} eyes" },
      { id: "small", img: "eyes !small", t: "{{*small|big}} eyes" },
      { id: "big", img: "nose !big", t: "a {{*big|small}} nose" },
      { id: "small", img: "nose !small", t: "a {{*small|big}} nose" },
      { id: "big", img: "mouth !big", t: "a {{*big|small}} mouth" },
      { id: "small", img: "mouth !small", t: "a {{*small|big}} mouth" },
      { id: "big", img: "ear ear !big", t: "{{*big|small}} ears" },
      { id: "small", img: "ear ear !small", t: "{{*small|big}} ears" }
    ] },
  { type: "gaps", title: "Что на картинке?", short: "Лицо", instr: "Посмотри на картинку и выбери слово.",
    items: [
      { id: "eyes", img: "eyes !big", t: "big {{*eyes|ears|nose}}" },
      { id: "nose", img: "nose !small", t: "a small {{*nose|mouth|hair}}" },
      { id: "mouth", img: "mouth !big", t: "a big {{*mouth|nose|eyes}}" },
      { id: "ears", img: "ear ear !small", t: "small {{*ears|eyes|hair}}" },
      { id: "long", img: "woman", t: "{{*long|short}} hair" },
      { id: "short", img: "boy", t: "{{*short|long}} hair" },
      { id: "hair", img: "woman-red-hair", t: "long {{*hair|ears|nose}}" },
      { id: "hair", img: "man", t: "short {{*hair|eyes|mouth}}" }
    ] },
  { type: "rule", title: "Правило: have got / has got", short: "Правило",
    blocks: [
      { h: "У меня есть… — I've got", lines: [
        ["I *have got* = I *'ve got* big eyes.", "У меня большие глаза."],
        ["You / We / They *have got* long hair.", "У тебя / у нас / у них длинные волосы."] ] },
      { h: "У неё / у него есть… — She's got / He's got", lines: [
        ["She *has got* = She *'s got* big eyes.", "У неё большие глаза."],
        ["He *has got* a small nose.", "У него маленький нос."],
        ["It *has got* long ears.", "У него (у животного) длинные уши."] ] },
      { h: "Нет — haven't got / hasn't got", warn: true, lines: [
        ["I *haven't got* small eyes.", "У меня не маленькие глаза."],
        ["She *hasn't got* a big nose.", "У неё не большой нос."],
        ["I, you, we, they → *have / haven't*   ·   he, she, it → *has / hasn't*", ""] ] },
      { h: "a или нет?", lines: [
        ["*a* big nose, *a* small mouth", "один предмет — ставим a"],
        ["big eyes, small ears, long hair", "много (глаза, уши) и волосы — без a"] ] }
    ] },
  { type: "sort", title: "have got или has got?", short: "have / has", instr: "I, you, we, they — have got. He, she, it — has got. Выбери.",
    buckets: ["have got", "has got"],
    items: [
      { id: "eyes", img: "eyes !big", t: "I … big eyes.", b: 0, why: "I → have got" },
      { id: "nose", img: "nose !small", t: "She … a small nose.", b: 1, why: "she → has got" },
      { id: "long", img: "woman", t: "She … long hair.", b: 1, why: "she → has got" },
      { id: "short", img: "boy", t: "He … short hair.", b: 1, why: "he → has got" },
      { id: "ears", img: "ear ear !big", t: "You … big ears.", b: 0, why: "you → have got" },
      { id: "mouth", img: "mouth !small", t: "They … small mouths.", b: 0, why: "they → have got" },
      { id: "big", img: "elephant", t: "It … big ears.", b: 1, why: "it → has got" },
      { id: "small", img: "mouse", t: "We … small noses.", b: 0, why: "we → have got" }
    ] },
  { type: "gaps", title: "'ve got или 's got?", short: "'ve / 's", instr: "I've got = I have got. She's got = She has got. Выбери.",
    items: [
      { id: "eyes", img: "eyes !big", t: "I{{*'ve got|'s got}} big eyes." },
      { id: "eyes", img: "eyes !big", t: "She{{*'s got|'ve got}} big eyes." },
      { id: "nose", img: "nose !small", t: "I{{*'ve got|'s got}} a small nose." },
      { id: "nose", img: "nose !small", t: "She{{*'s got|'ve got}} a small nose." },
      { id: "long", img: "woman", t: "She{{*'s got|'ve got}} long hair." },
      { id: "short", img: "boy", t: "He{{*'s got|'ve got}} short hair." },
      { id: "ears", img: "ear ear !big", t: "I{{*'ve got|'s got}} big ears." },
      { id: "mouth", img: "mouth !big", t: "He{{*'s got|'ve got}} a big mouth." }
    ] },
  { type: "gaps", title: "haven't got или hasn't got?", short: "Нет", instr: "⛔ — этого нет. I → haven't got, she / he → hasn't got.",
    items: [
      { id: "small", img: "eyes !small !no", t: "I {{*haven't|hasn't}} got small eyes." },
      { id: "small", img: "eyes !small !no", t: "She {{*hasn't|haven't}} got small eyes." },
      { id: "big", img: "nose !big !no", t: "I {{*haven't|hasn't}} got a big nose." },
      { id: "big", img: "nose !big !no", t: "She {{*hasn't|haven't}} got a big nose." },
      { id: "short", img: "boy !no", t: "I {{*haven't|hasn't}} got short hair." },
      { id: "short", img: "boy !no", t: "She {{*hasn't|haven't}} got short hair." },
      { id: "ears", img: "ear ear !big !no", t: "He {{*hasn't|haven't}} got big ears." },
      { id: "mouth", img: "mouth !small !no", t: "They {{*haven't|hasn't}} got small mouths." }
    ] },
  { type: "gaps", title: "Чант (стр. 44)", short: "Чант", keepOrder: true, layout: "text", pic: "🎵", story: "Listen and chant", instr: "Вспомни чант из учебника и выбери слово.",
    items: [
      { id: "small", t: "I haven't got {{*small|big}} eyes. I've got {{*big|small}} eyes." },
      { id: "eyes", t: "She {{*hasn't|haven't}} got small eyes. She's got big {{*eyes|ears}}." },
      { id: "nose", t: "I haven't got a big {{*nose|hair}}. I've got a {{*small|big}} nose." },
      { id: "big", t: "She hasn't got a {{*big|small}} nose. She{{*'s|'ve}} got a small nose." },
      { id: "short", t: "I haven't got {{*short|long}} hair. I've got {{*long|short}} hair." },
      { id: "long", t: "She hasn't got short {{*hair|eyes}}. She's got {{*long|short}} hair!" }
    ] },
  { type: "tf", title: "Правда или нет?", short: "Правда?", instr: "Подходит ли фраза к картинке?",
    items: [
      { id: "eyes", img: "eyes !big", t: "I've got big eyes.", ok: true },
      { id: "nose", img: "nose !small", t: "She's got a big nose.", ok: false, fix: "She's got a small nose." },
      { id: "long", img: "woman", t: "She's got long hair.", ok: true },
      { id: "short", img: "boy", t: "He's got long hair.", ok: false, fix: "He's got short hair." },
      { id: "ears", img: "ear ear !big", t: "I've got small ears.", ok: false, fix: "I've got big ears." },
      { id: "mouth", img: "mouth !small", t: "She's got a small mouth.", ok: true },
      { id: "big", img: "elephant", t: "It's got big ears.", ok: true },
      { id: "small", img: "mouse", t: "It's got a big nose.", ok: false, fix: "It's got a small nose." }
    ] },
  { type: "order", title: "Собери предложение", short: "Собери", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "eyes", img: "eyes !big", q: "У меня большие глаза.", s: "I've got big eyes." },
      { id: "nose", img: "nose !small", q: "У неё маленький нос.", s: "She's got a small nose." },
      { id: "long", img: "woman", q: "У неё длинные волосы.", s: "She's got long hair." },
      { id: "short", img: "boy !no", q: "У меня не короткие волосы.", s: "I haven't got short hair." },
      { id: "big", img: "nose !big !no", q: "У неё не большой нос.", s: "She hasn't got a big nose." },
      { id: "ears", img: "ear ear !big", q: "У него большие уши.", s: "He's got big ears." },
      { id: "mouth", img: "mouth !small", q: "У меня маленький рот.", s: "I've got a small mouth." }
    ] },
  { type: "race", title: "Игра на скорость", short: "На скорость", instr: "60 секунд! Сколько правильных ответов ты успеешь дать? Побей свой рекорд!" },
  { type: "spell", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку." },
  { type: "missing", title: "Вставь пропущенные буквы", short: "Пропуски", instr: "Впиши пропущенные гласные буквы (a, e, i, o, u)." },
  { type: "dictation", title: "Диктант: послушай и напиши", short: "Диктант", instr: "Нажми 🔊 (🐢 — медленно), послушай и напиши. Если трудно — открой картинку-подсказку." },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Посмотри на картинку и перевод, напиши по-английски." }
];
