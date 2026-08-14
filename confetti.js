const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
const btn = document.getElementById('celebrateBtn');
const message = document.getElementById('message');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const COLORS = [
  '#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3',
  '#54a0ff', '#5f27cd', '#00d2d3', '#1dd1a1',
  '#ff9f43', '#c8d6e5', '#fd79a8', '#a29bfe'
];

const SHAPES = ['rect', 'circle', 'triangle'];

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(fromTop = false) {
    this.x = Math.random() * canvas.width;
    this.y = fromTop ? Math.random() * -200 : -20;
    this.size = Math.random() * 10 + 6;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    this.speedX = (Math.random() - 0.5) * 4;
    this.speedY = Math.random() * 4 + 2;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.2;
    this.opacity = 1;
    this.fadeStart = canvas.height * 0.75;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;

    if (this.y > this.fadeStart) {
      this.opacity = 1 - (this.y - this.fadeStart) / (canvas.height - this.fadeStart);
    }

    if (this.y > canvas.height + 20) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.opacity);
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = this.color;

    if (this.shape === 'rect') {
      ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
    } else if (this.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -this.size / 2);
      ctx.lineTo(this.size / 2, this.size / 2);
      ctx.lineTo(-this.size / 2, this.size / 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}

let particles = [];
let animationId = null;
let running = false;

function createBurst() {
  particles = Array.from({ length: 180 }, () => new Particle());
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });

  const alive = particles.some(p => p.opacity > 0);
  if (alive) {
    animationId = requestAnimationFrame(animate);
  } else {
    running = false;
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

btn.addEventListener('click', () => {
  message.classList.remove('hidden');

  if (animationId) cancelAnimationFrame(animationId);
  createBurst();
  running = true;
  animate();
});
