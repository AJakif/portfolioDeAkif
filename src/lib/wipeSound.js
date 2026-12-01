/**
 * wipeSound.js — the sound of the page-change wipe (see ViewWipe.css).
 *
 * The sound is generated live with the Web Audio API, so there are no
 * audio files to download. It has three parts, timed to the 1.4s wipe:
 *   0    – 0.35s  a soft air swish as the panel slides in
 *   0.38 – 0.6s   an electric hum with sparks while the katakana glitches.
 *                 The hum cuts out each time the name flickers.
 *   1.0  – 1.4s   a soft swish as the panel slides away
 *
 * If you change the wipe or glitch timings, update GLITCH_AT, LEAVE_AT
 * and FLICKER below to match.
 *
 * Usage:
 *   playWipeSound()   : call when a wipe starts
 *   unlockWipeSound() : call from a click or tap. Some browsers (Safari
 *                       on iPhone) only allow sound to start inside one.
 */

const VOLUME = 0.7; // 0 to 1

// Seconds after the wipe starts. GLITCH_AT matches the glitch's
// animation-delay in ViewWipe.css; LEAVE_AT matches WIPE_LEAVE_MS.
const GLITCH_AT = 0.38;
const LEAVE_AT = 1.0;

/*
 * The katakana's flicker frames (kana-flicker in src/styles/glitch.css,
 * 1.6s long): [seconds after the glitch starts, hum level 0 to 1].
 * Loud while the name shows, quiet or cut while it blinks out.
 */
const FLICKER = [
  [0, 1],
  [0.032, 0.15],
  [0.064, 1],
  [0.112, 0.45],
  [0.144, 1],
  [0.176, 0],
  [0.192, 0.8],
];

let ctx = null; // the browser's audio engine, made on first use
let master = null; // overall volume, feeding a limiter
let noiseBuffer = null; // two seconds of white noise, reused by every sound
let distortionCurve = null;

function getContext() {
  if (!ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null; // very old browser: stay silent

    ctx = new AudioContext();

    // A limiter keeps overlapping sounds from clipping.
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -14;
    limiter.ratio.value = 4;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.15;
    limiter.connect(ctx.destination);

    master = ctx.createGain();
    master.gain.value = VOLUME;
    master.connect(limiter);

    const length = ctx.sampleRate * 2;
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) samples[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/* ---------- Small building blocks ---------- */

function gain(destination, value = 0) {
  const node = ctx.createGain();
  node.gain.value = value;
  node.connect(destination);
  return node;
}

function filter(type, frequency, q, destination) {
  const node = ctx.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = q;
  node.connect(destination);
  return node;
}

function noise(start, duration, destination) {
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer;
  source.loop = true;
  source.connect(destination);
  source.start(start, Math.random()); // a random offset, so no two plays are identical
  source.stop(start + duration + 0.05);
}

function oscillator(type, frequency, start, duration, destination) {
  const node = ctx.createOscillator();
  node.type = type;
  node.frequency.value = frequency;
  node.connect(destination);
  node.start(start);
  node.stop(start + duration);
}

// Soft clipping, which turns a clean hum into a gritty "bzzz".
function distortion(destination) {
  if (!distortionCurve) {
    const size = 1024;
    distortionCurve = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      const x = (i / (size - 1)) * 2 - 1;
      distortionCurve[i] = Math.tanh(x * 6);
    }
  }
  const node = ctx.createWaveShaper();
  node.curve = distortionCurve;
  node.oversample = '2x';
  node.connect(destination);
  return node;
}

/* ---------- The three sounds ---------- */

// Air moving: filtered noise whose pitch slides from `from` to `to` (Hz).
// `peak` is where it is loudest, as a fraction of the duration.
function swish(start, { duration, from, to, level, peak }) {
  const out = gain(master);
  const band = filter('bandpass', from, 1.2, out);
  noise(start, duration, band);
  band.frequency.setValueAtTime(from, start);
  band.frequency.exponentialRampToValueAtTime(to, start + duration);
  out.gain.setValueAtTime(0, start);
  out.gain.linearRampToValueAtTime(level, start + duration * peak);
  out.gain.linearRampToValueAtTime(0, start + duration);
}

// 60 Hz mains hum through distortion, switched by the flicker frames.
function hum(start, level) {
  const out = gain(master);
  const band = filter('bandpass', 1500, 1.3, out);
  const input = gain(distortion(band), 0.5);
  oscillator('sawtooth', 60, start, 0.7, input);
  oscillator('square', 120.7, start, 0.7, gain(input, 0.5));

  out.gain.setValueAtTime(0, start - 0.01);
  FLICKER.forEach(([at, amount]) => out.gain.setTargetAtTime(amount * level, start + at, 0.004));
  out.gain.setTargetAtTime(0, start + 0.23, 0.04);
}

// Sparks: tiny clicks of bright noise at random moments.
function sparks(start, { duration, count, level }) {
  const out = gain(master);
  noise(start, duration, filter('highpass', 2500, 0.7, out));
  out.gain.setValueAtTime(0, start);

  const times = Array.from({ length: count }, () => Math.random() * duration).sort((a, b) => a - b);
  times.forEach((at) => {
    const width = 0.002 + Math.random() * 0.006;
    out.gain.setValueAtTime(level * (0.3 + Math.random() * 0.7), start + at);
    out.gain.setValueAtTime(0, start + at + width);
  });
}

/* ---------- Public ---------- */

export function unlockWipeSound() {
  getContext();
}

export function playWipeSound() {
  if (!getContext()) return;
  const t = ctx.currentTime + 0.03; // a small lead so nothing is scheduled in the past

  swish(t + 0.02, { duration: 0.32, from: 500, to: 2200, level: 0.12, peak: 0.8 });
  hum(t + GLITCH_AT, 0.2);
  sparks(t + GLITCH_AT, { duration: 0.24, count: 10, level: 0.22 });
  swish(t + LEAVE_AT, { duration: 0.4, from: 2200, to: 500, level: 0.1, peak: 0.55 });
}
