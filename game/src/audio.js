// Audio: generated WebAudio tones only — a click, a fusion chime, a fizzle
// buzz and a finish fanfare. No audio files, nothing fetched.

export function makeAudio() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (ctx) return true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      return true;
    } catch (err) {
      return false;
    }
  }

  function tone(freq, seconds, when = 0, kind = 'sine', loud = 0.18) {
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind;
    osc.frequency.value = freq;
    const t = ctx.currentTime + when;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(loud, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + seconds + 0.05);
  }

  return {
    get muted() { return muted; },
    unlock() { if (ensure() && ctx.state === 'suspended') ctx.resume(); },
    click() { if (ensure()) tone(660, 0.06, 0, 'triangle', 0.08); },
    fuse() {
      if (!ensure()) return;
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, i * 0.07, 'sine', 0.16));
    },
    fizzle() { if (ensure()) tone(140, 0.25, 0, 'sawtooth', 0.1); },
    finish() {
      if (!ensure()) return;
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.3, i * 0.11, 'triangle', 0.16));
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
  };
}
