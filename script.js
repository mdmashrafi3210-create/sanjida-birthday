const messages = [
  "আজকের দিনটি শুধুই সঞ্জিদার! 🎉",
  "অনেক অনেক ভালোবাসা আর শুভকামনা রইল ✨",
  "স্বপ্নগুলো সত্যি হোক তোমার 💖"
];

const typedEl = document.getElementById("typedMessage");
let msgIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentMsg = messages[msgIndex];

  if (!isDeleting) {
    typedEl.textContent = currentMsg.slice(0, ++charIndex);
    if (charIndex === currentMsg.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1600);
      return;
    }
  } else {
    typedEl.textContent = currentMsg.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      msgIndex = (msgIndex + 1) % messages.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 45 : 85);
}

typeEffect();

const balloonsContainer = document.getElementById("balloons");
const balloonColors = ["#ff7675", "#ffeaa7", "#55efc4", "#74b9ff", "#a29bfe", "#fd79a8"];

function createBalloons(count = 16) {
  for (let i = 0; i < count; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.left = `${Math.random() * 95}%`;
    balloon.style.background = balloonColors[i % balloonColors.length];
    const duration = 7 + Math.random() * 6;
    const delay = Math.random() * 5;
    balloon.style.animationDuration = `${duration}s`;
    balloon.style.animationDelay = `${delay}s`;
    balloonsContainer.appendChild(balloon);
  }
}

createBalloons();

const canvas = document.getElementById("celebrationCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let confettiPieces = [];
const confettiColors = ["#ffeaa7", "#ff7675", "#55efc4", "#74b9ff", "#fd79a8", "#ffffff"];

function spawnConfetti(amount = 90) {
  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 6 + Math.random() * 7,
      h: 10 + Math.random() * 10,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: 2 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.15
    });
  }
}

function updateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces = confettiPieces.filter((p) => p.y < canvas.height + 30);

  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.vAngle;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }

  requestAnimationFrame(updateConfetti);
}

spawnConfetti(110);
updateConfetti();

document.getElementById("celebrateBtn").addEventListener("click", () => {
  spawnConfetti(120);
});

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
let isPlaying = false;

musicBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await bgMusic.play();
      musicBtn.textContent = "⏸️ মিউজিক বন্ধ করো";
      isPlaying = true;
    } else {
      bgMusic.pause();
      musicBtn.textContent = "🎵 মিউজিক চালু করো";
      isPlaying = false;
    }
  } catch (err) {
    alert("ফোল্ডারে 'music.mp3' ফাইলটি যুক্ত করলে গান বাজবে!");
  }
});
