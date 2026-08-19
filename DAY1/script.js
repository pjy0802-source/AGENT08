const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
const btn = document.getElementById("celebrate-btn");
const message = document.getElementById("message");

let confettiPieces = [];
let animationId = null;

const colors = ["#f472b6", "#fb923c", "#facc15", "#4ade80", "#38bdf8", "#a78bfa"];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createConfetti(count) {
  const pieces = [];
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: -2 + Math.random() * 4,
      rotation: Math.random() * 360,
      rotationSpeed: -8 + Math.random() * 16,
      shape: Math.random() > 0.5 ? "rect" : "circle",
    });
  }
  return pieces;
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces.forEach((p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;

    if (p.shape === "rect") {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  });
}

function updateConfetti() {
  confettiPieces.forEach((p) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;
  });

  confettiPieces = confettiPieces.filter((p) => p.y < canvas.height + 30);
}

function animate() {
  updateConfetti();
  drawConfetti();

  if (confettiPieces.length > 0) {
    animationId = requestAnimationFrame(animate);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    animationId = null;
  }
}

function celebrate() {
  confettiPieces = confettiPieces.concat(createConfetti(150));

  message.classList.remove("show");
  void message.offsetWidth;
  message.classList.add("show");

  if (!animationId) {
    animate();
  }
}

btn.addEventListener("click", celebrate);
