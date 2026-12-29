const CONFIG = {
  friendName: "Esha",
  eyebrow: "A LITTLE SOMETHING FOR EISHA RANA",
  introHeading: "It's Your Special Day",
  introSub1: "Today isn't just another day...",
  introSub2: "It's a day worth celebrating because you exist.",
  catImage: "./assets/cat.png",
  balloons: [
    { label: "Love", style: "is-heart", wish: "May Allah bless you always. ❤️" },
    { label: "Love", style: "is-heart", wish: "May all dreams come true. 🌸" },
    { label: "Love", style: "is-heart", wish: "May happiness follow you forever. 🤍" },
    { label: "Love", style: "is-heart", wish: "May Allah grant endless blessings. Ameen! 🥰" }
  ],
  memories: [
    { src: "./assets/photo1.jpg", caption: "Jahan se sab kuch aur behtar lagne laga." },
    { src: "./assets/photo2.jpg", caption: "Woh din jab hum bina wajah hi bohot hanse." },
    { src: "./assets/photo3.jpg", caption: "Har tough waqt mein tumhara saath." },
    { src: "./assets/photo4.jpg", caption: "Aaj ka din sirf tumhare naam." }
  ],
  letterTitle: "Happy Birthday My Cute Baby 🥰✨",
  letterBody:
    "Tumhari dosti ne meri life mein bohot sukoon aur rang bhare hain. Dua hai ke yeh naya saal tumhare liye sehat, kamyabi aur un saari khushiyon ka sabab bane jin ki tum haqdar ho. Hamesha aise hi muskurate rehna.",
  letterSign: "— Ap ki jan 🥰✨_Mian Bilal Shahid"
};

const screens = [...document.querySelectorAll(".screen")];
const stepStrip = document.getElementById("stepStrip");
const bgMusic = document.getElementById("bgMusic");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioLabel = document.getElementById("audioLabel");

let currentStep = 0;
let poppedCount = 0;
let photoIndex = 0;

// Hydrate intro & letter
document.getElementById("eyebrowText").textContent = CONFIG.eyebrow;
document.getElementById("introHeading").textContent = CONFIG.introHeading;
document.getElementById("introSub1").textContent = CONFIG.introSub1;
document.getElementById("introSub2").textContent = CONFIG.introSub2;
document.getElementById("letterTitle").textContent = CONFIG.letterTitle;
document.getElementById("letterBody").textContent = CONFIG.letterBody;
document.getElementById("letterSign").textContent = CONFIG.letterSign;

// Optional cat image (falls back cleanly to SVG if missing)
const catBadge = document.querySelector(".cat-badge");
const catBadgeImg = document.getElementById("catBadgeImg");
catBadgeImg.onload = () => catBadge.classList.add("has-img");
catBadgeImg.onerror = () => catBadge.classList.remove("has-img");
catBadgeImg.src = CONFIG.catImage;

// Build top step pills 00 .. 07
const stepPills = screens.map((_, idx) => {
  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "step-pill";
  pill.textContent = String(idx).padStart(2, "0");
  pill.addEventListener("click", () => goToStep(idx));
  stepStrip.appendChild(pill);
  return pill;
});

function goToStep(step) {
  currentStep = Math.max(0, Math.min(screens.length - 1, step));
  screens.forEach((s, i) => s.classList.toggle("active", i === currentStep));
  stepPills.forEach((p, i) => p.classList.toggle("active", i === currentStep));
}
goToStep(0);

// Audio controls
function syncAudioUI() {
  const playing = bgMusic && !bgMusic.paused;
  audioToggleBtn.classList.toggle("playing", playing);
  audioLabel.textContent = playing ? "Music playing" : "Music paused";
}

if (bgMusic) {
  bgMusic.addEventListener("error", () => {
    audioLabel.textContent = "music.mp3 not found in ./assets/";
  });
  bgMusic.addEventListener("play", syncAudioUI);
  bgMusic.addEventListener("pause", syncAudioUI);
}

async function toggleMusic(forcePlay = false) {
  if (!bgMusic) return;
  try {
    if (forcePlay || bgMusic.paused) {
      await bgMusic.play();
    } else {
      bgMusic.pause();
    }
  } catch (_) {
    audioLabel.textContent = "Tap music button or check ./assets/music.mp3";
  }
  syncAudioUI();
}

document.getElementById("startBtn").addEventListener("click", async () => {
  await toggleMusic(true);
  goToStep(1);
});
audioToggleBtn.addEventListener("click", () => toggleMusic(false));

// 4 Heart Balloons
const balloonGrid = document.getElementById("balloonGrid");
const balloonStatus = document.getElementById("balloonStatus");
const toCandleBtn = document.getElementById("toCandleBtn");

CONFIG.balloons.forEach((item) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `balloon ${item.style}`;

  const shape = document.createElement("span");
  shape.className = "balloon-shape";
  shape.textContent = item.label;
  btn.appendChild(shape);

  btn.addEventListener("click", () => {
    if (btn.classList.contains("popped")) return;
    btn.classList.add("popped");
    shape.textContent = item.wish;
    poppedCount += 1;
    balloonStatus.textContent = `${poppedCount} / ${CONFIG.balloons.length} popped`;
    if (poppedCount === CONFIG.balloons.length) {
      toCandleBtn.disabled = false;
    }
  });

  balloonGrid.appendChild(btn);
});

// Candle
const flame = document.getElementById("flame");
const wishMsg = document.getElementById("wishMsg");
const toMemoriesBtn = document.getElementById("toMemoriesBtn");

document.getElementById("blowBtn").addEventListener("click", () => {
  flame.classList.add("out");
  wishMsg.textContent = "Wish lock ho gayi ✨ Ab next par click karein.";
  toMemoriesBtn.disabled = false;
});

// Memories with extension fallback
const memoryImg = document.getElementById("memoryImg");
const memoryCaption = document.getElementById("memoryCaption");
const photoCounter = document.getElementById("photoCounter");

function setImageWithFallback(baseSrc, captionText) {
  const cleanBase = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const candidates = [baseSrc, `${cleanBase}.png`, `${cleanBase}.jpeg`, `${cleanBase}.webp`];
  let i = 0;

  memoryImg.onerror = () => {
    i += 1;
    if (i < candidates.length) {
      memoryImg.src = candidates[i];
    } else {
      memoryImg.onerror = null;
      memoryCaption.textContent = `Image missing: ${baseSrc} (./assets/ check karein)`;
    }
  };
  memoryImg.onload = () => {
    memoryCaption.textContent = captionText;
  };
  memoryImg.src = candidates[0];
}

function renderPhoto() {
  const item = CONFIG.memories[photoIndex];
  memoryCaption.textContent = item.caption;
  photoCounter.textContent = `${photoIndex + 1} / ${CONFIG.memories.length}`;
  setImageWithFallback(item.src, item.caption);
}
renderPhoto();

document.getElementById("prevPhotoBtn").addEventListener("click", () => {
  photoIndex = (photoIndex - 1 + CONFIG.memories.length) % CONFIG.memories.length;
  renderPhoto();
});
document.getElementById("nextPhotoBtn").addEventListener("click", () => {
  photoIndex = (photoIndex + 1) % CONFIG.memories.length;
  renderPhoto();
});

// Interactive Envelope (Step 04)
const envelopeStage = document.getElementById("envelopeStage");
const envelopeBtn = document.getElementById("envelopeBtn");
const letterCard = document.getElementById("letterCard");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");
let envelopeTimer = null;

function resetEnvelope() {
  clearTimeout(envelopeTimer);
  envelopeBtn.classList.remove("opening");
  envelopeStage.classList.remove("is-hidden");
  letterCard.classList.add("hidden-letter");
}

envelopeBtn.addEventListener("click", () => {
  if (envelopeBtn.classList.contains("opening")) return;
  envelopeBtn.classList.add("opening");
  envelopeTimer = setTimeout(() => {
    envelopeStage.classList.add("is-hidden");
    letterCard.classList.remove("hidden-letter");
  }, 520);
});

closeEnvelopeBtn.addEventListener("click", resetEnvelope);

// Navigation
document.querySelectorAll(".prev-btn").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(currentStep - 1));
});
document.querySelectorAll(".next-btn").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(currentStep + 1));
});

// Replay
document.getElementById("replayBtn").addEventListener("click", () => {
  poppedCount = 0;
  photoIndex = 0;
  flame.classList.remove("out");
  wishMsg.textContent = "";
  toCandleBtn.disabled = true;
  toMemoriesBtn.disabled = true;
  balloonStatus.textContent = `0 / ${CONFIG.balloons.length} popped`;
  [...balloonGrid.children].forEach((btn) => {
    btn.classList.remove("popped");
    const shape = btn.querySelector(".balloon-shape");
    if (shape) shape.textContent = "Love";
  });
  resetEnvelope();
  renderPhoto();
  goToStep(0);
});

// Hand-tossed Red Rose Petals across all pages
function initRosePetals() {
  const layer = document.getElementById("rosePetalsLayer");
  if (!layer) return;

  const PETAL_COUNT = 26;
  const tossWaves = [
    { startMin: 8, startMax: 36, driftMin: 40, driftMax: 150, delayOffset: 0 },
    { startMin: 35, startMax: 68, driftMin: -130, driftMax: 95, delayOffset: 1.6 },
    { startMin: 64, startMax: 94, driftMin: -165, driftMax: -35, delayOffset: 3.1 }
  ];

  layer.innerHTML = "";

  for (let i = 0; i < PETAL_COUNT; i += 1) {
    const wave = tossWaves[i % tossWaves.length];
    const petal = document.createElement("span");
    petal.className = "rose-petal";

    const startX = wave.startMin + Math.random() * (wave.startMax - wave.startMin);
    const driftX = wave.driftMin + Math.random() * (wave.driftMax - wave.driftMin);
    const size = 14 + Math.random() * 12;
    const duration = 6.5 + Math.random() * 4.5;
    const delay = wave.delayOffset + Math.random() * 3.8;
    const rotStart = -55 + Math.random() * 110;
    const peakOpacity = (0.72 + Math.random() * 0.24).toFixed(2);

    petal.style.setProperty("--start-x", `${startX.toFixed(1)}%`);
    petal.style.setProperty("--drift-x", `${driftX.toFixed(0)}px`);
    petal.style.setProperty("--size", `${size.toFixed(0)}px`);
    petal.style.setProperty("--duration", `${duration.toFixed(1)}s`);
    petal.style.setProperty("--delay", `${delay.toFixed(1)}s`);
    petal.style.setProperty("--rot-start", `${rotStart.toFixed(0)}deg`);
    petal.style.setProperty("--peak-opacity", peakOpacity);

    layer.appendChild(petal);
  }
}
initRosePetals();