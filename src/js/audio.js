/* ==========================================================================
   零外链 Web Audio 合成引擎（默认开启）
   1. 远方高架公路的极轻低通白噪音 + 低频氛围嗡鸣
   2. 清脆克制的机械按键微动声与传真打字声
   说明：浏览器策略要求在首次用户交互后解锁 AudioContext，
   因此本引擎默认处于 ON 状态，并在用户首次点击/按键时自动无感唤醒。
   ========================================================================== */

export function createAudioEngine() {
  let enabled = true;
  let ctx = null;
  let masterGain = null;
  let ambientRunning = false;

  function ensureContext() {
    if (!enabled) return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(ctx.destination);
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (!ambientRunning) {
      startAmbientHighway();
    }
    return true;
  }

  function startAmbientHighway() {
    if (!ctx || ambientRunning) return;
    ambientRunning = true;

    // 1. 生成 2 秒循环滤波白噪音，模拟远处高架车流风声
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.4;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 260;
    filter.Q.value = 0.7;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.032;

    noiseSource.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start();

    // 2. 极轻的 110Hz 暖调正弦波底噪，增添 OK Computer 疏离空间感
    const humOsc = ctx.createOscillator();
    humOsc.type = 'sine';
    humOsc.frequency.value = 110;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.008;
    humOsc.connect(humGain);
    humGain.connect(masterGain);
    humOsc.start();
  }

  function playClick(pitch = 680) {
    if (!enabled) return;
    if (!ensureContext() || !ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + 0.045);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  function playFaxTick() {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(920 + Math.random() * 240, now);
    gain.gain.setValueAtTime(0.015, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.02);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.025);
  }

  function setEnabled(nextState) {
    enabled = Boolean(nextState);
    if (enabled) {
      ensureContext();
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(0.85, ctx.currentTime, 0.06);
      }
      playClick(760);
    } else if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    }
  }

  function unlockOnGesture() {
    if (enabled) {
      ensureContext();
    }
  }

  function isEnabled() {
    return enabled;
  }

  return { setEnabled, isEnabled, unlockOnGesture, playClick, playFaxTick };
}
