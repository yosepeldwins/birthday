(() => {
  const $ = (id) => document.getElementById(id);
  const C = CONFIG;
  const digits = (s) => String(s).replace(/\D/g, "");
  const fill = (s) => s.replace(/\{name\}/g, C.name);

  /* ---------- navigasi layar ---------- */
  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(id).classList.add("active");
    window.scrollTo(0, 0);
  }

  /* ---------- latar hati melayang ---------- */
  (function floaters() {
    const box = $("floaters");
    const icons = ["💗", "🌸", "✨", "💕", "🤍"];
    for (let i = 0; i < 14; i++) {
      const el = document.createElement("i");
      el.textContent = icons[i % icons.length];
      el.style.left = Math.random() * 100 + "%";
      el.style.fontSize = 14 + Math.random() * 18 + "px";
      el.style.animationDuration = 9 + Math.random() * 10 + "s";
      el.style.animationDelay = -Math.random() * 14 + "s";
      box.appendChild(el);
    }
  })();

  /* ---------- musik ---------- */
  const bgm = $("bgm");
  const muteBtn = $("muteBtn");
  function startMusic() {
    if (!C.music) return;
    bgm.src = C.music;
    bgm.volume = 0;
    bgm.play().then(() => {
      muteBtn.classList.remove("hidden");
      const fade = setInterval(() => {
        bgm.volume = Math.min(0.4, bgm.volume + 0.02);
        if (bgm.volume >= 0.4) clearInterval(fade);
      }, 150);
    }).catch(() => {});
  }
  muteBtn.addEventListener("click", () => {
    bgm.muted = !bgm.muted;
    muteBtn.classList.toggle("off", bgm.muted);
  });
  bgm.addEventListener("error", () => muteBtn.classList.add("hidden"));

  /* ---------- confetti ---------- */
  const cv = $("confetti");
  const ctx = cv.getContext("2d");
  let pieces = [];
  function resize() { cv.width = innerWidth; cv.height = innerHeight; }
  addEventListener("resize", resize);
  resize();
  function confetti(count = 140) {
    const colors = ["#e8798f", "#e9b872", "#f9cfd8", "#fff", "#c95a73", "#8fd3b6"];
    for (let i = 0; i < count; i++) {
      pieces.push({
        x: innerWidth / 2, y: innerHeight * 0.55,
        vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 15 - 4,
        s: 6 + Math.random() * 6, r: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.4,
        c: colors[(Math.random() * colors.length) | 0]
      });
    }
    if (pieces.length === count) loop();
  }
  function loop() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    pieces.forEach((p) => {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    pieces = pieces.filter((p) => p.y < cv.height + 20);
    if (pieces.length) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  }

  /* ---------- 1. kunci + hitung mundur ---------- */
  $("lockTitle").textContent = C.lockTitle + ", " + C.name;
  $("pwHint").textContent = C.passwordHint;

  const unlockTime = C.unlockAt ? new Date(C.unlockAt).getTime() : 0;
  function tick() {
    const left = unlockTime - Date.now();
    if (left > 0) {
      $("countdownBox").classList.remove("hidden");
      $("pwForm").classList.add("hidden");
      const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24,
            m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
      $("countdown").innerHTML = [[d, "hari"], [h, "jam"], [m, "menit"], [s, "detik"]]
        .map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("");
      setTimeout(tick, 1000);
    } else {
      $("countdownBox").classList.add("hidden");
      $("pwForm").classList.remove("hidden");
    }
  }
  tick();

  $("pwForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (digits($("pwInput").value) === digits(C.password)) {
      startMusic();
      startGame();
    } else {
      $("pwError").textContent = "Hmm, belum tepat. Coba ingat-ingat lagi 💭";
      $("pwInput").value = "";
    }
  });

  /* ---------- helper media ---------- */
  function placeholder(m) {
    const d = document.createElement("div");
    d.className = "media ph";
    d.innerHTML = `<b>${m.type === "video" ? "🎬" : "📷"}</b>${m.src.split("/").pop()}<br>belum diisi`;
    return d;
  }
  function mediaEl(m) {
    let el;
    if (m.type === "video") {
      el = document.createElement("video");
      el.controls = true;
      el.playsInline = true;
      el.preload = "metadata";
    } else {
      el = document.createElement("img");
      el.alt = m.caption || "";
      el.loading = "lazy";
    }
    el.className = "media";
    el.src = m.src;
    el.addEventListener("error", () => el.replaceWith(placeholder(m)));
    return el;
  }
  function polaroid(m) {
    const p = document.createElement("div");
    p.className = "polaroid";
    p.appendChild(mediaEl(m));
    const cap = document.createElement("p");
    cap.className = "cap";
    cap.textContent = m.caption;
    p.appendChild(cap);
    return p;
  }

  /* ---------- 2. game ---------- */
  let qi = 0;
  const M = C.memories;

  function startGame() {
    $("welcome").textContent = C.welcomeText;
    $("welcome").classList.remove("hidden");
    $("progress").innerHTML = M.map(() => "<span>💗</span>").join("");
    qi = 0;
    show("game");
    renderQuestion();
  }

  function renderQuestion() {
    const m = M[qi];
    if (qi > 0) $("welcome").classList.add("hidden");
    $("qnum").textContent = `Tebakan ${qi + 1} dari ${M.length}`;
    $("question").textContent = m.question;
    $("feedback").textContent = "";
    $("reveal").classList.add("hidden");
    $("reveal").innerHTML = "";
    $("nextBtn").classList.add("hidden");
    const box = $("options");
    box.innerHTML = "";
    m.options.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.textContent = text;
      b.addEventListener("click", () => answer(b, i));
      box.appendChild(b);
    });
  }

  function answer(btn, i) {
    const m = M[qi];
    if (i !== m.correct) {
      btn.classList.add("wrong");
      $("feedback").textContent = (m.wrong || "Belum tepat, coba lagi 😆") + (m.hint ? "  Petunjuk: " + m.hint : "");
      return;
    }
    btn.classList.add("right");
    document.querySelectorAll("#options .opt").forEach((o) => (o.disabled = true));
    $("feedback").textContent = "Benar! 🎉";
    $("progress").children[qi].classList.add("done");
    const r = $("reveal");
    r.innerHTML = "";
    r.classList.add("pop");
    r.appendChild(polaroid(m));
    if (m.story) {
      const s = document.createElement("p");
      s.className = "story";
      s.textContent = m.story;
      r.appendChild(s);
    }
    r.classList.remove("hidden");
    confetti(60);
    $("nextBtn").textContent = qi === M.length - 1 ? "Lihat scrapbook-nya 📖" : "Lanjut →";
    $("nextBtn").classList.remove("hidden");
    // Scroll instan (bukan smooth): scroll yang masih berjalan bisa "menelan" ketukan pertama di HP.
    $("nextBtn").scrollIntoView({ block: "center" });
  }

  $("nextBtn").addEventListener("click", () => {
    if (qi < M.length - 1) { qi++; renderQuestion(); window.scrollTo(0, 0); }
    else showAlbum();
  });

  /* ---------- 3. album ---------- */
  function showAlbum() {
    const box = $("scrap");
    box.innerHTML = "";
    M.forEach((m) => box.appendChild(polaroid(m)));
    show("album");
  }
  $("toLetter").addEventListener("click", showLetter);

  /* ---------- 4. surat ---------- */
  let typing = null;
  function showLetter() {
    show("letterScreen");
    const text = fill(C.letter);
    const el = $("letter");
    let i = 0;
    el.textContent = "";
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    function finish() {
      clearTimeout(typing);
      el.textContent = text;
      $("skipHint").classList.add("hidden");
      $("toCake").classList.remove("hidden");
    }
    function step() {
      if (i >= text.length) return finish();
      i++;
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      const ch = text[i - 1];
      typing = setTimeout(step, ch === "\n" ? 350 : /[.,!?]/.test(ch) ? 180 : 32);
    }
    $("letterScreen").querySelector(".card").onclick = (e) => {
      if (e.target.closest("button")) return;
      finish();
    };
    step();
  }
  $("toCake").addEventListener("click", () => show("cakeScreen"));

  /* ---------- 5. kue ---------- */
  $("cake").addEventListener("click", () => {
    const f = $("flame");
    if (f.classList.contains("out")) return;
    f.classList.add("out");
    $("cakeTitle").textContent = "Selamat ulang tahun, " + C.name + "! 🎉";
    $("cakeSub").textContent = "Semoga permintaanmu terkabul 🤍";
    $("toQuiz").classList.remove("hidden");
    confetti(200);
  });
  $("toQuiz").addEventListener("click", startQuiz);

  /* ---------- 6. kuis hadiah ---------- */
  const Q = C.giftQuiz;
  let qz = 0;
  const score = {};

  function startQuiz() {
    qz = 0;
    Object.keys(Q.results).forEach((k) => (score[k] = 0));
    $("quizIntro").textContent = Q.intro;
    $("qprogress").innerHTML = Q.questions.map(() => "<span>💗</span>").join("");
    show("quizScreen");
    renderQuiz();
  }
  function renderQuiz() {
    const q = Q.questions[qz];
    $("quizQ").textContent = q.q;
    if (qz > 0) $("quizIntro").textContent = `Pertanyaan ${qz + 1} dari ${Q.questions.length}`;
    for (let i = 0; i < qz; i++) $("qprogress").children[i].classList.add("done");
    const box = $("quizOptions");
    box.innerHTML = "";
    q.options.forEach((o) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.textContent = o.text;
      b.addEventListener("click", () => {
        score[o.cat] = (score[o.cat] || 0) + 1;
        if (++qz < Q.questions.length) renderQuiz();
        else showResult();
      });
      box.appendChild(b);
    });
  }

  /* ---------- 7. hasil ---------- */
  function showResult() {
    // Pemenang = kategori dengan poin tertinggi; kalau seri, dipilih acak di antara yang seri.
    const keys = Object.keys(Q.results);
    const top = Math.max(...keys.map((k) => score[k]));
    const tied = keys.filter((k) => score[k] === top);
    const win = tied[Math.floor(Math.random() * tied.length)];
    const g = Q.results[win];
    $("giftEmoji").textContent = g.emoji;
    $("giftTitle").textContent = g.title;
    $("giftDesc").textContent = g.desc;
    $("sign").textContent = "— " + C.from + " 🤍";
    const claim = $("claimBtn");
    if (Q.whatsapp) {
      const msg = `Aku sudah buka kejutannya! Hadiahku: ${g.title} ${g.emoji}`;
      claim.href = `https://wa.me/${digits(Q.whatsapp)}?text=${encodeURIComponent(msg)}`;
      claim.textContent = Q.claimText;
      claim.classList.remove("hidden");
      $("claimNote").classList.add("hidden");
    }
    show("result");
    confetti(220);
  }
})();
