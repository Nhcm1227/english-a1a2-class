(function () {
  const C = window.SITE_CONFIG, T = window.TEST, ans = new Array(T.length).fill(null);
  const box = $("#questions");
  let lastPassage = "", secShown = {}, result = null, left = 0, tick;

  function render() {
    box.innerHTML = "";
    T.forEach((q, i) => {
      if (!secShown[q.sec]) {
        secShown[q.sec] = 1;
        const s = TEST_SECTIONS[q.sec];
        box.append(el("h2", {html: `${s.en} <span class="zh">${s.zh}</span>`}));
      }
      const d = el("div", {class: "q"});
      d.append(el("div", {html: `<span class="num">${i + 1}.</span> ${q.q} <span class="zh">${q.zh}</span>`}));
      if (q.passage) { if (q.passage !== lastPassage) d.append(el("div", {class: "passage", html: q.passage})); else d.append(el("div", {class: "hint"}, "↑ Same text as above 同上文章")); lastPassage = q.passage; } else lastPassage = "";
      if (q.audio) d.append(el("button", {class: "btn alt sm", type: "button", onclick: () => speak(q.audio)}, "🔊 Listen 听"));
      if (q.type === "type") {
        const inp = el("input", {type: "text", autocomplete: "off", autocapitalize: "off", placeholder: "Type here 在这里输入", style: "margin-top:.5rem"});
        inp.addEventListener("input", () => { ans[i] = inp.value.trim() || null; upd(); });
        d.append(inp); box.append(d); return;
      }
      const o = el("div", {class: "opts"});
      q.o.forEach((t, k) => o.append(el("button", {class: "opt", type: "button", onclick: e => {
        ans[i] = k; $$(".opt", o).forEach(b => b.classList.remove("sel")); e.currentTarget.classList.add("sel"); upd();
      }}, t)));
      d.append(o); box.append(d);
    });
  }
  function upd() {
    const n = ans.filter(a => a !== null).length;
    $("#pbar").style.width = (n / T.length * 100) + "%";
    $("#pcount").textContent = `${n} / ${T.length}`;
  }
  const norm = t => String(t || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;]/g, "").replace(/\s+/g, " ").trim();
  const correct = (q, a) => q.type === "type" ? (a !== null && q.a.some(x => norm(x) === norm(a))) : a === q.a;
  function score() {
    const sec = {}, lvs = {}; let total = 0;
    T.forEach((q, i) => {
      sec[q.sec] = sec[q.sec] || {got: 0, max: 0}; sec[q.sec].max++;
      lvs[q.lv] = lvs[q.lv] || {got: 0, max: 0}; lvs[q.lv].max++;
      if (correct(q, ans[i])) { sec[q.sec].got++; lvs[q.lv].got++; total++; }
    });
    let lv = LEVELS[0];
    LEVELS.forEach(l => { if (total / T.length >= l.pct && (!l.lv || (lvs[l.lv] && lvs[l.lv].got / lvs[l.lv].max >= 0.5))) lv = l; });
    return {total, max: T.length, sec, lv};
  }
  function finish(auto) {
    const name = $("#sname").value.trim();
    if (!name) { alert("Please enter your name first. 请先填写姓名。"); $("#sname").focus(); return; }
    const un = ans.filter(a => a === null).length;
    if (!auto && un && !confirm(`${un} questions unanswered. Submit anyway? 还有${un}题未做，确定提交吗？`)) return;
    clearInterval(tick);
    const r = score();
    const payload = {n: name, c: ($("#scontact").value || "").trim(), d: new Date().toISOString().slice(0, 16).replace("T", " "),
      s: r.total, m: r.max, l: r.lv.code, sec: Object.fromEntries(Object.entries(r.sec).map(([k, v]) => [k, v.got + "/" + v.max])),
      a: ans.map(a => a === null ? "-" : typeof a === "number" ? "ABCD"[a] : "[" + a + "]").join("")};
    result = {r, payload, code: b64enc(payload)};
    show();
  }
  function show() {
    const {r, payload, code} = result;
    $("#testbox").hidden = true; const R = $("#result"); R.hidden = false;
    let bars = "";
    for (const [k, v] of Object.entries(r.sec)) bars += `<div><span>${TEST_SECTIONS[k].en} ${TEST_SECTIONS[k].zh}</span><div class="progress"><i style="width:${v.got / v.max * 100}%"></i></div><b>${v.got}/${v.max}</b></div>`;
    R.innerHTML = `<h2>Result 成绩</h2><p>${payload.n}</p>
      <div class="level">${r.lv.code}</div><p><b>${r.lv.en}</b> · ${r.lv.zh}</p>
      <p>Score 总分: <b>${r.total} / ${r.max}</b></p><div class="bars">${bars}</div>
      <p class="tnote">💡 ${r.lv.tip}</p>
      <h3>Send to teacher 发送给老师</h3><p class="hint" id="sendmsg"></p>
      <div class="row"><button class="btn" id="bsend">📨 Send result 发送成绩</button>
      <button class="btn alt" id="bcopy">📋 Copy code 复制结果码</button>
      <button class="btn alt" id="bdl">💾 Download 下载</button></div>
      <p class="hint">Result code 结果码 (send this to your teacher if the button fails 如果按钮失败，请把它发给老师):</p>
      <textarea readonly id="codebox">${code}</textarea>
      <p><a href="lessons.html" class="btn">Start learning 开始学习 →</a></p>`;
    const cfgOk = !!C.SHEET_URL || (C.FORM_ENDPOINT && C.FORM_ACCESS_KEY !== undefined && !/PASTE_YOUR/i.test(C.FORM_ACCESS_KEY + C.FORM_ENDPOINT));
    $("#sendmsg").textContent = cfgOk ? "Press the button to send your result. 点击按钮发送成绩。" : "Auto-send is not set up yet. Please copy the code and send it to your teacher. 自动发送尚未设置，请复制结果码发给老师。";
    $("#bsend").disabled = !cfgOk;
    $("#bsend").onclick = send;
    $("#bcopy").onclick = () => { $("#codebox").select(); (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.resolve(document.execCommand("copy"))).then(() => alert("Copied 已复制")); };
    $("#bdl").onclick = () => { const a = el("a", {href: URL.createObjectURL(new Blob([`Name: ${payload.n}\nLevel: ${payload.l}\nScore: ${payload.s}/${payload.m}\nCode:\n${code}\n`], {type: "text/plain"})), download: `result-${payload.n.replace(/\W+/g, "_")}.txt`}); document.body.append(a); a.click(); a.remove(); };
    R.scrollIntoView({behavior: "smooth"});
  }
  async function send() {
    const {r, payload, code} = result, b = $("#bsend"); b.disabled = true; b.textContent = "Sending… 发送中";
    if (C.SHEET_URL) {
      try { await fetch(C.SHEET_URL, {method: "POST", mode: "no-cors", headers: {"Content-Type": "text/plain"}, body: JSON.stringify({...payload, code})}); b.textContent = "✅ Sent 已发送"; }
      catch (e) { b.disabled = false; b.textContent = "📨 Try again 重试"; alert("Could not send. Please copy the code instead. 发送失败，请复制结果码发给老师。"); }
      return;
    }
    const body = {access_key: C.FORM_ACCESS_KEY, subject: `Placement test: ${payload.n} – ${payload.l} (${payload.s}/${payload.m})`,
      from_name: "English Class Website", name: payload.n, contact: payload.c || "-", level: payload.l,
      score: `${payload.s}/${payload.m}`, sections: Object.entries(payload.sec).map(([k, v]) => k + " " + v).join(", "),
      answers: payload.a, date: payload.d, result_code: code};
    try {
      const res = await fetch(C.FORM_ENDPOINT, {method: "POST", headers: {"Content-Type": "application/json", Accept: "application/json"}, body: JSON.stringify(body)});
      if (!res.ok) throw new Error(res.status);
      b.textContent = "✅ Sent 已发送";
    } catch (e) { b.disabled = false; b.textContent = "📨 Try again 重试"; alert("Could not send. Please copy the code instead. 发送失败，请复制结果码发给老师。"); }
  }
  $("#bstart").onclick = () => {
    if (!$("#sname").value.trim()) { alert("Please enter your name first. 请先填写姓名。"); $("#sname").focus(); return; }
    $("#intro").hidden = true; $("#testbox").hidden = false; render(); upd();
    if (C.TEST_MINUTES > 0) { left = C.TEST_MINUTES * 60; tick = setInterval(() => { left--; $("#tleft").textContent = "⏱ " + fmt(left); if (left <= 0) finish(true); }, 1000); }
  };
  $("#bfinish").onclick = () => finish(false);
})();
