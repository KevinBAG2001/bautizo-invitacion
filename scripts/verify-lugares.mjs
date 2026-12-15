/** Verificación rápida: UI + LOCATION en calendario */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const configPath = new URL('../js/config.js', import.meta.url).href;

// Dynamic import of config
const { default: CONFIG } = await import(configPath);

const { misa, recepcion } = CONFIG.lugares;

function calendarLocation(lugar) {
  return [lugar.nombre, lugar.direccion].filter(Boolean).join(', ');
}

const checks = [
  ['misa nombre', misa.nombre.includes('Divina Misericordia')],
  ['misa direccion', misa.direccion.includes('Cigüeñas 101')],
  ['recepcion nombre', recepcion.nombre === 'Ainhara Eventos'],
  ['recepcion direccion', recepcion.direccion.includes('Lindero Durazno 218')],
  ['ics misa LOCATION', calendarLocation(misa).includes('Parroquia') && calendarLocation(misa).includes('Cigüeñas')],
  ['ics recepcion LOCATION', calendarLocation(recepcion).includes('Ainhara') && calendarLocation(recepcion).includes('Durazno')],
];

let failed = 0;
for (const [label, ok] of checks) {
  if (!ok) {
    console.error('FAIL:', label);
    failed++;
  } else {
    console.log('OK:', label);
  }
}

console.log('\nLOCATION misa:', calendarLocation(misa));
console.log('LOCATION recepcion:', calendarLocation(recepcion));

process.exit(failed ? 1 : 0);