(() => {
  const STORAGE_KEY = 'shIntroSeen2027';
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
    [...text].forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = ch === ' ' ? 'sh-ch sh-ch-space' : 'sh-ch';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.setProperty('--i', idx);
      el.appendChild(span);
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
    }, 520);
    timers.push(cleanup);
  }

  function startCanvas(canvas, getPhase) {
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
      drops = Array.from({ length: cols }, () => Math.random() * -30);
      colTypes = Array.from({ length: cols }, (_, i) => (i < cols / 2 ? 'log' : 'it'));

      stars = Array.from({ length: 180 }, () => ({
        x: (Math.random() - 0.5) * width * 1.4,
        y: (Math.random() - 0.5) * height * 1.4,
        z: Math.random() * 1200 + 80,
        side: Math.random() < 0.5 ? 'log' : 'it'
      }));

      rings = Array.from({ length: 16 }, (_, i) => ({
        z: (i + 1) * 90,
        side: i % 2 === 0 ? 'log' : 'it'
      }));
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let warpSpeed = 0;
    let lastTime = performance.now();

    function frame(now) {
      if (!running) {
        window.removeEventListener('resize', resize);
        return;
      }
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;
      const phase = getPhase();

      // Background trail
      ctx.fillStyle = phase === 'warp' ? 'rgba(5, 10, 20, 0.28)' : 'rgba(5, 10, 20, 0.16)';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      if (phase === 'matrix') {
        // Subtle dual ambient glow (Logistique amber left, IT cyan right)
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
            ? (Math.random() > 0.85 ? '#ffd814' : 'rgba(245, 124, 0, 0.78)')
            : (Math.random() > 0.85 ? '#a8ffff' : 'rgba(0, 229, 255, 0.75)');
          ctx.fillText(token, x, y);

          if (y > height + 40 && Math.random() > 0.96) {
            drops[i] = Math.random() * -12;
          }
          drops[i] += (0.55 + (i % 3) * 0.14) * dt;
        }
      } else {
        // 3D Warp Tunnel phase: accelerate rings & luminous streaks toward camera
        warpSpeed = Math.min(warpSpeed + 2.4 * dt, 46);

        // Glowing concentric futuristic tunnel rings
        for (const ring of rings) {
          ring.z -= warpSpeed * dt * 1.15;
          if (ring.z < 18) ring.z = 1440;
          const scale = 380 / ring.z;
          const rx = Math.min(width * 0.95, 220 * scale);
          const ry = Math.min(height * 0.95, 145 * scale);
          const alpha = Math.max(0, Math.min(0.85, (1 - ring.z / 1440) * 1.1));

          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = ring.side === 'log'
            ? `rgba(245, 124, 0, ${alpha})`
            : `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = Math.max(1.2, scale * 1.8);
          ctx.stroke();
        }

        // Hyperspace star streaks
        for (const s of stars) {
          const prevZ = s.z;
          s.z -= warpSpeed * dt * 1.45;
          if (s.z <= 12) {
            s.x = (Math.random() - 0.5) * width * 1.4;
            s.y = (Math.random() - 0.5) * height * 1.4;
            s.z = 1200;
            continue;
          }
          const k = 320 / s.z;
          const pk = 320 / prevZ;
          const x = cx + s.x * k;
          const y = cy + s.y * k;
          const px = cx + s.x * pk;
          const py = cy + s.y * pk;
          const alpha = Math.min(1, (1 - s.z / 1200) * 1.3);

          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.strokeStyle = s.side === 'log'
            ? `rgba(255, 200, 60, ${alpha})`
            : `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = Math.max(1, (1 - s.z / 1200) * 3.2);
          ctx.stroke();
        }

        // Central portal light core
        const core = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(width, height) * 0.42);
        core.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
        core.addColorStop(0.35, 'rgba(0, 240, 255, 0.12)');
        core.addColorStop(0.7, 'rgba(245, 124, 0, 0.06)');
        core.addColorStop(1, 'rgba(5, 10, 20, 0)');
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

    overlay.hidden = false;
    overlay.classList.remove('is-sucking', 'is-warp', 'is-done');
    document.body.classList.add('sh-intro-pending');
    document.body.classList.remove('sh-entered');

    splitTitleLetters(title);
    startCanvas(canvas, () => phase);

    // Phase 2: suck letters into the center & launch 3D warp tunnel
    timers.push(setTimeout(() => {
      phase = 'warp';
      overlay.classList.add('is-sucking', 'is-warp');
    }, 1850));

    // Phase 3: arrive smoothly into the Amazon portfolio
    timers.push(setTimeout(() => {
      finishIntro(overlay);
    }, 3250));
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
