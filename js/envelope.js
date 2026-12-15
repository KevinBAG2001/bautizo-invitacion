import CONFIG from './config.js';
import { tryPlayAmbientFromOpen } from './audio.js';
import { prefersReducedMotion, setText } from './utils.js';

const STORAGE_KEY = 'bautizo-invitacion-abierta';

export function initEnvelope(onOpen) {
  const cfg = CONFIG.apertura;
  const overlay = document.getElementById('sobre-apertura');
  const escena = document.getElementById('sobre-escena');
  const btn = document.getElementById('btn-abrir-sobre');
  const sello = document.getElementById('sobre-sello');
  const reduced = prefersReducedMotion();

  if (!cfg.habilitada || !overlay) {
    overlay?.remove();
    onOpen?.();
    return;
  }

  setText(document.getElementById('sobre-etiqueta'), cfg.tituloSobre);
  setText(document.getElementById('sobre-hint'), cfg.textoSobre);
  if (btn) {
    btn.textContent = reduced ? cfg.botonAccesoReduced : cfg.botonAbrir;
  }
  if (sello) {
    setText(sello.querySelector('.sobre-sello__letra'), CONFIG.bebe.inicialSello);
  }

  const yaAbierto = sessionStorage.getItem(STORAGE_KEY) === '1';

  if (yaAbierto) {
    overlay.remove();
    onOpen?.();
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute('aria-hidden');

  let abriendo = false;

  async function abrir() {
    if (abriendo) return;
    abriendo = true;
    sessionStorage.setItem(STORAGE_KEY, '1');

    void tryPlayAmbientFromOpen();

    if (reduced) {
      overlay.remove();
      onOpen?.();
      return;
    }

    escena?.classList.add('is-animando');
    escena?.classList.add('is-solapa-abierta');

    window.setTimeout(() => {
      escena?.classList.add('is-carta-fuera');
    }, 550);

    window.setTimeout(() => {
      overlay.classList.add('is-cerrando');
    }, 1300);

    const finish = () => {
      overlay.remove();
      onOpen?.();
    };

    overlay.addEventListener('animationend', (e) => {
      if (e.target === overlay && overlay.classList.contains('is-cerrando')) {
        finish();
      }
    });
    window.setTimeout(finish, 2200);
  }

  btn?.addEventListener('click', abrir);
  sello?.addEventListener('click', abrir);
  sello?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      abrir();
    }
  });
}