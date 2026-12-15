import CONFIG from './config.js';

function mexicoStart(dateIso, timeHHMM) {
  const [h, min = 0] = timeHHMM.split(':').map(Number);
  const hh = String(h).padStart(2, '0');
  const mm = String(min).padStart(2, '0');
  return new Date(`${dateIso}T${hh}:${mm}:00-06:00`);
}

function addHours(date, hours) {
  return new Date(date.getTime() + hours * 3600000);
}

function formatIcsUtc(date) {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

function buildIcs({ title, description, location, start, end }) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//bautizo-invitacion//es',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:${title.replace(/[,;\\]/g, ' ')}`,
    `DESCRIPTION:${description.replace(/[,;\\]/g, ' ')}`,
    `LOCATION:${location.replace(/[,;\\]/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

function googleCalendarUrl({ title, details, location, start, end }) {
  const fmt = (d) => formatIcsUtc(d).replace(/Z$/, 'Z');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    location,
    dates: `${fmt(start)}/${fmt(end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function wireEvent(prefix, lugarKey) {
  const lugar = CONFIG.lugares[lugarKey];
  const start = mexicoStart(CONFIG.evento.fechaIso, lugar.hora);
  const end = addHours(start, 2);
  const location =
    [lugar.nombre, lugar.direccion].filter(Boolean).join(', ') || lugar.mapaUrl;

  const ics = buildIcs({
    title: lugar.calendarioTitulo,
    description: `${CONFIG.bebe.celebracion} — ${CONFIG.bebe.nombreCompleto}`,
    location,
    start,
    end,
  });

  const icsBlob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const icsUrl = URL.createObjectURL(icsBlob);
  const icsLink = document.getElementById(`${prefix}-cal-ics`);
  if (icsLink) {
    icsLink.href = icsUrl;
    icsLink.download = `${prefix}-bautizo-zoe.ics`;
  }

  const googleBtn = document.getElementById(`${prefix}-cal-google`);
  googleBtn?.addEventListener('click', () => {
    const url = googleCalendarUrl({
      title: lugar.calendarioTitulo,
      details: CONFIG.site.description,
      location,
      start,
      end,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

export function initCalendarLinks() {
  wireEvent('misa', 'misa');
  wireEvent('recepcion', 'recepcion');
}