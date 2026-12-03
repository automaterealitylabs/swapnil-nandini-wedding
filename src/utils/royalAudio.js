/**
 * Lightweight Web Audio API synthesizer for optional royal wedding ambience
 * (soft tanpura-inspired Sa-Pa-Sa harmonic pad + gentle celebratory chimes).
 * Never autoplays; requires explicit user interaction to unmute.
 */

let audioCtx = null;
let masterGain = null;
let droneNodes = [];
let isAmbientPlaying = false;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function startRoyalAmbience() {
  const ctx = ensureContext();
  if (!ctx || !masterGain || isAmbientPlaying) return false;

  const now = ctx.currentTime;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 460;
  filter.connect(masterGain);

  // Warm Sa (D3), Pa (A3), Sa (D4) tanpura-style harmonic blend
  const freqs = [146.83, 220.0, 293.66];
  droneNodes = freqs.map((freq, index) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = index === 1 ? 'triangle' : 'sine';
    osc.frequency.value = freq;
    oscGain.gain.value = index === 0 ? 0.28 : 0.14;
    osc.connect(oscGain);
    oscGain.connect(filter);
    osc.start(now);
    return { osc, oscGain };
  });

  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(0.08, now + 1.2);
  isAmbientPlaying = true;
  return true;
}

export function stopRoyalAmbience() {
  if (!audioCtx || !masterGain || !isAmbientPlaying) return;
  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(0, now + 0.45);

  const nodesToStop = droneNodes;
  droneNodes = [];
  isAmbientPlaying = false;

  window.setTimeout(() => {
    nodesToStop.forEach(({ osc }) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
  }, 500);
}

export function playRoyalChime(notes = [587.33, 739.99, 880.0]) {
  if (!isAmbientPlaying || !audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;

  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = now + idx * 0.11;
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.06, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + 0.95);
  });
}
