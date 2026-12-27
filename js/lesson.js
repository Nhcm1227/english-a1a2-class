(function () {
  const app = $("#app"), L = window.LESSONS;
  const STAGES = [
    {k:"warm", min:10, en:"Warm-up", zh:"热身", py:"rèshēn", note:"Gợi ý: hỏi nhanh cả lớp, khen ngợi mọi câu trả lời, chưa sửa lỗi. Dùng cử chỉ/hình ảnh vì học viên A1 chưa hiểu tiếng Anh dài."},
    {k:"pres", min:20, en:"Presentation", zh:"新知识讲解", py:"xīnzhīshi jiǎngjiě", note:"Gợi ý: bấm 🔊 để nghe, đọc theo cả lớp 2–3 lần (choral drilling), sau đó từng người. Chỉ vào thẻ từ, dùng tiếng Trung/ hình ảnh để giải nghĩa. Cho nghe hội thoại 2 lần."},
    {k:"prac", min:25, en:"Controlled practice", zh:"控制性练习", py:"kòngzhìxìng liànxí", note:"Gợi ý: làm theo thứ tự nối từ → trắc nghiệm → điền từ. Làm cặp đôi, giáo viên đi quanh sửa lỗi. Nếu học viên làm nhanh, yêu cầu đọc to cả câu."},
    {k:"spk", min:20, en:"Speaking", zh:"口语练习", py:"kǒuyǔ liànxí", note:"Gợi ý: làm theo cặp/nhóm nhỏ, giáo viên chỉ nghe và ghi lỗi chung lên bảng, sửa sau ở cuối hoạt động. Mỗi học viên nói ít nhất 5 câu."},
    {k:"rev", min:15, en:"Review & quiz", zh:"复习与小测验", py:"fùxí yǔ xiǎo cèyàn", note:"Gợi ý: làm quiz cá nhân, đọc đáp án cả lớp, giao 1 bài tập về nhà nhỏ (viết 5 câu về chủ đề). Nhắc lại mục tiêu bài học."}
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const params = new URLSearchParams(location.search), id = params.get("id");
  const lesson = L.find(l => l.id === id);

  if (!lesson) { // ---- lesson list
    app.innerHTML = `<section class="card"><h1>Lessons <span class="zh">课程<small>kèchéng</small></span></h1>
      <p>Each lesson = 90 minutes with a timer. 每节课90分钟，有计时器。</p></section><div class="grid" id="grid"></div>`;
    const done = JSON.parse(localStorage.getItem("quiz") || "{}");
    L.forEach((l, i) => $("#grid").append(el("a", {class: "lcard", href: "?id=" + l.id,
      html: `<div class="ico">${l.icon}</div><h3>${i + 1}. ${l.title}</h3><div class="zh">${l.zh}<small>${l.py}</small></div><p class="hint">${l.goal}</p>${done[l.id] != null ? `<b>✅ Quiz: ${done[l.id]}/5</b>` : ""}`})));
    return;
  }

  // ---- lesson page
  document.title = lesson.title + " · English Class";
  app.innerHTML = `<section class="card"><a href="lessons.html">← All lessons 全部课程</a>
    <h1>${lesson.icon} ${lesson.title} <span class="zh">${lesson.zh}<small>${lesson.py}</small></span></h1>
    <p>🎯 ${lesson.goal} <span class="zh">${lesson.goalZh}</span></p>
    <label class="hint"><input type="checkbox" id="tnotes"> Show teacher notes (Vietnamese) · Hiện ghi chú cho giáo viên</label></section>
    <div class="timerbar"><div class="row"><div><div class="clock" id="clock">90:00</div><div class="hint" id="slabel"></div></div>
      <button class="btn sm" id="tplay">▶ Start 开始</button><button class="btn alt sm" id="tnext">Next stage 下一步 ⏭</button><button class="btn alt sm" id="treset">↺ Reset</button></div>
      <div class="progress" style="margin-top:.5rem"><i id="tbar"></i></div></div>
    <div class="stages" id="stages"></div><div id="stage"></div>`;

  let cur = 0, sec = STAGES[0].min * 60, total = 90 * 60, running = false, timer = null, visited = new Set([0]);
  const tn = () => $("#tnotes").checked;

  function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(); o.connect(a.destination); o.frequency.value = 880; o.start(); setTimeout(() => { o.stop(); a.close(); }, 500); } catch (e) {} }
  function draw() {
    $("#clock").textContent = fmt(Math.max(sec, 0));
    $("#clock").classList.toggle("late", sec <= 60);
    $("#slabel").textContent = `${cur + 1}/5 ${STAGES[cur].en} ${STAGES[cur].zh} · ${STAGES[cur].min} min · total left ${Math.floor(total / 60)} min`;
    $("#tbar").style.width = (100 - sec / (STAGES[cur].min * 60) * 100) + "%";
  }
  function go(i) {
    cur = i; sec = STAGES[i].min * 60; visited.add(i); draw();
    $$("#stages button").forEach((b, k) => { b.classList.toggle("on", k === i); b.classList.toggle("done", k < i); });
    renderStage();
  }
  function tick() {
    sec--; total--; if (sec === 0) beep();
    if (sec < -600) { clearInterval(timer); running = false; $("#tplay").textContent = "▶ Start 开始"; }
    draw();
  }
  $("#tplay").onclick = () => {
    running = !running; $("#tplay").textContent = running ? "⏸ Pause 暂停" : "▶ Resume 继续";
    clearInterval(timer); if (running) timer = setInterval(tick, 1000);
  };
  $("#tnext").onclick = () => { if (cur < 4) go(cur + 1); };
  $("#treset").onclick = () => { clearInterval(timer); running = false; total = 90 * 60; $("#tplay").textContent = "▶ Start 开始"; go(0); };
  $("#tnotes").onchange = renderStage;
  STAGES.forEach((s, i) => $("#stages").append(el("button", {onclick: () => go(i)}, `${i + 1}. ${s.en}`, el("br"), el("small", {}, `${s.zh} · ${s.min}'`))));

  function note(i) { return tn() ? `<div class="tnote">👩‍🏫 ${STAGES[i].note}</div>` : ""; }
  function renderStage() {
    const S = $("#stage"); S.innerHTML = ""; const st = STAGES[cur];
    const card = el("section", {class: "card"}); S.append(card);
    card.append(el("h2", {html: `${cur + 1}. ${st.en} <span class="zh">${st.zh}<small>${st.py}</small></span>`}));
    card.insertAdjacentHTML("beforeend", note(cur));
    ({warm, pres, prac, spk, rev})[st.k](card);
  }

  function warm(c) {
    c.insertAdjacentHTML("beforeend", `<p>Talk with your partner. 和同伴聊一聊。<br><span class="zh">Hé tóngbàn liáo yi liáo.</span></p><ul class="clean">${lesson.warm.map(w => `<li>${w}</li>`).join("")}</ul>
      <p>Today's words 今天的词: ${lesson.vocab.slice(0, 5).map(v => `<b>${v.e}</b>`).join(", ")} …</p>`);
  }
  function pres(c) {
    c.append(el("p", {html: `Click a card to hear it. 点击卡片听发音。<span class="zh"><small>Diǎnjī kǎpiàn tīng fāyīn.</small></span>`}));
    const g = el("div", {class: "vgrid"});
    lesson.vocab.forEach(v => g.append(el("div", {class: "vcard", onclick: () => speak(v.e), html:
      `<div class="em">${v.em || ""}</div><div class="e">${esc(v.e)} 🔊</div><div class="zh">${esc(v.zh)}</div><div class="py">${esc(v.py)}</div><div class="ex" data-s="${esc(v.ex)}">${esc(v.ex)}</div>`})));
    c.append(g);
    $$(".ex", g).forEach(x => x.addEventListener("click", ev => { ev.stopPropagation(); speak(x.dataset.s); }));
    c.append(el("h3", {html: "Dialogue 对话", style: "margin-top:1rem"}));
    c.append(el("button", {class: "btn alt sm", onclick: () => { const lines = lesson.dialogue.map(d => d.replace(/^\w+:\s*/, "")); let i = 0; const next = () => { if (i >= lines.length) return; const u = new SpeechSynthesisUtterance(lines[i++]); u.lang = "en-US"; u.rate = .85; u.onend = next; speechSynthesis.cancel(); speechSynthesis.speak(u); }; next(); }}, "🔊 Play all 播放全部"));
    c.append(el("div", {class: "dlg", html: lesson.dialogue.map(d => `<p>${esc(d)}</p>`).join("")}));
  }

  function mcBlock(items, onAnswer) {
    const w = el("div");
    items.forEach((q, i) => {
      const d = el("div", {class: "q"}); d.append(el("div", {html: `<span class="num">${i + 1}.</span> ${q.audio ? "" : esc(q.q)} <span class="zh">${esc(q.zh || "")}</span>`}));
      if (q.audio) d.append(el("div", {html: `${esc(q.q)} `}), el("button", {class: "btn alt sm", type: "button", onclick: () => speak(q.audio)}, "🔊 Listen 听"));
      const o = el("div", {class: "opts"}); let locked = false;
      q.o.forEach((t, k) => o.append(el("button", {class: "opt", type: "button", onclick: e => {
        if (locked) return; locked = true; const ok = k === q.a;
        e.currentTarget.classList.add(ok ? "right" : "wrong"); if (!ok) o.children[q.a].classList.add("right");
        onAnswer && onAnswer(ok);
      }}, t)));
      d.append(o); w.append(d);
    });
    return w;
  }
  function matching(c) {
    const items = shuffle(lesson.vocab).slice(0, 6); let pick = null, left = items.length;
    const L1 = shuffle(items), R1 = shuffle(items), g = el("div", {class: "match"});
    const colA = el("div"), colB = el("div");
    L1.forEach(v => colA.append(el("button", {class: "opt", type: "button", "data-e": v.e, onclick: e => { speak(v.e); $$(".opt", colA).forEach(b => b.classList.remove("sel")); e.currentTarget.classList.add("sel"); pick = v; }}, v.e)));
    R1.forEach(v => colB.append(el("button", {class: "opt", type: "button", "data-e": v.e, onclick: e => {
      if (!pick) return;
      if (pick.e === v.e) { e.currentTarget.classList.add("done"); $(`[data-e="${CSS.escape(v.e)}"]`, colA).classList.add("done"); pick = null; if (--left === 0) c.append(el("p", {class: "fb ok"}, "🎉 Great! 太棒了！")); }
      else { e.currentTarget.classList.add("wrong"); setTimeout(() => e.currentTarget.classList.remove("wrong"), 500); }
    }}, `${v.zh}  ${v.py}`)));
    g.append(colA, colB); return g;
  }
  function fillBlock(items) {
    const w = el("div");
    items.forEach((q, i) => {
      const inp = el("input", {type: "text", autocomplete: "off", autocapitalize: "off", style: "max-width:170px"}), fb = el("span", {class: "fb"});
      const chk = () => { const v = inp.value.trim().toLowerCase().replace(/’/g, "'"); const ok = q.a.some(a => a.toLowerCase() === v); fb.textContent = ok ? "✔" : "✘ " + q.a[0]; fb.className = "fb " + (ok ? "ok" : "no"); };
      const [a, b] = q.q.split("___");
      w.append(el("div", {class: "q"}, el("span", {class: "num"}, (i + 1) + ". "), a, inp, b, " ", el("span", {class: "zh"}, q.zh), " ", el("button", {class: "btn alt sm", type: "button", onclick: chk}, "Check 检查"), fb));
    });
    return w;
  }
  function prac(c) {
    c.append(el("h3", {}, "A. Match 连线 ", el("small", {class: "zh"}, "Click English, then the Chinese.")), matching(c));
    c.append(el("h3", {style: "margin-top:1rem"}, "B. Choose 选择"), mcBlock(lesson.mc));
    c.append(el("h3", {style: "margin-top:1rem"}, "C. Fill in 填空"), fillBlock(lesson.fill));
  }
  function spk(c) {
    c.append(el("p", {html: `Work in pairs. Speak English! <span class="zh">两人一组，说英语！<small>Liǎng rén yì zǔ, shuō Yīngyǔ!</small></span>`}));
    c.append(el("ol", {html: lesson.speaking.map(s => `<li>${s}</li>`).join("")}));
    c.append(el("p", {class: "hint"}, "Useful phrases 常用句: “Sorry, can you repeat?” 对不起，能再说一遍吗？ · “How do you say … in English?” …用英语怎么说？"));
    c.append(el("button", {class: "btn alt sm", onclick: () => speak("Sorry, can you repeat that please?")}, "🔊 Sorry, can you repeat?"));
  }
  function rev(c) {
    const quiz = shuffle([...lesson.mc, lesson.listen]).slice(0, 5); let n = 0, answered = 0;
    const res = el("p", {class: "level"});
    c.append(el("p", {html: `Quiz time! 小测验！<span class="zh"><small>Xiǎo cèyàn!</small></span>`}));
    c.append(mcBlock(quiz, ok => { answered++; if (ok) n++; res.textContent = `${n} / ${quiz.length}`; if (answered === quiz.length) { const d = JSON.parse(localStorage.getItem("quiz") || "{}"); d[lesson.id] = n; localStorage.setItem("quiz", JSON.stringify(d)); res.textContent += n >= 4 ? " 🎉 Excellent! 太棒了！" : " 💪 Keep practising! 继续加油！"; } }));
    c.append(res);
    c.append(el("h3", {}, "Words of today 今天的词"));
    c.append(el("p", {html: lesson.vocab.map(v => `<b>${esc(v.e)}</b> ${esc(v.zh)}`).join(" · ")}));
    c.append(el("p", {class: "tnote", html: "📝 Homework 作业: write 5 sentences using today's words. 用今天的词写5个句子。"}));
  }
  go(0);
})();
