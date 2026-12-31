(() => {
  const STORAGE_KEY = 'shIntroSeen2027v2';
  const LOG_TOKENS = ['LEAN', '5S', 'KPI', 'FLUX', 'KANBAN', 'ERP', 'ISO9001', 'HACCP', 'STOCK', 'TRACK', '>>', '01'];
  const IT_TOKENS = ['API', 'SQL', 'VUE', 'REACT', 'N8N', 'DOCKER', 'RGPD', 'SSH', 'NODE', 'HTTP', '{}', '0x1F'];

  let rafId = null;
  let timers = [];
  let running = false;

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function splitTitleLetters(el) {
    const text = el.dataset.rawText || el.textContent.trim();
    el.dataset.rawText = text;
    el.innerHTML = '';
    const chars = [...text];
    const mid = (chars.length - 1) / 2;
    chars.forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = ch === ' ' ? 'sh-ch sh-ch-space' : 'sh-ch';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.setProperty('--i', idx);
      // Distance from center for staggered vortex pull
      const dist = Math.abs(idx - mid);
      span.style.setProperty('--pull-delay', `${(dist * 0.045).toFixed(3)}s`);
      span.style.setProperty('--spin', `${(idx < mid ? -1 : 1) * (120 + dist * 28)}deg`);
      el.appendChild(span);
    });
  }

  function computeLetterVortexVectors(el) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    el.querySelectorAll('.sh-ch').forEach((span) => {
      const r = span.getBoundingClientRect();
      const lx = r.left + r.width / 2;
      const ly = r.top + r.height / 2;
      span.style.setProperty('--dx', `${Math.round(cx - lx)}px`);
      span.style.setProperty('--dy', `${Math.round(cy - ly)}px`);
    });
  }

  function finishIntro(overlay) {
    if (!running && !document.body.classList.contains('sh-intro-pending')) return;
    running = false;
    clearTimers();
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
    overlay.classList.add('is-done');
    document.body.classList.remove('sh-intro-pending');
    document.body.classList.add('sh-entered');
    const cleanup = setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove('is-sucking', 'is-warp', 'is-done');
    }, 620);
    timers.push(cleanup);
  }

  function startCanvas(canvas, getPhase, getWarpElapsed) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let drops = [];
    let colTypes = [];
    const fontSize = 15;
    let stars = [];
    let rings = [];
    let flyWords = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(18, Math.floor(width / 24));
      drops = Array.from({ length: cols }, () => Math.random() * -28);
      colTypes = Array.from({ length: cols }, (_, i) => (i < cols / 2 ? 'log' : 'it'));

      stars = Array.from({ length: 240 }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: 90 + Math.random() * 520,
        z: Math.random() * 1400 + 60,
        side: Math.random() < 0.5 ? 'log' : 'it'
      }));

      rings = Array.from({ length: 22 }, (_, i) => ({
        z: (i + 1) * 72,
        side: i % 2 === 0 ? 'log' : 'it'
      }));

      flyWords = Array.from({ length: 18 }, (_, i) => {
        const isLog = i % 2 === 0;
        const pool = isLog ? LOG_TOKENS : IT_TOKENS;
        return {
          text: pool[i % pool.length],
          angle: (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.25,
          radius: 170 + Math.random() * 110,
          z: 220 + i * 75,
          side: isLog ? 'log' : 'it'
        };
      });
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let warpSpeed = 6;
    let roll = 0;
    let lastTime = performance.now();

    function drawOctagonRing(cx, cy, rx, ry, rot, sides) {
      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const a = rot + (i / sides) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    }

    function frame(now) {
      if (!running) {
        window.removeEventListener('resize', resize);
        return;
      }
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;
      const phase = getPhase();

      const cx = width / 2;
      const cy = height / 2;

      if (phase === 'matrix') {
        ctx.fillStyle = 'rgba(5, 10, 20, 0.17)';
        ctx.fillRect(0, 0, width, height);

        // Dual ambient glow (Logistique amber left, IT cyan right)
        const gradL = ctx.createRadialGradient(width * 0.22, cy, 10, width * 0.22, cy, width * 0.45);
        gradL.addColorStop(0, 'rgba(245, 124, 0, 0.05)');
        gradL.addColorStop(1, 'rgba(245, 124, 0, 0)');
        ctx.fillStyle = gradL;
        ctx.fillRect(0, 0, width, height);

        const gradR = ctx.createRadialGradient(width * 0.78, cy, 10, width * 0.78, cy, width * 0.45);
        gradR.addColorStop(0, 'rgba(0, 240, 255, 0.05)');
        gradR.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = gradR;
        ctx.fillRect(0, 0, width, height);

        ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
        for (let i = 0; i < cols; i++) {
          const isLog = colTypes[i] === 'log';
          const tokens = isLog ? LOG_TOKENS : IT_TOKENS;
          const token = tokens[Math.floor(Math.random() * tokens.length)];
          const x = i * (width / cols) + 6;
          const y = drops[i] * (fontSize + 6);

          ctx.fillStyle = isLog
            ? (Math.random() > 0.85 ? '#ffd814' : 'rgba(245, 124, 0, 0.82)')
            : (Math.random() > 0.85 ? '#a8ffff' : 'rgba(0, 229, 255, 0.78)');
          ctx.fillText(token, x, y);

          if (y > height + 40 && Math.random() > 0.96) {
            drops[i] = Math.random() * -12;
          }
          drops[i] += (0.58 + (i % 3) * 0.14) * dt;
        }
      } else {
        // Phase 2: Deep 3D immersive vortex tunnel pulling the viewer in
        const elapsed = getWarpElapsed(now); // 0 -> ~1850ms
        const progress = Math.min(1, elapsed / 1750);
        warpSpeed = 10 + Math.pow(progress, 1.55) * 62;
        roll += (0.011 + progress * 0.022) * dt;

        // Motion-blur dark trail
        ctx.fillStyle = 'rgba(4, 8, 18, 0.30)';
        ctx.fillRect(0, 0, width, height);

        const maxR = Math.hypot(width, height) * 0.65;
        const railCount = 16;

        // 1. Longitudinal tunnel rails converging into the vanishing point (gives physical forward suction)
        for (let i = 0; i < railCount; i++) {
          const a = roll + (i / railCount) * Math.PI * 2;
          const isLog = i % 2 === 0;
          const x1 = cx + Math.cos(a) * 18;
          const y1 = cy + Math.sin(a) * 18;
          const x2 = cx + Math.cos(a) * maxR;
          const y2 = cy + Math.sin(a) * maxR;

          const grad = ctx.createLinearGradient(x1, y1, x2, y2);
          if (isLog) {
            grad.addColorStop(0, 'rgba(255, 216, 20, 0.05)');
            grad.addColorStop(0.45, 'rgba(245, 124, 0, 0.35)');
            grad.addColorStop(1, 'rgba(245, 124, 0, 0.78)');
          } else {
            grad.addColorStop(0, 'rgba(168, 255, 255, 0.05)');
            grad.addColorStop(0.45, 'rgba(0, 229, 255, 0.35)');
            grad.addColorStop(1, 'rgba(0, 229, 255, 0.78)');
          }
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4 + progress * 1.4;
          ctx.stroke();
        }

        // 2. Deep 3D octagonal/circular tunnel wall rings rushing past the camera
        for (const ring of rings) {
          ring.z -= warpSpeed * dt * 1.25;
          if (ring.z < 16) ring.z = 1584;
          const scale = 420 / ring.z;
          const rx = Math.min(width * 1.35, 250 * scale);
          const ry = Math.min(height * 1.35, 185 * scale);
          const alpha = Math.max(0, Math.min(0.95, (1 - ring.z / 1584) * 1.25));

          drawOctagonRing(cx, cy, rx, ry, roll + ring.z * 0.0014, 12);
          ctx.strokeStyle = ring.side === 'log'
            ? `rgba(245, 124, 0, ${alpha})`
            : `rgba(0, 229, 255, ${alpha})`;
          ctx.lineWidth = Math.max(1.2, Math.min(7, scale * 2.2));
          ctx.stroke();
        }

        // 3. Hyperspace warp streaks spiraling slightly as you plunge forward
        for (const s of stars) {
          const prevZ = s.z;
          s.z -= warpSpeed * dt * 1.7;
          s.angle += 0.008 * dt;
          if (s.z <= 14) {
            s.angle = Math.random() * Math.PI * 2;
            s.radius = 90 + Math.random() * 520;
            s.z = 1400;
            continue;
          }
          const k = 340 / s.z;
          const pk = 340 / prevZ;
          const x = cx + Math.cos(s.angle + roll) * s.radius * k;
          const y = cy + Math.sin(s.angle + roll) * s.radius * k;
          const px = cx + Math.cos(s.angle + roll - 0.015) * s.radius * pk;
          const py = cy + Math.sin(s.angle + roll - 0.015) * s.radius * pk;
          const alpha = Math.min(1, (1 - s.z / 1400) * 1.4);

          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.strokeStyle = s.side === 'log'
            ? `rgba(255, 212, 70, ${alpha})`
            : `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = Math.max(1.1, (1 - s.z / 1400) * 3.8);
          ctx.stroke();
        }

        // 4. Data keywords (LEAN, ERP, API, SQL...) whipping past on the tunnel walls
        for (const w of flyWords) {
          w.z -= warpSpeed * dt * 1.35;
          if (w.z <= 40) {
            w.z = 1550;
          }
          const k = 380 / w.z;
          const wx = cx + Math.cos(w.angle + roll) * w.radius * k;
          const wy = cy + Math.sin(w.angle + roll) * w.radius * k;
          const size = Math.max(9, Math.min(42, 13 * k));
          const alpha = Math.max(0, Math.min(0.9, (1 - w.z / 1550) * 1.2));

          ctx.font = `700 ${size.toFixed(1)}px "JetBrains Mono", monospace`;
          ctx.fillStyle = w.side === 'log'
            ? `rgba(255, 216, 20, ${alpha})`
            : `rgba(120, 246, 255, ${alpha})`;
          ctx.fillText(w.text, wx, wy);
        }

        // 5. Portal light at the end of the tunnel expanding right before arrival
        const portalRadius = Math.min(width, height) * (0.18 + Math.pow(progress, 2.2) * 0.95);
        const portalAlpha = 0.25 + Math.pow(progress, 2.6) * 0.72;
        const core = ctx.createRadialGradient(cx, cy, 4, cx, cy, portalRadius);
        core.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, portalAlpha)})`);
        core.addColorStop(0.32, `rgba(0, 240, 255, ${portalAlpha * 0.48})`);
        core.addColorStop(0.68, `rgba(245, 124, 0, ${portalAlpha * 0.22})`);
        core.addColorStop(1, 'rgba(4, 8, 18, 0)');
        ctx.fillStyle = core;
        ctx.fillRect(0, 0, width, height);
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  function playIntro(force) {
    const overlay = document.getElementById('shIntro');
    const canvas = document.getElementById('introCanvas');
    const title = document.getElementById('introTitle');
    if (!overlay || !canvas || !title) {
      document.body.classList.remove('sh-intro-pending');
      document.body.classList.add('sh-entered');
      return;
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1'; } catch {}

    if (!force && (reducedMotion || alreadySeen)) {
      overlay.hidden = true;
      document.body.classList.remove('sh-intro-pending');
      document.body.classList.add('sh-entered');
      return;
    }

    clearTimers();
    running = true;
    let phase = 'matrix';
    let warpStart = 0;

    overlay.hidden = false;
    overlay.classList.remove('is-sucking', 'is-warp', 'is-done');
    document.body.classList.add('sh-intro-pending');
    document.body.classList.remove('sh-entered');

    splitTitleLetters(title);
    startCanvas(canvas, () => phase, (now) => (warpStart ? now - warpStart : 0));

    // Phase 2: pull every letter individually in a spiral into the vortex & plunge into the 3D tunnel
    timers.push(setTimeout(() => {
      computeLetterVortexVectors(title);
      phase = 'warp';
      warpStart = performance.now();
      overlay.classList.add('is-sucking', 'is-warp');
    }, 1650));

    // Phase 3: emerge from the tunnel directly onto the zooming-in Amazon portfolio
    timers.push(setTimeout(() => {
      finishIntro(overlay);
    }, 3450));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('shIntro');
    const skipBtn = document.getElementById('introSkip');
    const replayBtn = document.getElementById('replayIntroBtn');

    if (skipBtn && overlay) {
      skipBtn.addEventListener('click', () => finishIntro(overlay));
    }
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.id === 'introCanvas') finishIntro(overlay);
      });
    }
    document.addEventListener('keydown', (e) => {
      if (running && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        if (overlay) finishIntro(overlay);
      }
    });
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        playIntro(true);
      });
    }

    playIntro(false);
  });
})();
