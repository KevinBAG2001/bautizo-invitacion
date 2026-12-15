import CONFIG from './config.js';
import { setText } from './utils.js';

/** Cuenta hacia la misa en America/Mexico_City (UTC−6 sin horario de verano). */
function getTargetDate() {
  const { fechaIso } = CONFIG.evento;
  const hora = CONFIG.lugares.misa.hora;
  const [h, min = 0] = hora.split(':').map(Number);
  const hh = String(h).padStart(2, '0');
  const mm = String(min).padStart(2, '0');
  return new Date(`${fechaIso}T${hh}:${mm}:00-06:00`);
}

function pad(n) {
  return String(n).padStart(2, '0');
}

let timerId;

export function startCountdown() {
  const target = getTargetDate();

  const tick = () => {
    const now = Date.now();
    let diff = target.getTime() - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / 86400000);
    diff %= 86400000;
    const hours = Math.floor(diff / 3600000);
    diff %= 3600000;
    const mins = Math.floor(diff / 60000);
    diff %= 60000;
    const secs = Math.floor(diff / 1000);

    setText(document.getElementById('cd-dias'), String(days));
    setText(document.getElementById('cd-horas'), pad(hours));
    setText(document.getElementById('cd-min'), pad(mins));
    setText(document.getElementById('cd-seg'), pad(secs));
  };

  tick();
  timerId = window.setInterval(tick, 1000);
}

export function stopCountdown() {
  if (timerId) window.clearInterval(timerId);
}