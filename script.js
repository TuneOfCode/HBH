// ═══════════════════════════════════════════════
// FLOATING HEARTS
// ═══════════════════════════════════════════════
const heartsBg = document.getElementById("hearts-bg");
const heartChars = ["❤️", "🌹", "💕", "💗", "💖", "✨", "🌸"];
for (let i = 0; i < 22; i++) {
  const h = document.createElement("div");
  h.className = "heart-float";
  h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = 8 + Math.random() * 14 + "s";
  h.style.animationDelay = Math.random() * 12 + "s";
  h.style.fontSize = 0.8 + Math.random() * 1.2 + "rem";
  heartsBg.appendChild(h);
}

// ═══════════════════════════════════════════════
// COUNTDOWN – time since today (birthday = today)
// ═══════════════════════════════════════════════
function updateCountdown() {
  const birthday = new Date();
  birthday.setHours(0, 0, 0, 0);
  const now = new Date("2026-03-19T00:00:00"); // For testing: fixed date to show 1 year
  const elapsed = Math.floor((now - birthday) / 1000);
  const days = Math.floor(elapsed / 86400);
  const hours = Math.floor((elapsed % 86400) / 3600);
  const mins = Math.floor((elapsed % 3600) / 60);
  const secs = elapsed % 60;
  document.getElementById("cd-days").textContent = String(days).padStart(
    2,
    "0",
  );
  document.getElementById("cd-hours").textContent = String(hours).padStart(
    2,
    "0",
  );
  document.getElementById("cd-mins").textContent = String(mins).padStart(
    2,
    "0",
  );
  document.getElementById("cd-secs").textContent = String(secs).padStart(
    2,
    "0",
  );
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ═══════════════════════════════════════════════
// FIREWORKS CANVAS
// ═══════════════════════════════════════════════
const canvas = document.getElementById("fireworks-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const particles = [];
const colors = [
  "#ff4466",
  "#ff6688",
  "#ffaa33",
  "#ffcc55",
  "#ff2244",
  "#ffffff",
  "#ff8866",
  "#ffdd88",
];

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function createFirework(x, y) {
  const count = Math.floor(randomRange(60, 100));
  for (let i = 0; i < count; i++) {
    const angle = ((Math.PI * 2) / count) * i + randomRange(-0.2, 0.2);
    const speed = randomRange(2, 7);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: randomRange(2, 4),
      decay: randomRange(0.012, 0.022),
      gravity: 0.08,
      trail: [],
    });
  }
}

function animateFireworks() {
  ctx.fillStyle = "rgba(26,0,5,0.18)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.trail.push({ x: p.x, y: p.y });
    if (p.trail.length > 5) p.trail.shift();

    // draw trail
    for (let t = 0; t < p.trail.length - 1; t++) {
      const ta = (t / p.trail.length) * p.alpha * 0.4;
      ctx.beginPath();
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = ta;
      ctx.lineWidth = p.size * 0.5;
      ctx.moveTo(p.trail[t].x, p.trail[t].y);
      ctx.lineTo(p.trail[t + 1].x, p.trail[t + 1].y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;

    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.98;
    p.alpha -= p.decay;

    if (p.alpha <= 0) particles.splice(i, 1);
  }

  requestAnimationFrame(animateFireworks);
}
animateFireworks();

// Auto-launch fireworks
function launchBurst() {
  const x = randomRange(canvas.width * 0.15, canvas.width * 0.85);
  const y = randomRange(canvas.height * 0.1, canvas.height * 0.55);
  createFirework(x, y);
}

// Initial burst sequence
setTimeout(() => launchBurst(), 300);
setTimeout(() => launchBurst(), 800);
setTimeout(() => launchBurst(), 1400);
setTimeout(() => launchBurst(), 2000);

// Periodic auto-launch
setInterval(() => {
  launchBurst();
  if (Math.random() > 0.5) setTimeout(launchBurst, 350);
}, 2800);

// Click to launch
document.addEventListener("click", (e) => {
  if (e.target.id === "music-btn") return;
  createFirework(e.clientX, e.clientY);
});

// ═══════════════════════════════════════════════
// MUSIC – Web Audio API: gentle birthday melody
// ═══════════════════════════════════════════════
let audioCtx = null;
let isPlaying = false;
let stopMusic = null;

function playBirthdayMelody(ctx) {
  // Happy Birthday melody: note frequencies + durations
  const bpm = 80;
  const beat = 60 / bpm;
  const notes = [
    // "Happy Birthday to you"
    [392, 0.5],
    [392, 0.5],
    [440, 1],
    [392, 1],
    [523, 1],
    [494, 2],
    // "Happy Birthday to you"
    [392, 0.5],
    [392, 0.5],
    [440, 1],
    [392, 1],
    [587, 1],
    [523, 2],
    // "Happy Birthday dear Beiu"
    [392, 0.5],
    [392, 0.5],
    [784, 1],
    [659, 1],
    [523, 1],
    [494, 1],
    [440, 2],
    // "Happy Birthday to you"
    [698, 0.5],
    [698, 0.5],
    [659, 1],
    [523, 1],
    [587, 1],
    [523, 2.5],
  ];

  let currentTime = ctx.currentTime + 0.3;
  const scheduledNodes = [];

  notes.forEach(([freq, dur]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, currentTime);

    // Add a second harmonic for warmth
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, currentTime);
    gain2.gain.setValueAtTime(0.04, currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, currentTime + dur * beat);
    osc2.start(currentTime);
    osc2.stop(currentTime + dur * beat);

    gain.gain.setValueAtTime(0.0001, currentTime);
    gain.gain.linearRampToValueAtTime(0.18, currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      currentTime + dur * beat * 0.95,
    );

    osc.start(currentTime);
    osc.stop(currentTime + dur * beat);
    scheduledNodes.push(osc, osc2);
    currentTime += dur * beat;
  });

  // Loop
  const totalTime = (currentTime - ctx.currentTime) * 1000;
  const loopTimeout = setTimeout(() => {
    if (isPlaying) playBirthdayMelody(ctx);
  }, totalTime);

  return () => {
    clearTimeout(loopTimeout);
    scheduledNodes.forEach((n) => {
      try {
        n.stop();
      } catch (e) {}
    });
  };
}

const musicBtn = document.getElementById("music-btn");
musicBtn.addEventListener("click", () => {
  if (!audioCtx)
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (isPlaying) {
    isPlaying = false;
    if (stopMusic) stopMusic();
    musicBtn.textContent = "🎵";
    musicBtn.classList.remove("playing");
  } else {
    isPlaying = true;
    stopMusic = playBirthdayMelody(audioCtx);
    musicBtn.textContent = "🎶";
    musicBtn.classList.add("playing");
  }
});

// Auto-play music after 1s (requires user gesture in most browsers, so try silently)
setTimeout(() => {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    isPlaying = true;
    stopMusic = playBirthdayMelody(audioCtx);
    musicBtn.textContent = "🎶";
    musicBtn.classList.add("playing");
  } catch (e) {
    /* needs user gesture */
  }
}, 1000);
