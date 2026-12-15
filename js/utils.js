import CONFIG from './config.js';

/** Establece texto de forma segura (sin HTML). */
export function setText(el, text) {
  if (!el) return;
  el.textContent = text ?? '';
}

/** Sanitiza nombre de invitado desde URL: letras, números, espacios y puntuación básica. */
export function sanitizeGuestName(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim().slice(0, 80);
  const cleaned = trimmed.replace(/[<>'"&\\]/g, '').replace(/\s+/g, ' ');
  return cleaned;
}

/** Entero entre 1 y max (inclusive). */
export function clampPasses(raw, max) {
  const ceiling = Math.min(
    Math.max(1, Number.parseInt(String(max), 10) || CONFIG.rsvp.pasesAbsolutoMax),
    CONFIG.rsvp.pasesAbsolutoMax,
  );
  const n = Number.parseInt(String(raw), 10);
  if (Number.isNaN(n)) return Math.min(CONFIG.rsvp.pasesDefaultMax, ceiling);
  return Math.min(Math.max(1, n), ceiling);
}

/** Lee parámetros de personalización de la URL. */
export function readPersonalizationParams(search = window.location.search) {
  const params = new URLSearchParams(search);
  const invKey = CONFIG.personalizacion.paramInvitado;
  const passKey = CONFIG.personalizacion.paramPases;

  const invitado = sanitizeGuestName(params.get(invKey) || '');
  const urlMax = params.get(passKey);
  const maxFromUrl = urlMax != null ? clampPasses(urlMax, CONFIG.rsvp.pasesAbsolutoMax) : null;

  const maxPases =
    maxFromUrl ??
    Math.min(CONFIG.rsvp.pasesDefaultMax, CONFIG.rsvp.pasesAbsolutoMax);

  return { invitado, maxPases };
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}