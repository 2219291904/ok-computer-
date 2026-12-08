/* ==========================================================================
   OK, COMPUTER 动态背景引擎
   1. 隐约可见的立交桥交错高架弧线 + 长曝光车流涌动（暖白前灯 / 信号红尾灯 / 钴蓝快轨）
   2. 滚动页面时触发 010101 二进制代码流奔涌
   3. 桌面端极克制的指针 01 坐标微粒
   ========================================================================== */

export function createTrafficEngine(canvas, streamBadgeEl, streamCodeEl) {
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let enabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let scrollProgress = 0;
  let lastScrollY = window.scrollY;
  let scrollEnergy = 0;
  let scrollDir = 1;
  let badgeHideTimer = null;

  // 定义 5 条立交桥交错贝塞尔高架弧道（归一化坐标 0..1）
  const LANES = [
    { p0: [-0.08, 0.24], p1: [0.28, 0.06], p2: [0.68, 0.44], p3: [1.08, 0.18], dir: 1, color: '#E63946', glow: 'rgba(230,57,70,0.45)', count: 9 },
    { p0: [1.08, 0.34], p1: [0.72, 0.16], p2: [0.34, 0.52], p3: [-0.08, 0.38], dir: 1, color: '#1D4ED8', glow: 'rgba(29,78,216,0.42)', count: 8 },
    { p0: [-0.08, 0.72], p1: [0.32, 0.46], p2: [0.64, 0.86], p3: [1.08, 0.56], dir: 1, color: '#E63946', glow: 'rgba(230,57,70,0.42)', count: 10 },
    { p0: [1.08, 0.82], p1: [0.66, 0.60], p2: [0.26, 0.90], p3: [-0.08, 0.64], dir: 1, color: '#FFFFFF', glow: 'rgba(255,255,255,0.85)', count: 8 },
    { p0: [0.14, -0.06], p1: [0.44, 0.34], p2: [0.58, 0.66], p3: [0.86, 1.08], dir: 1, color: '#14191F', glow: 'rgba(20,25,31,0.28)', count: 6 }
  ];

  const vehicles = [];
  const binaryDrops = [];
  const cursorSparks = [];

  function cubicPoint(lane, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    const x =
      (uuu * lane.p0[0] + 3 * uu * t * lane.p1[0] + 3 * u * tt * lane.p2[0] + ttt * lane.p3[0]) * width;
    const y =
      (uuu * lane.p0[1] + 3 * uu * t * lane.p1[1] + 3 * u * tt * lane.p2[1] + ttt * lane.p3[1]) * height;
    return { x, y };
  }

  function initVehicles() {
    vehicles.length = 0;
    LANES.forEach((lane, laneIdx) => {
      for (let i = 0; i < lane.count; i++) {
        vehicles.push({
          laneIdx,
          t: Math.random(),
          speed: 0.00075 + Math.random() * 0.00125,
          size: 2.2 + Math.random() * 2.4,
          tailLen: 0.028 + Math.random() * 0.042,
          offset: (Math.random() - 0.5) * 14
        });
      }
    });
  }

  function spawnBinaryStream(intensity) {
    const count = Math.min(8, Math.max(2, Math.round(intensity * 0.35)));
    const fragments = ['010101', '10110', '001011', '01001', '110100', '0101'];
    for (let i = 0; i < count; i++) {
      // 更偏向左右两侧与中景空白处，不遮挡中央文字阅读
      const band = Math.random();
      let x;
      if (band < 0.36) {
        x = Math.random() * width * 0.22;
      } else if (band < 0.72) {
        x = width * 0.78 + Math.random() * width * 0.22;
      } else {
        x = Math.random() * width;
      }
      binaryDrops.push({
        x,
        y: scrollDir > 0 ? height * (0.2 + Math.random() * 0.85) : height * (Math.random() * 0.8),
        vy: (-scrollDir) * (2.4 + Math.random() * 4.2 + Math.min(6, intensity * 0.12)),
        text: fragments[Math.floor(Math.random() * fragments.length)],
        alpha: 0.34 + Math.random() * 0.36,
        color: Math.random() > 0.32 ? '#1D4ED8' : '#E63946',
        size: 11 + Math.floor(Math.random() * 4)
      });
    }
    if (binaryDrops.length > 90) {
      binaryDrops.splice(0, binaryDrops.length - 90);
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#E6EDF2';
    ctx.fillRect(0, 0, width, height);
  }

  function drawOverpassLanes() {
    ctx.save();
    LANES.forEach((lane, idx) => {
      const x0 = lane.p0[0] * width;
      const y0 = lane.p0[1] * height;
      const x1 = lane.p1[0] * width;
      const y1 = lane.p1[1] * height;
      const x2 = lane.p2[0] * width;
      const y2 = lane.p2[1] * height;
      const x3 = lane.p3[0] * width;
      const y3 = lane.p3[1] * height;

      // 隐约的高架路面柔带（OK Computer 封面雾面立交感）
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      ctx.lineWidth = idx === 4 ? 18 : 28;
      ctx.strokeStyle = 'rgba(130, 154, 178, 0.065)';
      ctx.stroke();

      // 车道中线虚线
      ctx.beginPath();
      ctx.setLineDash([8, 12]);
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(20, 25, 31, 0.09)';
      ctx.stroke();
      ctx.setLineDash([]);
    });
    ctx.restore();
  }

  function drawVehicles() {
    const speedBoost = 1 + scrollProgress * 0.75 + Math.min(2.2, scrollEnergy * 0.05);

    ctx.save();
    for (const v of vehicles) {
      const lane = LANES[v.laneIdx];
      v.t += v.speed * speedBoost;
      if (v.t > 1.08) v.t = -0.06;

      const headT = Math.max(0, Math.min(1, v.t));
      const tailT = Math.max(0, Math.min(1, v.t - v.tailLen * (1 + scrollEnergy * 0.02)));

      if (headT <= tailT) continue;

      const head = cubicPoint(lane, headT);
      const mid = cubicPoint(lane, (headT + tailT) * 0.5);
      const tail = cubicPoint(lane, tailT);

      const grad = ctx.createLinearGradient(tail.x, tail.y + v.offset, head.x, head.y + v.offset);
      grad.addColorStop(0, 'rgba(230, 237, 242, 0)');
      grad.addColorStop(0.55, lane.glow);
      grad.addColorStop(1, lane.color);

      ctx.beginPath();
      ctx.moveTo(tail.x, tail.y + v.offset);
      ctx.quadraticCurveTo(mid.x, mid.y + v.offset, head.x, head.y + v.offset);
      ctx.lineWidth = v.size;
      ctx.lineCap = 'round';
      ctx.strokeStyle = grad;
      ctx.stroke();

      // 车头高光点
      ctx.beginPath();
      ctx.arc(head.x, head.y + v.offset, v.size * 0.62, 0, Math.PI * 2);
      ctx.fillStyle = lane.color === '#FFFFFF' ? '#FFFFFF' : lane.color;
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBinaryStreams() {
    if (binaryDrops.length === 0) return;
    ctx.save();
    for (let i = binaryDrops.length - 1; i >= 0; i--) {
      const drop = binaryDrops[i];
      drop.y += drop.vy;
      drop.alpha -= 0.012;
      if (drop.alpha <= 0.02 || drop.y < -30 || drop.y > height + 30) {
        binaryDrops.splice(i, 1);
        continue;
      }
      ctx.font = `700 ${drop.size}px Consolas, "Courier New", monospace`;
      ctx.globalAlpha = drop.alpha;
      ctx.fillStyle = drop.color;
      ctx.fillText(drop.text, drop.x, drop.y);
    }
    ctx.restore();
  }

  function drawCursorSparks() {
    if (cursorSparks.length === 0) return;
    ctx.save();
    for (let i = cursorSparks.length - 1; i >= 0; i--) {
      const s = cursorSparks[i];
      s.y -= 0.55;
      s.alpha -= 0.024;
      if (s.alpha <= 0.02) {
        cursorSparks.splice(i, 1);
        continue;
      }
      ctx.font = '700 11px Consolas, monospace';
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.fillText(s.char, s.x, s.y);
    }
    ctx.restore();
  }

  function renderFrame() {
    if (!enabled) return;

    // 轻微半透明覆盖，制造胶片长曝光残影
    ctx.fillStyle = 'rgba(230, 237, 242, 0.24)';
    ctx.fillRect(0, 0, width, height);

    drawOverpassLanes();
    drawVehicles();
    drawBinaryStreams();
    drawCursorSparks();

    scrollEnergy *= 0.9;
    if (scrollEnergy < 0.05) scrollEnergy = 0;

    rafId = window.requestAnimationFrame(renderFrame);
  }

  function renderStaticFallback() {
    ctx.fillStyle = '#E6EDF2';
    ctx.fillRect(0, 0, width, height);
    drawOverpassLanes();
  }

  function handleScroll() {
    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;
    lastScrollY = currentY;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1, currentY / maxScroll));

    if (!enabled || Math.abs(delta) < 1) return;

    scrollDir = delta >= 0 ? 1 : -1;
    const speed = Math.min(40, Math.abs(delta));
    scrollEnergy = Math.min(35, scrollEnergy + speed * 0.45);
    spawnBinaryStream(speed);

    if (streamBadgeEl && streamCodeEl) {
      const bits = Array.from({ length: 8 }, () => (Math.random() > 0.5 ? '1' : '0')).join('');
      streamCodeEl.textContent = `${bits} // FLOW ${Math.round(scrollProgress * 100)}%`;
      streamBadgeEl.classList.add('is-flowing');
      window.clearTimeout(badgeHideTimer);
      badgeHideTimer = window.setTimeout(() => {
        streamBadgeEl.classList.remove('is-flowing');
      }, 650);
    }
  }

  let lastSparkTime = 0;
  function handleMouseMove(e) {
    if (!enabled || window.innerWidth < 768) return;
    const now = performance.now();
    if (now - lastSparkTime < 55) return;
    lastSparkTime = now;
    cursorSparks.push({
      x: e.clientX + (Math.random() - 0.5) * 14,
      y: e.clientY + (Math.random() - 0.5) * 14,
      char: Math.random() > 0.5 ? '01' : '10',
      alpha: 0.32,
      color: Math.random() > 0.5 ? '#1D4ED8' : '#E63946'
    });
    if (cursorSparks.length > 22) cursorSparks.shift();
  }

  function start() {
    resize();
    initVehicles();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    if (enabled) {
      renderFrame();
    } else {
      renderStaticFallback();
    }
  }

  function setEnabled(nextState) {
    enabled = Boolean(nextState);
    if (enabled) {
      if (!rafId) renderFrame();
    } else {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      binaryDrops.length = 0;
      cursorSparks.length = 0;
      if (streamBadgeEl) streamBadgeEl.classList.remove('is-flowing');
      renderStaticFallback();
    }
  }

  function isEnabled() {
    return enabled;
  }

  return { start, setEnabled, isEnabled };
}
