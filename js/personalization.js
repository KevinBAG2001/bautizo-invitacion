import CONFIG from './config.js';
import { readPersonalizationParams, setText } from './utils.js';

function formatSaludo(template, nombre) {
  return template.replace(/\{nombre\}/g, nombre);
}

export function applyPersonalization() {
  const { invitado, maxPases } = readPersonalizationParams();
  const { personalizacion, apertura } = CONFIG;

  const saludo = invitado
    ? formatSaludo(personalizacion.saludoConNombre, invitado)
    : personalizacion.saludoSinNombre;

  setText(document.getElementById('hero-saludo'), saludo);

  const sobreHint = document.getElementById('sobre-hint');
  if (sobreHint && invitado) {
    setText(sobreHint, formatSaludo(personalizacion.aperturaConNombre, invitado));
  }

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
    pasesInput.min = '1';
  }

  if (ayuda) {
    ayuda.textContent =
      maxPases < CONFIG.rsvp.pasesAbsolutoMax
        ? `Tu invitación incluye hasta ${maxPases} pase${maxPases === 1 ? '' : 's'}.`
        : `Máximo ${maxPases} pases por confirmación.`;
  }

  return { invitado, maxPases };
}