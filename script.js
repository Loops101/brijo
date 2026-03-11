/* ============================================================
   BRIDGET'S BIRTHDAY MICROSITE — script.js
   Handles: confetti · section reveal · music · particles · scroll
   ============================================================ */

'use strict';

/* ── DOM References ── */
const surpriseBtn = document.getElementById('surprise-btn');
const heroSection = document.getElementById('hero-section');
const surpriseSection = document.getElementById('surprise-section');
const confettiCanvas = document.getElementById('confetti-canvas');
const bgParticles = document.getElementById('bg-particles');
const birthdayAudio   = document.getElementById('birthday-audio');

/* ============================================================
   1. BACKGROUND PARTICLES
   ============================================================ */
(function initParticles() {
  const colors = [
    '#5eead4', '#14b8a6', '#0d9488', '#fef08a',
    '#eab308', '#ca8a04', '#d946ef', '#c026d3'
  ];
  const count = window.innerWidth < 600 ? 18 : 30;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.classList.add('particle');

    const size = Math.random() * 40 + 14;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 14 + 10;
    const delay = Math.random() * -20;

    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.left = left + '%';
    el.style.background = color;
    el.style.animationDuration = duration + 's';
    el.style.animationDelay = delay + 's';

    bgParticles.appendChild(el);
  }
})();

/* ============================================================
   2. CONFETTI ENGINE
   ============================================================ */
const confetti = (function () {
  const ctx = confettiCanvas.getContext('2d');
  let pieces = [];
  let animId = null;
  let running = false;

  const COLORS = [
    '#5eead4', '#14b8a6', '#0d9488', '#fef08a',
    '#eab308', '#ca8a04', '#d946ef', '#c026d3',
    '#fff', '#e2e8f0',
  ];
  const SHAPES = ['circle', 'rect', 'triangle'];

  function resize() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createPiece() {
    return {
      x: randomBetween(0, confettiCanvas.width),
      y: randomBetween(-60, -10),
      size: randomBetween(7, 16),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      vx: randomBetween(-3, 3),
      vy: randomBetween(2, 6),
      rotation: randomBetween(0, Math.PI * 2),
      spin: randomBetween(-0.12, 0.12),
      opacity: 1,
      life: 1,
    };
  }

  function drawPiece(p) {
    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -p.size / 2);
      ctx.lineTo(p.size / 2, p.size / 2);
      ctx.lineTo(-p.size / 2, p.size / 2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06; // gravity
      p.rotation += p.spin;
      // fade out near bottom
      if (p.y > confettiCanvas.height * 0.7) {
        p.opacity -= 0.012;
      }
      drawPiece(p);
    });

    // Remove dead pieces
    pieces = pieces.filter((p) => p.opacity > 0 && p.y < confettiCanvas.height + 40);

    if (pieces.length > 0 || running) {
      animId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      animId = null;
    }
  }

  function burst(totalPieces) {
    resize();
    running = true;

    // Spawn pieces in waves for a dramatic effect
    let spawned = 0;
    const batchSize = 25;
    const batches = Math.ceil(totalPieces / batchSize);
    let batch = 0;

    function spawnBatch() {
      const toSpawn = Math.min(batchSize, totalPieces - spawned);
      for (let i = 0; i < toSpawn; i++) {
        pieces.push(createPiece());
      }
      spawned += toSpawn;
      batch++;
      if (batch < batches) {
        setTimeout(spawnBatch, 150);
      } else {
        running = false;
      }
    }

    spawnBatch();
    if (!animId) tick();
  }

  window.addEventListener('resize', resize);
  resize();

  return { burst };
})();

/* ============================================================
   3. MUSIC CONTROL
   ============================================================ */

function fadeAudioIn() {
  let vol = 0;
  const step = setInterval(() => {
    vol = Math.min(vol + 0.04, 0.7);
    birthdayAudio.volume = vol;
    if (vol >= 0.7) clearInterval(step);
  }, 80);
}

/* ============================================================
   4. REVEAL SURPRISE SECTION
   ============================================================ */
function revealSurprise() {
  // 1. Disable button to prevent double-click
  surpriseBtn.disabled = true;
  surpriseBtn.style.opacity = '0.7';

  // **Start audio synchronously immediately on user gesture**
  if (birthdayAudio) {
    birthdayAudio.volume = 0;
    birthdayAudio
      .play()
      .then(() => {
        fadeAudioIn();
      })
      .catch((err) => {
        // Fallback or silent catch handled here
      });
  }

  // 2. Fire confetti 🎊
  confetti.burst(200);

  // 3. Add reveal classes to surprise items
  const revealEls = surpriseSection.querySelectorAll('.reveal-fade');
  revealEls.forEach((el) => el.classList.remove('revealed'));

  // 4. Show surprise section after brief delay
  setTimeout(() => {
    surpriseSection.style.display = 'flex';
    // Force reflow so transition triggers
    void surpriseSection.offsetWidth;
    surpriseSection.classList.add('visible');
    surpriseSection.removeAttribute('aria-hidden');

    // Smooth scroll to surprise section
    surpriseSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // 5. Staggered reveals
    setTimeout(() => {
      revealEls.forEach((el, i) => {
        setTimeout(() => el.classList.add('revealed'), i * 160);
      });
    }, 400);

  }, 300);
}

surpriseBtn.addEventListener('click', revealSurprise);

/* ============================================================
   5. SCROLL REVEAL (Intersection Observer)
   ============================================================ */
function initRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal-fade').forEach((el) => observer.observe(el));
}



/* ============================================================
   7. BUTTON RIPPLE EFFECT
   ============================================================ */
function addRipple(button, evt) {
  const existing = button.querySelector('.ripple');
  if (existing) existing.remove();

  const ripple = document.createElement('span');
  ripple.classList.add('ripple');

  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.5;
  const x = evt.clientX - rect.left - size / 2;
  const y = evt.clientY - rect.top - size / 2;

  Object.assign(ripple.style, {
    position: 'absolute',
    width: size + 'px',
    height: size + 'px',
    left: x + 'px',
    top: y + 'px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.35)',
    transform: 'scale(0)',
    animation: 'ripple-expand 0.6s linear',
    pointerEvents: 'none',
  });

  // inject ripple keyframe once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes ripple-expand {
        to { transform: scale(1); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  button.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

surpriseBtn.addEventListener('click', (e) => addRipple(surpriseBtn, e));

document.querySelectorAll('.btn-download, .btn-whatsapp').forEach((btn) => {
  btn.addEventListener('click', (e) => addRipple(btn, e));
});

/* ============================================================
   8. INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initRevealObserver();

  // Keyboard accessibility: allow Enter to trigger surprise
  surpriseBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      surpriseBtn.click();
    }
  });
});
