/* ═══════════════════════════════════════════════════════════════
   SwaraSadhana — UI Utilities
   Toast, modals, confetti, achievement animations, rewards
   ═══════════════════════════════════════════════════════════════ */

window.UI = (() => {
  'use strict';

  // ── Toast Notifications ────────────────────────────────────
  function toast(message, type = 'info', icon = null, duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = { success: '✅', error: '❌', info: 'ℹ️', gold: '⭐' };
    const el = document.createElement('div');
    el.className = `toast toast-${type} anim-fade-in-up`;
    el.innerHTML = `<span>${icon || icons[type] || ''}</span><span>${message}</span>`;
    container.appendChild(el);

    setTimeout(() => {
      el.style.animation = 'fadeIn 0.3s ease reverse both';
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  // ── Achievement Unlock Toast ───────────────────────────────
  function showAchievement(achievement) {
    const container = document.getElementById('achievement-toast');
    if (!container) return;

    const el = document.createElement('div');
    el.className = 'achievement-toast-item';
    el.innerHTML = `
      <div style="font-size:38px;animation:springIn 0.6s cubic-bezier(0.34,1.56,0.64,1)">${achievement.icon}</div>
      <div>
        <div style="font-size:11px;font-weight:700;color:var(--clr-gold);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:2px">🏆 Achievement Unlocked!</div>
        <div style="font-weight:700;font-size:15px;color:var(--clr-text-primary)">${achievement.name}</div>
        <div style="font-size:12px;color:var(--clr-text-secondary)">${achievement.desc}</div>
        <div style="font-size:11px;font-weight:700;color:var(--clr-gold);margin-top:4px">+${achievement.xp} XP</div>
      </div>
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4500);

    // Launch confetti
    launchConfetti(30);
  }

  // ── Full-Screen Reward Overlay ─────────────────────────────
  function showReward({ title, subtitle, icon, xp, confettiCount = 80 }) {
    const overlay = document.getElementById('reward-overlay');
    if (!overlay) return;

    overlay.innerHTML = `
      <div style="text-align:center;z-index:1">
        <div class="reward-badge-glow" style="font-size:100px;display:block;margin-bottom:20px">${icon}</div>
        <h1 class="gradient-text-gold" style="font-size:36px;margin-bottom:8px">${title}</h1>
        <p style="font-size:18px;color:var(--clr-text-secondary);margin-bottom:16px">${subtitle}</p>
        <div style="display:inline-flex;align-items:center;gap:8px;padding:10px 24px;background:rgba(245,158,11,0.15);border:1px solid var(--clr-gold);border-radius:999px;font-size:20px;font-weight:800;color:var(--clr-gold-lt)">
          ⭐ +${xp} XP
        </div>
        <div style="margin-top:32px">
          <button onclick="UI.closeReward()" class="btn btn-gold btn-lg">Continue ✨</button>
        </div>
      </div>
      <div id="reward-stars" style="position:absolute;inset:0;pointer-events:none;overflow:hidden"></div>
    `;
    overlay.classList.remove('hidden');
    overlay.style.animation = 'fadeIn 0.4s ease';

    // Floating stars
    const starsEl = overlay.querySelector('#reward-stars');
    for (let i = 0; i < 20; i++) {
      const star = document.createElement('div');
      star.textContent = ['⭐','✨','🌟','💫'][Math.floor(Math.random()*4)];
      star.style.cssText = `position:absolute;font-size:${20+Math.random()*30}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation:floatSlow ${3+Math.random()*4}s ease-in-out infinite;animation-delay:${Math.random()*2}s;opacity:0.6`;
      starsEl.appendChild(star);
    }

    launchConfetti(confettiCount);
  }

  function closeReward() {
    const overlay = document.getElementById('reward-overlay');
    if (overlay) {
      overlay.style.animation = 'fadeIn 0.3s ease reverse';
      setTimeout(() => overlay.classList.add('hidden'), 300);
    }
  }

  // ── Confetti ───────────────────────────────────────────────
  function launchConfetti(count = 60) {
    const container = document.getElementById('confetti-container');
    if (!container) return;

    const colors = ['#FF6B00','#7C3AED','#F59E0B','#06B6D4','#10B981','#EC4899','#EF4444','#A855F7'];
    const shapes = ['square','circle','triangle'];

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const piece = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const size = 6 + Math.random() * 10;

        piece.style.cssText = `
          position:absolute;
          left:${Math.random() * 100}%;
          top:-20px;
          width:${size}px;
          height:${size}px;
          background:${color};
          border-radius:${shape === 'circle' ? '50%' : shape === 'triangle' ? '0' : '2px'};
          transform:${shape === 'triangle' ? `rotate(${Math.random()*360}deg)` : ''};
          animation:confettiFall ${2+Math.random()*3}s ${Math.random()*0.5}s linear forwards;
        `;
        container.appendChild(piece);
        setTimeout(() => piece.remove(), 5500);
      }, Math.random() * 600);
    }
  }

  // ── Level Up Animation ─────────────────────────────────────
  function showLevelUp(newLevel) {
    showReward({
      title: `Level ${newLevel}!`,
      subtitle: 'You\'ve grown as a Carnatic musician!',
      icon: '⚡',
      xp: 0,
      confettiCount: 100,
    });
  }

  // ── Modal ──────────────────────────────────────────────────
  function modal({ title, content, buttons = [], onClose }) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button class="modal-close" id="modal-close-btn" aria-label="Close">✕</button>
        <h3 id="modal-title" style="margin-bottom:16px">${title}</h3>
        <div class="modal-body">${content}</div>
        ${buttons.length ? `<div class="flex gap-3 justify-end" style="margin-top:24px">${buttons.map(b => `<button class="btn ${b.class || 'btn-outline'}" onclick="${b.onclick}">${b.label}</button>`).join('')}</div>` : ''}
      </div>
    `;

    document.body.appendChild(backdrop);
    backdrop.querySelector('#modal-close-btn').addEventListener('click', () => closeModal(backdrop, onClose));
    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(backdrop, onClose); });

    return backdrop;
  }

  function closeModal(backdrop, onClose) {
    backdrop.style.animation = 'fadeIn 0.2s ease reverse';
    setTimeout(() => { backdrop.remove(); if (onClose) onClose(); }, 200);
  }

  // ── Notation Renderer ──────────────────────────────────────
  function renderNotation(container, swaras, lyrics = [], highlightIdx = -1) {
    if (!container) return;
    container.innerHTML = '';
    container.className = 'notation-row';

    swaras.forEach((swara, i) => {
      const box = document.createElement('div');
      box.className = `swara-box ${i === highlightIdx ? 'highlighted' : ''}`;
      box.dataset.index = i;

      const syllableEl = document.createElement('div');
      syllableEl.className = 'swara-syllable';
      syllableEl.textContent = swara;

      const lyricEl = document.createElement('div');
      lyricEl.className = 'swara-lyric';
      lyricEl.textContent = lyrics[i] || '';

      box.appendChild(syllableEl);
      box.appendChild(lyricEl);
      container.appendChild(box);

      // Add separator every 4 notes
      if ((i + 1) % 4 === 0 && i < swaras.length - 1) {
        const sep = document.createElement('div');
        sep.className = 'swara-separator';
        container.appendChild(sep);
      }
    });
  }

  function highlightNotationBeat(container, index) {
    if (!container) return;
    container.querySelectorAll('.swara-box').forEach((box, i) => {
      box.classList.toggle('highlighted', i === index);
    });
  }

  // ── XP Bar Update ──────────────────────────────────────────
  function updateXPBar(xp, level) {
    const xpData = SS.getXPForLevel(level);
    const progressInLevel = xp - xpData.current;
    const levelRange = xpData.next - xpData.current;
    const pct = Math.min(100, Math.round((progressInLevel / levelRange) * 100));

    document.querySelectorAll('.xp-bar-fill').forEach(el => {
      el.style.width = pct + '%';
    });
    document.querySelectorAll('.xp-level-badge').forEach(el => {
      el.textContent = level;
    });
    document.querySelectorAll('.xp-text').forEach(el => {
      el.textContent = `${xp} XP`;
    });
  }

  // ── Ripple Effect on Buttons ───────────────────────────────
  function addRipple(button) {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x - size/2}px;top:${y - size/2}px;`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  function initRipples() {
    document.querySelectorAll('.btn').forEach(addRipple);
  }

  // ── Chart Rendering (simple canvas-based) ─────────────────
  function renderBarChart(canvas, data, labels, color = '#7C3AED') {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const max = Math.max(...data, 1);
    const barW = (W - 20) / data.length - 4;
    const pad = 20;

    ctx.clearRect(0, 0, W, H);

    // Background grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i <= 4; i++) {
      const y = pad + (H - pad * 2) * (1 - i / 4);
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
    }

    data.forEach((val, i) => {
      const x = pad + i * (barW + 4);
      const barH = ((val / max) * (H - pad * 2));
      const y = H - pad - barH;

      // Gradient bar
      const grad = ctx.createLinearGradient(0, y, 0, H - pad);
      grad.addColorStop(0, color);
      grad.addColorStop(1, color + '44');
      ctx.fillStyle = grad;

      // Rounded top
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
      ctx.fill();

      // Label
      if (labels[i]) {
        ctx.fillStyle = 'rgba(168,157,192,0.8)';
        ctx.font = '10px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], x + barW / 2, H - 4);
      }
    });
  }

  function renderLineChart(canvas, data, color = '#FF6B00') {
    if (!canvas || data.length < 2) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const max = Math.max(...data, 1);
    const pad = 20;
    const stepX = (W - pad * 2) / (data.length - 1);

    ctx.clearRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    for (let i = 0; i <= 4; i++) {
      const y = pad + (H - pad * 2) * (1 - i / 4);
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
    }

    // Area fill
    ctx.beginPath();
    ctx.moveTo(pad, H - pad);
    data.forEach((val, i) => {
      const x = pad + i * stepX;
      const y = pad + (H - pad * 2) * (1 - val / max);
      ctx.lineTo(x, y);
    });
    ctx.lineTo(pad + (data.length - 1) * stepX, H - pad);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, color + '44');
    grad.addColorStop(1, color + '00');
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    data.forEach((val, i) => {
      const x = pad + i * stepX;
      const y = pad + (H - pad * 2) * (1 - val / max);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dots
    data.forEach((val, i) => {
      const x = pad + i * stepX;
      const y = pad + (H - pad * 2) * (1 - val / max);
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
  }

  function renderRadarChart(canvas, data, labels) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2;
    const r = Math.min(cx, cy) - 30;
    const n = data.length;

    ctx.clearRect(0, 0, W, H);

    // Web lines
    for (let ring = 1; ring <= 4; ring++) {
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
        const rr = r * ring / 4;
        const x = cx + rr * Math.cos(angle);
        const y = cy + rr * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.stroke();
    }

    // Spoke lines
    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.stroke();
    }

    // Data polygon
    ctx.beginPath();
    data.forEach((val, i) => {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
      const rr = r * (val / 100);
      const x = cx + rr * Math.cos(angle);
      const y = cy + rr * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, 'rgba(124,58,237,0.5)');
    grad.addColorStop(1, 'rgba(255,107,0,0.3)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(124,58,237,0.8)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Labels
    labels.forEach((label, i) => {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
      const x = cx + (r + 20) * Math.cos(angle);
      const y = cy + (r + 20) * Math.sin(angle);
      ctx.fillStyle = 'rgba(168,157,192,0.9)';
      ctx.font = 'bold 11px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x, y);
    });
  }

  // ── Animate Number Count-Up ────────────────────────────────
  function animateCounter(el, from, to, duration = 1000, suffix = '') {
    const start = performance.now();
    function update(now) {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3); // ease out cubic
      el.textContent = Math.round(from + (to - from) * ease) + suffix;
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ── Stagger animate children ───────────────────────────────
  function staggerIn(parent, childSelector = '*', delay = 80) {
    const children = parent.querySelectorAll(childSelector);
    children.forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(20px)';
      setTimeout(() => {
        child.style.transition = 'all 0.4s ease';
        child.style.opacity = '1';
        child.style.transform = 'translateY(0)';
      }, i * delay);
    });
  }

  return {
    toast, showAchievement, showReward, closeReward,
    launchConfetti, showLevelUp,
    modal, closeModal,
    renderNotation, highlightNotationBeat,
    updateXPBar,
    addRipple, initRipples,
    renderBarChart, renderLineChart, renderRadarChart,
    animateCounter, staggerIn,
  };
})();
