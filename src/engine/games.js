/* ===== Games for young learners (Poptropica 1): spell, missing letters, dictation, memory, race ===== */
const poolOf = d => (d.def.ids ? P.filter(p => d.def.ids.includes(p.id)) : P);
const answerOf = p => p.ans || p.phrase;
function speakBtn(text, slow) {
  const s = el("button", "speak" + (slow ? " slow" : ""), slow ? "🐢" : "🔊"); s.type = "button";
  s.setAttribute("aria-label", slow ? "медленно" : "слушать");
  s.addEventListener("click", e => { e.stopPropagation(); speakRate(text, slow ? 0.5 : 0.7); });
  return s;
}
function speakRate(text, rate) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (VOICE) u.voice = VOICE;
    u.lang = VOICE ? VOICE.lang : "en-GB"; u.rate = rate || 0.7;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function promptBox(p, showRu) {
  const head = el("div", "g-head");
  if (hasPic(p)) head.append(picEl(p, "pic i-pic"));
  if (showRu !== false) head.append(el("p", "q", p.ru));
  return head;
}

/* tap the letters in order; small words (your, a, the, on…) are given */
RENDER.spell = function (d) {
  const fixed = new Set(d.def.fixed || []);
  const ol = el("ol", "items");
  shuffle(poolOf(d)).forEach(p => {
    d.total++; reg(p.id);
    const li = el("li");
    li.append(promptBox(p));
    const words = answerOf(p).split(" ");
    const line = el("div", "sp-line");
    const slots = [];
    words.forEach(w => {
      if (fixed.has(w)) { line.append(el("span", "sp-word given", w)); return; }
      const wb = el("span", "sp-word");
      [...w].forEach(ch => { const s = el("span", "sp-slot"); slots.push({ s, ch }); wb.append(s); });
      line.append(wb);
    });
    const tiles = el("div", "tiles sp-tiles");
    const fb = el("p", "fix"); fb.hidden = true;
    let pos = 0, errs = 0, done = false;
    const mark = () => { slots.forEach((x, i) => x.s.classList.toggle("next", i === pos && !done)); };
    const finish = () => {
      done = true; mark(); line.classList.add("ok");
      fb.hidden = false; fb.className = "fix ok"; fb.textContent = errs ? "Готово! Повтори это слово ещё раз." : "Отлично! Без ошибок!";
      d.ok++; setScore(d); hit(p.id, errs === 0);
      if (HAS_TTS) speak(sayText(p));
    };
    shuffle(slots.map(x => x.ch)).forEach(ch => {
      const t = el("button", "tile", ch); t.type = "button";
      t.addEventListener("click", () => {
        if (done || t.disabled) return;
        if (ch === slots[pos].ch) {
          slots[pos].s.textContent = ch; slots[pos].s.classList.add("filled");
          t.disabled = true; t.classList.add("used"); pos++;
          if (pos === slots.length) finish(); else mark();
        } else {
          errs++; t.classList.remove("shake"); void t.offsetWidth; t.classList.add("shake", "wrong");
          setTimeout(() => t.classList.remove("wrong"), 500);
        }
      });
      tiles.append(t);
    });
    const ctrl = el("div", "line");
    const hint = el("button", "btn small", "Подсказка"); hint.type = "button";
    hint.addEventListener("click", () => {
      if (done) return;
      const t = [...tiles.children].find(x => !x.disabled && x.textContent === slots[pos].ch);
      errs++; if (t) t.click();
    });
    ctrl.append(hint);
    if (HAS_TTS) ctrl.append(speakBtn(sayText(p)));
    mark();
    li.append(line, tiles, ctrl, fb); ol.append(li);
  });
  d.body.append(ol);
};

/* fill in the missing letters (vowels by default) */
RENDER.missing = function (d) {
  const fixed = new Set(d.def.fixed || []);
  const hide = d.def.hide || "aeiou";
  const ol = el("ol", "items");
  shuffle(poolOf(d)).forEach(p => {
    d.total++; reg(p.id);
    const li = el("li");
    li.append(promptBox(p));
    const line = el("div", "ms-line");
    const boxes = [];
    answerOf(p).split(" ").forEach(w => {
      const wb = el("span", "ms-word");
      [...w].forEach(ch => {
        if (!fixed.has(w) && hide.includes(ch.toLowerCase())) {
          const inp = el("input", "ms-in"); inp.maxLength = 1; inp.autocomplete = "off"; inp.spellcheck = false;
          inp.setAttribute("autocapitalize", "off"); inp.setAttribute("aria-label", "буква");
          boxes.push({ inp, ch }); wb.append(inp);
        } else wb.append(el("span", "ms-ch", ch));
      });
      line.append(wb);
    });
    const fb = el("p", "fix"); fb.hidden = true;
    let done = false;
    const check = () => {
      if (done) return;
      if (boxes.some(b => !b.inp.value)) { fb.hidden = false; fb.className = "fix bad"; fb.textContent = "Вставь все буквы."; return; }
      let ok = true;
      boxes.forEach(b => { const r = b.inp.value.toLowerCase() === b.ch.toLowerCase(); b.inp.classList.toggle("ok", r); b.inp.classList.toggle("bad", !r); if (!r) ok = false; });
      fb.hidden = false;
      if (ok) {
        done = true; boxes.forEach(b => b.inp.readOnly = true);
        fb.className = "fix ok"; fb.textContent = "Правильно!"; d.ok++; setScore(d); hit(p.id, true);
        if (HAS_TTS) speak(sayText(p));
      } else { fb.className = "fix bad"; fb.textContent = "Красные буквы неверные. Попробуй ещё раз."; hit(p.id, false); }
    };
    boxes.forEach((b, i) => {
      b.inp.addEventListener("input", () => { b.inp.classList.remove("ok", "bad"); if (b.inp.value && boxes[i + 1]) boxes[i + 1].inp.focus(); });
      b.inp.addEventListener("keydown", e => {
        if (e.key === "Enter") check();
        if (e.key === "Backspace" && !b.inp.value && boxes[i - 1]) boxes[i - 1].inp.focus();
      });
    });
    const ctrl = el("div", "line");
    const c = el("button", "btn small primary", "Проверить"); c.type = "button"; c.addEventListener("click", check);
    const sh = el("button", "btn small", "Показать ответ"); sh.type = "button";
    sh.addEventListener("click", () => { fb.hidden = false; fb.className = "fix"; fb.innerHTML = ""; fb.append("Ответ: ", el("b", null, answerOf(p))); });
    ctrl.append(c, sh);
    li.append(line, ctrl, fb); ol.append(li);
  });
  d.body.append(ol);
};

/* dictation: listen and write the whole word / phrase */
RENDER.dictation = function (d) {
  const ol = el("ol", "items");
  if (!HAS_TTS) d.body.append(el("p", "lead", "В этом браузере нет озвучки — включи звук в другом браузере (Chrome, Safari)."));
  const showPic = d.def.pic !== false;
  shuffle(poolOf(d)).forEach((p, i) => {
    d.total++; reg(p.id);
    const li = el("li");
    const q = el("div", "listen-q");
    if (HAS_TTS) q.append(speakBtn(sayText(p)), speakBtn(sayText(p), true));
    const hintB = el("button", "btn small ghost", showPic ? "картинка-подсказка" : "подсказка"); hintB.type = "button";
    hintB.addEventListener("click", () => { hintB.replaceWith(promptBox(p)); });
    q.append(hintB);
    const inp = el("input", "gap dict-in"); inp.type = "text"; inp.autocomplete = "off"; inp.spellcheck = false;
    inp.setAttribute("autocapitalize", "off"); inp.placeholder = "Напиши, что услышал…"; inp.id = `dc${d.num}-${i}`;
    const fb = el("p", "fix"); fb.hidden = true;
    let done = false;
    const check = () => {
      if (done || !inp.value.trim()) return;
      fb.hidden = false;
      const alts = [answerOf(p), ...(p.alt || [])].map(norm);
      if (alts.includes(norm(inp.value))) {
        done = true; inp.readOnly = true; inp.classList.remove("bad"); inp.classList.add("ok");
        fb.className = "fix ok"; fb.innerHTML = ""; fb.append("Правильно! ", el("b", null, answerOf(p)), " — " + p.ru);
        d.ok++; setScore(d); hit(p.id, true);
      } else {
        inp.classList.add("bad"); fb.className = "fix bad"; fb.textContent = "Есть ошибка. Послушай ещё раз и исправь.";
        hit(p.id, false);
      }
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    inp.addEventListener("input", () => inp.classList.remove("bad"));
    const ctrl = el("div", "line");
    const c = el("button", "btn small primary", "Проверить"); c.type = "button"; c.addEventListener("click", check);
    const sh = el("button", "btn small", "Показать ответ"); sh.type = "button";
    sh.addEventListener("click", () => { fb.hidden = false; fb.className = "fix"; fb.innerHTML = ""; fb.append("Ответ: ", el("b", null, answerOf(p))); });
    ctrl.append(c, sh);
    li.append(q, inp, ctrl, fb); ol.append(li);
  });
  d.body.append(ol);
};

/* memory: find the picture and its word */
RENDER.memory = function (d) {
  const ids = shuffle(poolOf(d).filter(hasPic).map(p => p.id));
  const size = d.def.size || 6;
  const groups = [];
  for (let i = 0; i < ids.length; i += size) groups.push(ids.slice(i, i + size));
  if (groups.length > 1 && groups[groups.length - 1].length < 3) { const l = groups.pop(); groups[groups.length - 1].push(...l); }
  groups.forEach((g, gi) => {
    const box = el("div", "mem");
    if (groups.length > 1) box.append(el("p", "match-n", `Игра ${gi + 1} из ${groups.length}`));
    const grid = el("div", "mem-grid");
    const info = el("p", "mem-info", "Ходов: 0");
    let open = [], moves = 0, found = 0, lock = false;
    const cards = [];
    g.forEach(id => { reg(id); d.total++; cards.push({ id, kind: "pic" }, { id, kind: "word" }); });
    shuffle(cards).forEach(c => {
      const b = el("button", "mem-card"); b.type = "button"; b.setAttribute("aria-label", "карточка");
      const back = el("span", "mem-back", "?");
      const front = el("span", "mem-front");
      if (c.kind === "pic") front.innerHTML = picHTML(byId[c.id].img); else front.textContent = byId[c.id].phrase;
      if (c.kind === "word") front.classList.add("mem-word");
      b.append(back, front);
      b.addEventListener("click", () => {
        if (lock || b.classList.contains("up")) return;
        b.classList.add("up"); open.push({ b, c });
        if (c.kind === "word" && HAS_TTS) speak(sayText(byId[c.id]));
        if (open.length < 2) return;
        moves++; info.textContent = `Ходов: ${moves}`;
        const [x, y] = open; open = [];
        if (x.c.id === y.c.id && x.c.kind !== y.c.kind) {
          x.b.classList.add("ok"); y.b.classList.add("ok"); found++;
          d.ok++; setScore(d); hit(x.c.id, true);
          if (found === g.length) info.textContent = `Ура! Все пары найдены за ${moves} ходов.`;
        } else {
          lock = true;
          setTimeout(() => { x.b.classList.remove("up"); y.b.classList.remove("up"); lock = false; }, 1100);
        }
      });
      grid.append(b);
    });
    box.append(grid, info); d.body.append(box);
  });
};

/* race: as many right answers as you can in 60 seconds */
RENDER.race = function (d) {
  const pool = poolOf(d).filter(hasPic);
  const secs = d.def.secs || 60;
  const key = META.ls + "-race-" + d.num;
  let best = 0; try { best = +localStorage.getItem(key) || 0; } catch (e) {}
  const box = el("div", "race");
  const top = el("div", "race-top");
  const timer = el("span", "race-t", `⏱ ${secs}`), score = el("span", "race-s", "⭐ 0"), rec = el("span", "race-b", `Рекорд: ${best}`);
  top.append(timer, score, rec);
  const stage = el("div", "race-stage");
  const start = el("button", "btn primary", "Старт!"); start.type = "button";
  stage.append(el("p", "lead", `У тебя ${secs} секунд. Смотри на картинку и выбирай слово как можно быстрее!`), start);
  box.append(top, stage); d.body.append(box);
  let left, pts, tick, last;
  const next = () => {
    stage.innerHTML = "";
    let p; do { p = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && p === last);
    last = p;
    stage.append(picEl(p, "pic q-pic race-pic"));
    const opts = el("div", "race-opts");
    const others = shuffle(pool.filter(x => x.id !== p.id && !clash(x, p))).slice(0, 3);
    shuffle([p, ...others]).forEach(o => {
      const b = el("button", "opt", o.phrase); b.type = "button";
      b.addEventListener("click", () => {
        if (!left) return;
        if (o.id === p.id) { pts++; score.textContent = `⭐ ${pts}`; b.classList.add("ok"); setTimeout(next, 250); }
        else { b.classList.add("bad", "shake"); b.disabled = true; }
      });
      opts.append(b);
    });
    stage.append(opts);
  };
  const end = () => {
    clearInterval(tick); left = 0;
    if (pts > best) { best = pts; try { localStorage.setItem(key, best); } catch (e) {} }
    rec.textContent = `Рекорд: ${best}`;
    stage.innerHTML = "";
    stage.append(el("p", "race-end", `Время вышло! Правильных ответов: ${pts}`));
    const again = el("button", "btn primary", "Ещё раз!"); again.type = "button"; again.addEventListener("click", go);
    stage.append(again);
    d.ok = pts; d.total = pts; setScore(d);
  };
  const go = () => {
    left = secs; pts = 0; score.textContent = "⭐ 0"; timer.textContent = `⏱ ${left}`;
    clearInterval(tick);
    tick = setInterval(() => { left--; timer.textContent = `⏱ ${left}`; if (left <= 0) end(); }, 1000);
    next();
  };
  start.addEventListener("click", go);
};

/* odd one out */
RENDER.odd = function (d) {
  const ol = el("ol", "items");
  shuffle(d.def.items).forEach(it => {
    d.total++; reg(it.id);
    const li = el("li");
    const wrap = el("div", "tf-btns");
    const fb = el("p", "fix"); fb.hidden = true;
    let done = false;
    shuffle(it.o).forEach((w, i) => {
      const b = el("button", "opt", w); b.type = "button";
      b.addEventListener("click", () => {
        if (done || b.disabled) return;
        if (w === it.o[0]) {
          done = true; b.classList.add("ok");
          wrap.querySelectorAll(".opt").forEach(x => { if (x !== b) { x.classList.add("dim"); x.disabled = true; } });
          d.ok++; setScore(d); hit(it.id, true);
          if (it.why) { fb.hidden = false; fb.className = "fix ok"; fb.textContent = "✓ " + it.why; }
        } else { b.classList.add("bad", "shake"); b.disabled = true; hit(it.id, false); }
      });
      wrap.append(b);
    });
    li.append(wrap, fb); ol.append(li);
  });
  d.body.append(ol);
};
