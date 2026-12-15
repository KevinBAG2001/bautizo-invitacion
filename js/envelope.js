import CONFIG from './config.js';
import { prefersReducedMotion, setText } from './utils.js';

const STORAGE_KEY = 'bautizo-invitacion-abierta';

export function initEnvelope(onOpen) {
  const cfg = CONFIG.apertura;
  const overlay = document.getElementById('sobre-apertura');
  const btn = document.getElementById('btn-abrir-sobre');
  const sobre = overlay?.querySelector('.sobre');

  if (!cfg.habilitada || !overlay || !btn) {
    overlay?.remove();
    onOpen?.();
    return;
  }

  setText(document.getElementById('sobre-etiqueta'), cfg.tituloSobre);
  setText(document.getElementById('sobre-hint'), cfg.textoSobre);
  btn.textContent = cfg.botonAbrir;

  const yaAbierto = sessionStorage.getItem(STORAGE_KEY) === '1';

  if (yaAbierto) {
    overlay.remove();
    onOpen?.();
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute('aria-hidden');

  function abrir() {
    sessionStorage.setItem(STORAGE_KEY, '1');
    if (!prefersReducedMotion() && sobre) {
      sobre.classList.add('is-abierto');
    }
    overlay.classList.add('is-cerrando');
    const finish = () => {
      overlay.remove();
      onOpen?.();
    };
    if (prefersReducedMotion()) {
      finish();
    } else {
      overlay.addEventListener('animationend', finish, { once: true });
      setTimeout(finish, 800);
    }
  }

  btn.addEventListener('click', abrir);
}