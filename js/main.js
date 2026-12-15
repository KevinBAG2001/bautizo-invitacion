import CONFIG from './config.js';
import { initEnvelope } from './envelope.js';
import { applyPersonalization } from './personalization.js';
import { startCountdown } from './countdown.js';
import { initTimeline } from './timeline.js';
import { initCalendarLinks } from './calendar.js';
import { initRsvp } from './rsvp.js';
import { initAudio } from './audio.js';
import { initReveal } from './reveal.js';
import { initParallaxLite } from './parallax.js';
import { setText } from './utils.js';

function bindCarta() {
  const { carta, frases } = CONFIG;
  const cont = document.getElementById('carta-parrafos');
  if (!cont) return;
  cont.replaceChildren();

  const intro = document.createElement('p');
  intro.className = 'carta__intro';
  intro.textContent = carta.introduccion;
  cont.appendChild(intro);

  for (const texto of carta.parrafos) {
    const p = document.createElement('p');
    p.className = 'carta__p';
    p.textContent = texto;
    cont.appendChild(p);
  }

  setText(document.getElementById('carta-padrino'), carta.padrino);
  setText(document.getElementById('cita-texto'), `“${carta.citaBiblica.texto}”`);
  setText(document.getElementById('cita-ref'), carta.citaBiblica.referencia);
  setText(document.getElementById('carta-despedida'), carta.despedida);
  setText(document.getElementById('rsvp-intro'), frases.rsvpIntro);
  setText(document.getElementById('titulo-cuenta'), frases.cuentaTitulo);
  setText(document.getElementById('titulo-eventos'), frases.eventosTitulo);

  const intencion = document.getElementById('intencion-oracion');
  if (intencion) {
    intencion.hidden = false;
    setText(intencion, frases.intencionOracion);
  }
}

function bindContent() {
  const { bebe, familia, evento, lugares, regalos } = CONFIG;

  setText(document.getElementById('hero-celebracion'), bebe.celebracion);
  setText(document.getElementById('hero-nombre'), bebe.nombreDisplay);
  setText(document.getElementById('hero-fecha'), evento.fechaTexto);

  bindCarta();

  setText(document.getElementById('misa-etiqueta'), lugares.misa.etiqueta);
  setText(document.getElementById('misa-hora'), lugares.misa.horaTexto);
  setText(document.getElementById('misa-lugar'), lugares.misa.nombre);
  setText(document.getElementById('misa-dir'), lugares.misa.direccion);
  document.getElementById('misa-mapa')?.setAttribute('href', lugares.misa.mapaUrl);

  setText(document.getElementById('recepcion-etiqueta'), lugares.recepcion.etiqueta);
  setText(document.getElementById('recepcion-hora'), lugares.recepcion.horaTexto);
  setText(document.getElementById('recepcion-lugar'), lugares.recepcion.nombre);
  setText(document.getElementById('recepcion-dir'), lugares.recepcion.direccion);
  document.getElementById('recepcion-mapa')?.setAttribute('href', lugares.recepcion.mapaUrl);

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

  setText(document.getElementById('hero-firma-preview'), familia.firmaCorta);
  setText(document.getElementById('pie-firma'), familia.firmaCorta);
  setText(document.getElementById('pie-padres'), `${familia.mama} y ${familia.papa}`);
  setText(document.getElementById('pie-padrino'), `Padrino: ${familia.padrino}`);
}

function onReady() {
  bindContent();
  applyPersonalization();
  initTimeline();
  initCalendarLinks();
  startCountdown();
  initRsvp();
  initAudio();
  initReveal();
  initParallaxLite();
}

initEnvelope(onReady);