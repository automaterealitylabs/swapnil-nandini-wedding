/**
 * Wedding background music controller using the MP3 in public/audio/.
 * Attempts playback on load and falls back seamlessly to the first user gesture
 * when browser autoplay policies block unmuted playback.
 */

const WEDDING_SONG_SRC = encodeURI(
  'audio/Most Beautiful Indian Wedding Classical Instrumental Joyful Background Music Sitar Flute.mp3',
);

let bgAudio = null;
let isPlaying = false;

function getAudioElement() {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }
  if (!bgAudio) {
    bgAudio = new Audio(WEDDING_SONG_SRC);
    bgAudio.loop = true;
    bgAudio.preload = 'auto';
    bgAudio.volume = 0.55;
  }
  return bgAudio;
}

export async function startRoyalAmbience() {
  const audio = getAudioElement();
  if (!audio) return false;
  try {
    await audio.play();
    isPlaying = true;
    return true;
  } catch {
    isPlaying = false;
    return false;
  }
}

export function stopRoyalAmbience() {
  if (!bgAudio) {
    isPlaying = false;
    return;
  }
  bgAudio.pause();
  isPlaying = false;
}

export function isRoyalAudioPlaying() {
  return isPlaying && Boolean(bgAudio && !bgAudio.paused);
}

export function playRoyalChime() {
  // Kept for compatibility with ScratchCard / Gateway callers;
  // background MP3 provides the continuous wedding soundtrack.
}
