/* =========================================================
   Interactive Birthday Greeting Card — Кроль (19.12.26)
   ========================================================= */

(() => {
  "use strict";

  const YOUTUBE_VIDEO_ID = "VDdLF1YubI0";

  // -------------------- DOM REFS --------------------
  const screens = {
    envelope: document.getElementById("screen-envelope"),
    gag: document.getElementById("screen-gag"),
    hub: document.getElementById("screen-hub"),
    photos: document.getElementById("screen-photos"),
    song: document.getElementById("screen-song"),
    letter: document.getElementById("screen-letter"),
    finale: document.getElementById("screen-finale"),
  };

  const envelopeBtn = document.getElementById("envelope-btn");
  const envelopeEl = document.getElementById("envelope");

  const gagSticker = document.getElementById("gag-sticker");
  const gagHeading = document.getElementById("gag-heading");
  const gagSubtitle = document.getElementById("gag-subtitle");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");

  const giftCards = document.querySelectorAll(".gift-card");
  const hubProgress = document.getElementById("hub-progress");
  const btnToFinale = document.getElementById("btn-to-finale");
  const btnSkipFinale = document.getElementById("btn-skip-finale");

  const songAudio = document.getElementById("song-audio");
  const vinylDisc = document.getElementById("vinyl-disc");
  const eqBars = document.getElementById("eq-bars");
  const audioSeek = document.getElementById("audio-seek");
  const timeCurrent = document.getElementById("time-current");
  const timeDuration = document.getElementById("time-duration");
  const btnPlay = document.getElementById("btn-play");
  const btnReplay = document.getElementById("btn-replay");
  const btnHeart = document.getElementById("btn-heart");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");

  const cakeWrap = document.getElementById("cake-wrap");
  const finaleHeading = document.getElementById("finale-heading");
  const finaleSubtitle = document.getElementById("finale-subtitle");
  const btnBlow = document.getElementById("btn-blow");
  const finalePostActions = document.getElementById("finale-post-actions");
  const btnRestart = document.getElementById("btn-restart");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  // -------------------- STATE --------------------
  let currentScreen = "envelope";
  let noClicks = 0;
  const openedGifts = new Set();
  let isPlaying = false;

  // -------------------- BACKGROUND SPARKLES --------------------
  function initSparkles() {
    const container = document.getElementById("bg-sparkles");
    const colors = ["#F8A5BE", "#FAD2DF", "#FFE082", "#C9B1F6", "#A7E3C1", "#F48AA8"];
    const glyphs = ["✦", "♥", "✧", "⋆"];

    for (let i = 0; i < 34; i++) {
      const dot = document.createElement("span");
      dot.className = "bg-dot";
      const size = 4 + Math.random() * 8;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--dur", `${4.5 + Math.random() * 5}s`);
      dot.style.animationDelay = `${-Math.random() * 6}s`;
      container.appendChild(dot);
    }

    for (let i = 0; i < 16; i++) {
      const g = document.createElement("span");
      g.className = "bg-glyph";
      g.textContent = glyphs[i % glyphs.length];
      g.style.fontSize = `${10 + Math.random() * 10}px`;
      g.style.color = colors[i % colors.length];
      g.style.left = `${Math.random() * 96 + 2}%`;
      g.style.top = `${Math.random() * 92 + 4}%`;
      g.style.setProperty("--dur", `${5 + Math.random() * 5}s`);
      g.style.animationDelay = `${-Math.random() * 6}s`;
      container.appendChild(g);
    }
  }

  // -------------------- NAVIGATION --------------------
  function showScreen(name) {
    if (currentScreen === "song" && name !== "song") {
      pauseSong();
    }
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
    currentScreen = name;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------- SCREEN 1: ENVELOPE --------------------
  let envelopeOpening = false;
  function openEnvelope() {
    if (envelopeOpening) return;
    envelopeOpening = true;
    envelopeEl.classList.add("opening");
    launchConfetti(42);
    setTimeout(() => {
      showScreen("gag");
    }, 900);
  }

  envelopeBtn.addEventListener("click", openEnvelope);
  envelopeBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  // -------------------- SCREEN 2: GAG BUTTONS --------------------
  const noStages = [
    { subtitle: "Ну пожааалуйста, Кроль...", yesScale: 1.24, noScale: 0.88, sticker: "stickers/pt_no1.png" },
    { subtitle: "Ты точно уверена? Там сюрприз!", yesScale: 1.5, noScale: 0.75, sticker: "stickers/pt_no2.png" },
    { subtitle: "Эй, не нажимай туда", yesScale: 1.82, noScale: 0.62, sticker: "stickers/pt_no3.png" },
    { subtitle: "Последний шанс подумать...", yesScale: 2.15, noScale: 0.48, sticker: "stickers/pt_no4.png" },
  ];

  // Preload sad/grumpy Pusheen stickers for instant switching on "НЕТ"
  noStages.forEach((s) => {
    const img = new Image();
    img.src = s.sticker;
  });

  function setGagSticker(src) {
    gagSticker.src = src;
    gagSticker.classList.remove("sticker-pop");
    void gagSticker.offsetWidth;
    gagSticker.classList.add("sticker-pop");
  }

  btnNo.addEventListener("click", () => {
    noClicks += 1;
    if (noClicks <= noStages.length) {
      const stage = noStages[noClicks - 1];
      gagSubtitle.textContent = stage.subtitle;
      setGagSticker(stage.sticker);
      btnYes.style.fontSize = `${(1.15 * stage.yesScale).toFixed(2)}rem`;
      btnYes.style.padding = `${Math.round(15 * (1 + noClicks * 0.22))}px ${Math.round(38 * (1 + noClicks * 0.25))}px`;
      btnNo.style.transform = `scale(${stage.noScale})`;
      btnNo.style.opacity = `${Math.max(0.45, 1 - noClicks * 0.14)}`;
    } else {
      btnNo.classList.add("hidden");
      setGagSticker("stickers/pt_shy.png");
      gagSubtitle.textContent = "Хи-хи ♥";
      gagHeading.innerHTML = "Ну всё, теперь у тебя нет выбора";
      btnYes.style.fontSize = "2.2rem";
      btnYes.style.padding = "24px 68px";
      btnYes.classList.add("pulse-giant");
    }
  });

  btnYes.addEventListener("click", () => {
    launchConfetti(55);
    showScreen("hub");
  });

  // -------------------- SCREEN 3: GIFTS HUB --------------------
  function updateHubProgress() {
    const count = openedGifts.size;
    hubProgress.textContent =
      count === 3
        ? "Все подарки открыты! Остался финал ✨"
        : `Открыто ${count} из 3 подарков`;

    if (count === 3) {
      btnToFinale.classList.remove("hidden");
      btnSkipFinale.classList.add("hidden");
    }
  }

  giftCards.forEach((card) => {
    card.addEventListener("click", () => {
      const gift = card.dataset.gift;
      openedGifts.add(gift);
      card.classList.add("opened");
      updateHubProgress();
      showScreen(gift);
    });
  });

  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      showScreen(btn.dataset.back);
    });
  });

  btnToFinale.addEventListener("click", () => showScreen("finale"));
  btnSkipFinale.addEventListener("click", () => showScreen("finale"));

  // -------------------- SCREEN 4: PHOTO LIGHTBOX --------------------
  document.querySelectorAll("[data-full]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.dataset.full;
      lightbox.classList.remove("hidden");
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });

  // -------------------- SCREEN 5: VINYL + HTML5 AUDIO PLAYER --------------------
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function setPlayingUI(playing) {
    isPlaying = playing;
    vinylDisc.classList.toggle("spinning", playing);
    eqBars.classList.toggle("playing", playing);
    iconPlay.classList.toggle("hidden", playing);
    iconPause.classList.toggle("hidden", !playing);
  }

  function pauseSong() {
    if (songAudio && !songAudio.paused) {
      songAudio.pause();
    }
    setPlayingUI(false);
  }

  songAudio.addEventListener("loadedmetadata", () => {
    timeDuration.textContent = formatTime(songAudio.duration);
  });

  songAudio.addEventListener("timeupdate", () => {
    if (songAudio.duration) {
      const pct = (songAudio.currentTime / songAudio.duration) * 100;
      audioSeek.value = pct;
      audioSeek.style.background = `linear-gradient(to right, #e85d75 ${pct}%, #f5d8e0 ${pct}%)`;
      timeCurrent.textContent = formatTime(songAudio.currentTime);
    }
  });

  songAudio.addEventListener("play", () => setPlayingUI(true));
  songAudio.addEventListener("pause", () => setPlayingUI(false));
  songAudio.addEventListener("ended", () => setPlayingUI(false));

  audioSeek.addEventListener("input", () => {
    if (songAudio.duration) {
      const pct = Number(audioSeek.value);
      songAudio.currentTime = (pct / 100) * songAudio.duration;
      audioSeek.style.background = `linear-gradient(to right, #e85d75 ${pct}%, #f5d8e0 ${pct}%)`;
      timeCurrent.textContent = formatTime(songAudio.currentTime);
    }
  });

  btnPlay.addEventListener("click", () => {
    if (songAudio.paused) {
      songAudio.play().catch(() => {});
    } else {
      songAudio.pause();
    }
  });

  btnReplay.addEventListener("click", () => {
    songAudio.currentTime = 0;
    songAudio.play().catch(() => {});
  });

  btnHeart.addEventListener("click", (e) => {
    btnHeart.classList.toggle("liked");
    const rect = btnHeart.getBoundingClientRect();
    for (let i = 0; i < 4; i++) {
      const h = document.createElement("span");
      h.className = "floating-heart";
      h.textContent = "♥";
      h.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 34}px`;
      h.style.top = `${rect.top}px`;
      h.style.animationDelay = `${i * 0.08}s`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }
  });

  // -------------------- SCREEN 7: FINALE CAKE --------------------
  btnBlow.addEventListener("click", () => {
    cakeWrap.classList.add("blown");
    btnBlow.classList.add("hidden");
    finaleHeading.textContent = "С 17-летием, Кроль! ✨";
    finaleSubtitle.textContent = "Пусть твоё желание обязательно сбудется ♥";

    launchConfetti(120);
    setTimeout(() => launchConfetti(80), 450);
    setTimeout(() => {
      finalePostActions.classList.remove("hidden");
    }, 900);
  });

  btnRestart.addEventListener("click", () => {
    // Reset envelope, gag, and cake for a clean replay
    envelopeOpening = false;
    envelopeEl.classList.remove("opening");

    noClicks = 0;
    gagSticker.src = "stickers/pt_shy.png";
    gagSticker.classList.remove("sticker-pop");
    gagSubtitle.textContent = "У меня для тебя кое-что есть";
    gagHeading.innerHTML = "Кроль, сегодня твой день.<br />Готова к сюрпризу?";
    btnYes.style.fontSize = "";
    btnYes.style.padding = "";
    btnYes.classList.remove("pulse-giant");
    btnNo.classList.remove("hidden");
    btnNo.style.transform = "";
    btnNo.style.opacity = "";

    cakeWrap.classList.remove("blown");
    btnBlow.classList.remove("hidden");
    finalePostActions.classList.add("hidden");
    finaleHeading.textContent = "Теперь нужно загадать желание";
    finaleSubtitle.textContent = "Задумай самое главное и задувай свечи";

    showScreen("envelope");
  });

  // -------------------- CONFETTI ENGINE --------------------
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 70) {
    const palette = ["#F06B87", "#F8A5BE", "#FFE082", "#7ED6A4", "#C9B1F6", "#FF9E7D"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * (0.25 + Math.random() * 0.2),
        vx: (Math.random() - 0.5) * 11,
        vy: -4 - Math.random() * 8,
        size: 6 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
        shape: Math.random() > 0.35 ? "rect" : "circle",
      });
    }
    if (!animId) tickConfetti();
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0.02 && p.y < canvas.height + 30);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 0.008;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(tickConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // -------------------- INIT --------------------
  initSparkles();
})();
