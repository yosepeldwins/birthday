(() => {
  const $ = (id) => document.getElementById(id);
  const C = CONFIG;
  const fill = (text) => String(text || "").replace(/\{name\}/g, C.name);
  const digits = (text) => String(text || "").replace(/\D/g, "");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STAGES = ["hero", "quoteScreen", "letterScreen", "cakeScreen", "quizScreen", "resultScreen"];

  /* ---------- Ikon SVG kustom untuk 6 kategori hadiah ---------- */
  const GIFT_ICONS = {
    baju: `
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M29 12a3 3 0 1 1 6 0c0 2-3 2.5-3 4.5"/>
        <path d="M18 22l14-5.5L46 22"/>
        <path d="M22 23l3 10-7 21h28l-7-21 3-10"/>
        <path d="M25 33h14"/>
      </svg>`,
    sepatu: `
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 38c0-6 2-12 4-15 3 4 7 6 12 6 3 0 5-2 6-5l7 7c5 3 11 4 11 10v3H12v-6z"/>
        <path d="M12 44h40"/>
        <path d="M31 29l4 2M35 33l4 2"/>
      </svg>`,
    heels: `
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22c3 7 9 14 19 16 7 1.4 15 1 21 5 1.5 1 1.5 3.5-1 3.5H31c-6 0-11-4-15-9v9h-4V22z"/>
        <path d="M16 30c3-1 6-2 9-4"/>
      </svg>`,
    tas: `
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 24v-4a10 10 0 0 1 20 0v4"/>
        <rect x="13" y="24" width="38" height="26" rx="5"/>
        <path d="M13 33h38"/>
        <circle cx="32" cy="33" r="2.2" fill="currentColor"/>
      </svg>`,
    makeup: `
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 26V14l8-4v16"/>
        <rect x="20" y="26" width="12" height="10" rx="1.5"/>
        <rect x="18" y="36" width="16" height="16" rx="2"/>
        <circle cx="43" cy="39" r="9"/>
        <circle cx="43" cy="39" r="5"/>
      </svg>`,
    parfum: `
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <rect x="26" y="12" width="12" height="7" rx="2"/>
        <path d="M29 19v5h6v-5"/>
        <rect x="17" y="24" width="30" height="28" rx="6"/>
        <rect x="24" y="32" width="16" height="12" rx="2"/>
        <path d="M26 24c-3-1-5 1-6 3M38 24c3-1 5 1 6 3"/>
      </svg>`
  };

  /* ---------- Navigasi tahapan & titik progres ---------- */
  function showStage(id) {
    const idx = STAGES.indexOf(id);
    STAGES.forEach((stageId) => {
      $(stageId).classList.toggle("active", stageId === id);
    });
    document.querySelectorAll("#chapterNav .dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === idx);
      dot.classList.toggle("done", i < idx);
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- Musik opsional ---------- */
  const bgm = $("bgm");
  const muteBtn = $("muteBtn");
  let musicAttempted = false;

  function startMusic() {
    if (!C.music || musicAttempted) return;
    musicAttempted = true;
    bgm.src = C.music;
    bgm.volume = 0;
    bgm.play().then(() => {
      muteBtn.classList.remove("hidden");
      const fade = setInterval(() => {
        bgm.volume = Math.min(0.36, bgm.volume + 0.02);
        if (bgm.volume >= 0.36) clearInterval(fade);
      }, 150);
    }).catch(() => {});
  }

  muteBtn.addEventListener("click", () => {
    bgm.muted = !bgm.muted;
    muteBtn.classList.toggle("muted", bgm.muted);
    muteBtn.setAttribute("aria-pressed", String(bgm.muted));
    muteBtn.setAttribute("aria-label", bgm.muted ? "Nyalakan musik" : "Matikan musik");
  });

  bgm.addEventListener("error", () => {
    muteBtn.classList.add("hidden");
  });

  /* ---------- Kelopak bunga perayaan (halus di kanvas) ---------- */
  const canvas = $("petals");
  const ctx = canvas.getContext("2d");
  let petals = [];
  let animRunning = false;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function releasePetals(count = 46) {
    if (prefersReducedMotion) return;
    const palette = ["#d49aa4", "#b46572", "#95a998", "#e8d8c8", "#c8a376"];
    for (let i = 0; i < count; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 1.4 + Math.random() * 2.1,
        rx: 4 + Math.random() * 4.5,
        ry: 2.5 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.05,
        sway: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
        alpha: 0.72 + Math.random() * 0.22
      });
    }
    if (!animRunning) {
      animRunning = true;
      requestAnimationFrame(drawPetals);
    }
  }

  function drawPetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach((p) => {
      p.sway += 0.03;
      p.x += p.vx + Math.sin(p.sway) * 0.55;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    petals = petals.filter((p) => p.y < canvas.height + 24);
    if (petals.length > 0) {
      requestAnimationFrame(drawPetals);
    } else {
      animRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ---------- 1. Isi Layar Pembuka ---------- */
  document.title = fill(C.heroTitle);
  $("heroTitle").textContent = fill(C.heroTitle);
  $("heroSubtitle").textContent = fill(C.heroSubtitle);
  $("startBtn").textContent = C.heroButton || "Buka surat";

  if (C.birthdayDate) {
    $("heroDate").textContent = C.birthdayDate;
    $("heroDate").classList.remove("hidden");
    $("letterDate").textContent = C.birthdayDate;
    $("letterDate").classList.remove("hidden");
    $("voucherDate").textContent = C.birthdayDate;
    $("voucherDate").classList.remove("hidden");
  }

  const quoteTextValue = fill(C.quoteText).trim();
  const hasQuoteStage = Boolean(quoteTextValue);
  if (hasQuoteStage) {
    $("quoteText").textContent = quoteTextValue;
    $("toLetterBtn").textContent = C.quoteButton || "Buka surat";
  } else {
    const quoteDot = document.querySelector('#chapterNav .dot[data-step="quoteScreen"]');
    if (quoteDot) quoteDot.classList.add("hidden");
  }

  $("startBtn").addEventListener("click", () => {
    startMusic();
    showStage(hasQuoteStage ? "quoteScreen" : "letterScreen");
  });

  $("toLetterBtn").addEventListener("click", () => {
    showStage("letterScreen");
  });

  /* ---------- 3. Amplop & Surat ---------- */
  $("envelopeLabel").textContent = fill(C.envelopeLabel);
  $("envelopeButtonText").textContent = C.envelopeButton || "Buka segel surat";

  const letterParagraphs = fill(C.letter)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const letterBodyEl = $("letterBody");
  letterBodyEl.innerHTML = "";
  letterParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBodyEl.appendChild(p);
  });
  $("letterSign").textContent = C.from;

  let letterOpened = false;
  function openLetter() {
    if (letterOpened) return;
    letterOpened = true;
    $("envelope").classList.add("opening");
    setTimeout(() => {
      $("envelopeStage").classList.add("hidden");
      $("letterSheet").classList.remove("hidden");
    }, prefersReducedMotion ? 0 : 420);
  }

  $("openSealBtn").addEventListener("click", openLetter);

  $("toCakeBtn").addEventListener("click", () => {
    syncCakeNextButton();
    showStage("cakeScreen");
  });

  /* ---------- 3. Momen Tiup Lilin ---------- */
  $("cakeTitle").textContent = fill(C.cakeTitle);
  $("cakePrompt").textContent = fill(C.cakePrompt);

  let candleBlown = false;
  $("cakeBtn").addEventListener("click", () => {
    if (candleBlown) return;
    candleBlown = true;
    $("cakeStage").classList.add("blown");
    $("cakeBtn").setAttribute("aria-label", "Lilin sudah ditiup");
    $("cakeTitle").textContent = fill(C.cakeAfterTitle);
    $("cakePrompt").classList.add("hidden");
    $("cakeAfterNote").textContent = fill(C.cakeAfterNote);
    $("cakeAfterNote").classList.remove("hidden");
    syncCakeNextButton();
    $("cakeActions").classList.remove("hidden");
    releasePetals(52);
  });

  $("toQuizBtn").addEventListener("click", () => {
    if (lastGift) {
      showGiftResult(lastGift, false);
      return;
    }
    quizMode = "initial";
    startQuiz();
  });

  /* ---------- 4. Kuis Penentu Hadiah (6 Kategori) ---------- */
  const Q = C.giftQuiz;
  const QUIZ_STORAGE_KEY = "web_ulang_tahun_quiz_v1";
  const MAX_RETAKES = Number.isInteger(Q.maxRetakes) && Q.maxRetakes >= 0 ? Q.maxRetakes : 3;

  function loadQuizState() {
    try {
      const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
      if (!raw) return { retakesUsed: 0, lastGift: null };
      const parsed = JSON.parse(raw);
      const count = Number.isInteger(parsed.retakesUsed) && parsed.retakesUsed >= 0
        ? Math.min(parsed.retakesUsed, MAX_RETAKES)
        : 0;
      const gift = typeof parsed.lastGift === "string" && Q.results[parsed.lastGift]
        ? parsed.lastGift
        : null;
      return { retakesUsed: count, lastGift: gift };
    } catch {
      return { retakesUsed: 0, lastGift: null };
    }
  }

  function saveQuizState() {
    try {
      window.localStorage.setItem(
        QUIZ_STORAGE_KEY,
        JSON.stringify({ retakesUsed, lastGift })
      );
    } catch {
      // Abaikan jika browser membatasi akses penyimpanan lokal.
    }
  }

  const savedState = loadQuizState();
  let retakesUsed = savedState.retakesUsed;
  let lastGift = savedState.lastGift;
  let quizMode = "initial";
  let currentQ = 0;
  let answers = [];
  let advancing = false;

  function syncCakeNextButton() {
    $("toQuizBtn").textContent = lastGift
      ? "Lihat kartu hadiah"
      : (C.cakeNextButton || "Mulai jawab");
  }
  syncCakeNextButton();

  function startQuiz() {
    currentQ = 0;
    answers = new Array(Q.questions.length).fill(null);
    advancing = false;
    $("quizIntro").textContent = fill(Q.intro);
    showStage("quizScreen");
    renderQuestion();
  }

  function renderQuestion() {
    const total = Q.questions.length;
    const item = Q.questions[currentQ];

    $("quizCounter").textContent = `Pertanyaan ${currentQ + 1} dari ${total}`;
    $("quizProgressFill").style.width = `${((currentQ + 1) / total) * 100}%`;
    $("quizBackBtn").classList.toggle("hidden", currentQ === 0);
    $("quizIntro").classList.toggle("hidden", currentQ > 0);
    $("quizQuestion").textContent = item.q;

    const container = $("quizOptions");
    container.innerHTML = "";

    item.options.forEach((opt, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      if (answers[currentQ] === index) {
        btn.classList.add("selected");
      }
      btn.textContent = opt.text;
      btn.addEventListener("click", () => selectOption(index, btn));
      container.appendChild(btn);
    });
  }

  function selectOption(index, clickedBtn) {
    if (advancing) return;
    advancing = true;
    answers[currentQ] = index;

    document.querySelectorAll("#quizOptions .quiz-opt").forEach((b) => {
      b.classList.toggle("selected", b === clickedBtn);
    });

    setTimeout(() => {
      advancing = false;
      if (currentQ < Q.questions.length - 1) {
        currentQ += 1;
        renderQuestion();
      } else {
        const winKey = calculateWinner();
        if (quizMode === "retake") {
          retakesUsed = Math.min(MAX_RETAKES, retakesUsed + 1);
        }
        lastGift = winKey;
        saveQuizState();
        showGiftResult(winKey, true);
      }
    }, prefersReducedMotion ? 0 : 220);
  }

  $("quizBackBtn").addEventListener("click", () => {
    if (advancing || currentQ === 0) return;
    currentQ -= 1;
    renderQuestion();
  });

  function calculateWinner() {
    const categories = Object.keys(Q.results);
    const scores = {};
    categories.forEach((cat) => {
      scores[cat] = 0;
    });

    answers.forEach((optIdx, qIdx) => {
      if (optIdx === null || optIdx === undefined) return;
      const opt = Q.questions[qIdx].options[optIdx];
      if (!opt || !opt.weights) return;
      Object.entries(opt.weights).forEach(([cat, pts]) => {
        if (scores[cat] !== undefined) {
          scores[cat] += pts;
        }
      });
    });

    const highest = Math.max(...categories.map((cat) => scores[cat]));
    const tied = categories.filter((cat) => scores[cat] === highest);

    if (tied.length === 1) return tied[0];

    // Penentu seri: utamakan kategori dari jawaban Pertanyaan 1 (kebutuhan paling terasa saat ini).
    const firstOpt = Q.questions[0] && Q.questions[0].options[answers[0]];
    if (firstOpt && firstOpt.weights) {
      const preferred = tied.find((cat) => firstOpt.weights[cat] > 0);
      if (preferred) return preferred;
    }

    return tied[0];
  }

  /* ---------- 5. Kartu Hadiah ---------- */
  function showGiftResult(winKey, shouldCelebrate = true) {
    const resolvedKey = winKey && Q.results[winKey]
      ? winKey
      : (lastGift && Q.results[lastGift] ? lastGift : calculateWinner());
    const gift = Q.results[resolvedKey];

    $("giftEmblem").innerHTML = GIFT_ICONS[resolvedKey] || GIFT_ICONS.baju;
    $("giftTitle").textContent = gift.title;
    $("giftDesc").textContent = fill(gift.desc);
    $("voucherTo").textContent = C.name;
    $("voucherFrom").textContent = C.from;

    const remaining = Math.max(0, MAX_RETAKES - retakesUsed);
    const claimNoteEl = $("claimNote");
    const retakeNoteEl = $("retakeNote");
    const retakeBtn = $("retakeQuizBtn");

    if (remaining > 0) {
      claimNoteEl.textContent = Q.claimNote || "Screenshot kartu hadiah ini lalu kirim ke aku untuk klaim ya.";
      claimNoteEl.classList.remove("hidden");
      retakeNoteEl.textContent = fill(Q.retakeInfoText || "").replace(/\{sisa\}/g, String(remaining));
      retakeNoteEl.classList.toggle("hidden", !retakeNoteEl.textContent);
      retakeNoteEl.classList.remove("is-locked");
      retakeBtn.classList.remove("hidden");
      retakeBtn.disabled = false;
    } else {
      claimNoteEl.classList.add("hidden");
      retakeNoteEl.textContent = fill(Q.retakeExhaustedText || "");
      retakeNoteEl.classList.toggle("hidden", !retakeNoteEl.textContent);
      retakeNoteEl.classList.add("is-locked");
      retakeBtn.classList.add("hidden");
      retakeBtn.disabled = true;
    }

    const claimBtn = $("claimBtn");
    if (Q.whatsapp && digits(Q.whatsapp)) {
      const msg = `Aku sudah selesai buka halaman ulang tahunnya. Hadiah pilihanku: ${gift.title}`;
      claimBtn.href = `https://wa.me/${digits(Q.whatsapp)}?text=${encodeURIComponent(msg)}`;
      claimBtn.textContent = Q.claimText || "Kirim hasil ke WhatsApp";
      claimBtn.classList.remove("hidden");
    } else {
      claimBtn.classList.add("hidden");
    }

    showStage("resultScreen");
    if (shouldCelebrate) {
      releasePetals(42);
    }
  }

  $("rereadLetterBtn").addEventListener("click", () => {
    letterOpened = true;
    $("envelopeStage").classList.add("hidden");
    $("letterSheet").classList.remove("hidden");
    showStage("letterScreen");
  });

  $("retakeQuizBtn").addEventListener("click", () => {
    if (retakesUsed >= MAX_RETAKES) return;
    quizMode = "retake";
    startQuiz();
  });
})();
