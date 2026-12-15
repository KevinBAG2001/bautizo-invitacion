import CONFIG from './config.js';
import { initEnvelope } from './envelope.js';
import { applyPersonalization } from './personalization.js';
import { startCountdown } from './countdown.js';
import { initTimeline } from './timeline.js';
import { initCalendarLinks } from './calendar.js';
import { initRsvp } from './rsvp.js';
import { initAudio } from './audio.js';
import { setText } from './utils.js';

function bindContent() {
  const { bebe, familia, evento, lugares, frases, regalos } = CONFIG;

  setText(document.getElementById('hero-celebracion'), bebe.celebracion);
  setText(document.getElementById('hero-nombre'), bebe.nombreCompleto);
  setText(document.getElementById('hero-fecha'), evento.fechaTexto);
  setText(
    document.getElementById('hero-familia'),
    `${familia.papa} y ${familia.mama}`,
  );
  setText(document.getElementById('hero-frase'), frases.bendicion);

  setText(document.getElementById('misa-etiqueta'), lugares.misa.etiqueta);
  setText(document.getElementById('misa-hora'), lugares.misa.horaTexto);
  setText(document.getElementById('misa-lugar'), lugares.misa.nombre);
  setText(document.getElementById('misa-dir'), lugares.misa.direccion);

  const misaMapa = document.getElementById('misa-mapa');
  if (misaMapa) misaMapa.href = lugares.misa.mapaUrl;

  setText(document.getElementById('recepcion-etiqueta'), lugares.recepcion.etiqueta);
  setText(document.getElementById('recepcion-hora'), lugares.recepcion.horaTexto);
  setText(document.getElementById('recepcion-lugar'), lugares.recepcion.nombre);
  setText(document.getElementById('recepcion-dir'), lugares.recepcion.direccion);

  const recepMapa = document.getElementById('recepcion-mapa');
  if (recepMapa) recepMapa.href = lugares.recepcion.mapaUrl;

  setText(document.getElementById('vestimenta-texto'), evento.codigoVestimenta);

  if (regalos.habilitado) {
    const sec = document.getElementById('regalos');
    sec.hidden = false;
    setText(document.getElementById('titulo-regalos'), regalos.titulo);
    setText(document.getElementById('regalos-texto'), regalos.texto);
    setText(document.getElementById('regalos-nota'), regalos.notaSobres);
    const link = document.getElementById('regalos-enlace');
    if (regalos.enlaceUrl && link) {
      link.hidden = false;
      link.href = regalos.enlaceUrl;
      setText(link, regalos.enlaceTexto);
    }
  }

  setText(document.getElementById('pie-firma'), frases.despedida);
  setText(
    document.getElementById('pie-padres'),
    `${familia.papa} y ${familia.mama}`,
  );
  setText(document.getElementById('pie-padrino'), `Padrino: ${familia.padrino}`);

  const intencion = document.getElementById('intencion-oracion');
  if (intencion) intencion.hidden = false;
}

function onReady() {
  bindContent();
  applyPersonalization();
  initTimeline();
  initCalendarLinks();
  startCountdown();
  initRsvp();
  initAudio();
}

initEnvelope(onReady);