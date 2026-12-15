import CONFIG from './config.js';
import { readPersonalizationParams, setText } from './utils.js';

export function applyPersonalization() {
  const { invitado, maxPases } = readPersonalizationParams();

  const saludo = invitado
    ? `Querido(a) ${invitado}`
    : CONFIG.personalizacion.saludoSinNombre;

  setText(document.getElementById('hero-saludo'), saludo);

  const nombreInput = document.getElementById('rsvp-nombre');
  const pasesInput = document.getElementById('rsvp-pases');
  const ayuda = document.getElementById('rsvp-pases-ayuda');

  if (nombreInput && invitado && !nombreInput.value) {
    nombreInput.value = invitado;
  }

  if (pasesInput) {
    pasesInput.max = String(maxPases);
    if (Number(pasesInput.value) > maxPases) {
      pasesInput.value = String(maxPases);
    }
    if (Number(pasesInput.min) < 1) pasesInput.min = '1';
  }

  if (ayuda) {
    ayuda.textContent =
      maxPases < CONFIG.rsvp.pasesAbsolutoMax
        ? `Esta invitación incluye hasta ${maxPases} pase${maxPases === 1 ? '' : 's'}.`
        : `Máximo ${maxPases} pases por confirmación.`;
  }

  return { invitado, maxPases };
}