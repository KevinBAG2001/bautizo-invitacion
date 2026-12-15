import CONFIG from './config.js';
import { setText } from './utils.js';

let audioEl = null;
let toggleBtn = null;
let userInteracted = false;

function getAudio() {
  return document.getElementById('audio-ambiente');
}

function updateUi(playing) {
  if (!toggleBtn) return;
  toggleBtn.classList.toggle('is-playing', playing);
  toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  toggleBtn.setAttribute(
    'aria-label',
    playing ? CONFIG.audio.etiquetaPausa : CONFIG.audio.etiquetaPlay,
  );
  setText(
    document.getElementById('btn-audio-text'),
    playing ? CONFIG.audio.etiquetaPausa : CONFIG.audio.etiquetaPlay,
  );
}

/** Llamado al abrir el sobre: gesto explícito del invitado. */
export async function tryPlayAmbientFromOpen() {
  const src = CONFIG.audio.src?.trim();
  if (!src || !CONFIG.audio.iniciarAlAbrirSobre) return;

  audioEl = getAudio();
  if (!audioEl) return;

  audioEl.src = src;
  userInteracted = true;

  if (toggleBtn) toggleBtn.hidden = false;

  try {
    await audioEl.play();
    updateUi(true);
  } catch {
    updateUi(false);
  }
}

export function initAudio() {
  const src = CONFIG.audio.src?.trim();
  audioEl = getAudio();
  toggleBtn = document.getElementById('btn-audio');

  if (!audioEl || !toggleBtn) return;

  if (!src) {
    toggleBtn.hidden = true;
    return;
  }

  audioEl.src = src;
  toggleBtn.hidden = true;

  toggleBtn.addEventListener('click', async () => {
    userInteracted = true;
    try {
      if (audioEl.paused) {
        await audioEl.play();
        updateUi(true);
      } else {
        audioEl.pause();
        updateUi(false);
      }
    } catch {
      updateUi(false);
    }
  });

  audioEl.addEventListener('pause', () => {
    if (userInteracted) updateUi(false);
  });
}