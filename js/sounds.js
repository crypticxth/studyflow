/**
 * ═══════════════════════════════════════════════════════════════════════════
 * MathFlow – Sound Effects Module (Web Audio API)
 * Synthesised sounds – no audio files needed.
 * ═══════════════════════════════════════════════════════════════════════════
 */

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let ctx = null;
let _muted = false;

function getCtx() {
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/** Toggle mute state. */
export function toggleMute() {
  _muted = !_muted;
  return _muted;
}

export function isMuted() {
  return _muted;
}

/** Correct answer – pleasant ascending chime (C5 → E5 → G5). */
export function playCorrect() {
  if (_muted) return;
  const c = getCtx();
  const t = c.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = 'sine';
    osc.frequency.value = freq;
    const start = t + i * 0.08;
    gain.gain.setValueAtTime(0.25, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
    osc.start(start);
    osc.stop(start + 0.3);
  });
}

/** Wrong answer – soft descending buzz. */
export function playIncorrect() {
  if (_muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.connect(gain);
  gain.connect(c.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, t);
  osc.frequency.exponentialRampToValueAtTime(120, t + 0.25);
  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
  osc.start(t);
  osc.stop(t + 0.3);
}

/** Level up – triumphant ascending arpeggio (C5 → E5 → G5 → C6). */
export function playLevelUp() {
  if (_muted) return;
  const c = getCtx();
  const t = c.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = 'sine';
    osc.frequency.value = freq;
    const start = t + i * 0.12;
    gain.gain.setValueAtTime(0.3, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
    osc.start(start);
    osc.stop(start + 0.5);
  });
}

/** Achievement unlocked – sparkly high-pitched arpeggio. */
export function playAchievement() {
  if (_muted) return;
  const c = getCtx();
  const t = c.currentTime;
  [880, 1108.73, 1318.51, 1760].forEach((freq, i) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const start = t + i * 0.07;
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
    osc.start(start);
    osc.stop(start + 0.45);
  });
}

/** Streak combo – quick ascending sweep. */
export function playCombo() {
  if (_muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.connect(gain);
  gain.connect(c.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(500, t);
  osc.frequency.exponentialRampToValueAtTime(1200, t + 0.12);
  gain.gain.setValueAtTime(0.18, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
  osc.start(t);
  osc.stop(t + 0.15);
}

/** Blitz mode tick – subtle click. */
export function playTick() {
  if (_muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.connect(gain);
  gain.connect(c.destination);
  osc.type = 'sine';
  osc.frequency.value = 880;
  gain.gain.setValueAtTime(0.08, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
  osc.start(t);
  osc.stop(t + 0.04);
}
