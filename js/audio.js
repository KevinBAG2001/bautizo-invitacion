import CONFIG from './config.js';
import { setText } from './utils.js';

export function initAudio() {
  const src = CONFIG.audio.src?.trim();
  const audio = document.getElementById('audio-ambiente');
  const btn = document.getElementById('btn-audio');
  const btnText = document.getElementById('btn-audio-text');

  if (!src || !audio || !btn) return;

  audio.src = src;
  btn.hidden = false;
  setText(btnText, CONFIG.audio.etiquetaPlay);

  let userArmed = false;

  function updateUi(playing) {
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.setAttribute(
      'aria-label',
      playing ? CONFIG.audio.etiquetaPausa : CONFIG.audio.etiquetaPlay,
    );
    setText(btnText, playing ? CONFIG.audio.etiquetaPausa : CONFIG.audio.etiquetaPlay);
  }

  btn.addEventListener('click', async () => {
    userArmed = true;
    try {
      if (audio.paused) {
        await audio.play();
        updateUi(true);
      } else {
        audio.pause();
        updateUi(false);
      }
    } catch {
      updateUi(false);
    }
  });

  audio.addEventListener('pause', () => {
    if (userArmed) updateUi(false);
  });
}