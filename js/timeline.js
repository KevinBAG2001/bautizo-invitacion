import CONFIG from './config.js';
import { setText } from './utils.js';

export function initTimeline() {
  const cfg = CONFIG.lineaTiempo;
  const section = document.getElementById('linea-tiempo');
  if (!cfg.habilitada || !section) return;

  section.hidden = false;
  setText(document.getElementById('titulo-linea'), cfg.titulo);
  setText(document.getElementById('sub-linea'), cfg.subtitulo);

  const list = document.getElementById('timeline-list');
  if (!list) return;
  list.replaceChildren();

  for (const hito of cfg.hitos) {
    const li = document.createElement('li');
    li.className = 'timeline__item';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'timeline__icon';

    const usePhoto = cfg.fotosHabilitadas && hito.foto;
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    if (usePhoto) {
      img.src = hito.foto;
      img.alt = hito.fotoAlt || '';
    } else {
      img.src = hito.ilustracion;
      img.alt = '';
      img.setAttribute('role', 'presentation');
    }
    iconWrap.appendChild(img);

    const body = document.createElement('div');
    const h = document.createElement('p');
    h.className = 'timeline__mes';
    h.textContent = hito.mes;
    const p = document.createElement('p');
    p.className = 'timeline__texto';
    p.textContent = hito.texto;
    body.append(h, p);

    li.append(iconWrap, body);
    list.appendChild(li);
  }
}