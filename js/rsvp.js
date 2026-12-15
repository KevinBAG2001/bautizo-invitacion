import CONFIG from './config.js';
import { firebaseConfig, isFirebasePlaceholder } from './firebase-config.js';
import { clampPasses, readPersonalizationParams, setText } from './utils.js';

let firestoreDb = null;
let firestoreReady = false;

async function initFirestore() {
  if (isFirebasePlaceholder()) return null;
  try {
    const { initializeApp } = await import(
      'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'
    );
    const { getFirestore, collection, addDoc, serverTimestamp } = await import(
      'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'
    );
    const app = initializeApp(firebaseConfig);
    firestoreDb = getFirestore(app);
    firestoreReady = true;
    return { collection, addDoc, serverTimestamp };
  } catch (err) {
    console.error('Firebase init failed', err);
    return null;
  }
}

function showFirebaseNotice(message) {
  const el = document.getElementById('rsvp-aviso-firebase');
  if (!el) return;
  if (message) {
    el.hidden = false;
    el.textContent = message;
  } else {
    el.hidden = true;
    el.textContent = '';
  }
}

export async function initRsvp() {
  setText(document.getElementById('rsvp-limite'), CONFIG.rsvp.fechaLimiteTexto);

  const form = document.getElementById('form-rsvp');
  const estado = document.getElementById('rsvp-estado');
  const submitBtn = document.getElementById('btn-rsvp-enviar');

  if (isFirebasePlaceholder()) {
    showFirebaseNotice(
      'Las confirmaciones en línea estarán disponibles pronto. Si ya configuraste Firebase, pega tu configuración en js/firebase-config.js y vuelve a publicar el sitio.',
    );
    submitBtn?.setAttribute('disabled', 'true');
    return;
  }

  const fs = await initFirestore();
  if (!fs) {
    showFirebaseNotice(
      'No pudimos conectar con el servicio de confirmaciones. Revisa tu configuración de Firebase o inténtalo más tarde.',
    );
    return;
  }

  showFirebaseNotice('');
  const { collection, addDoc, serverTimestamp } = fs;

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!firestoreReady || !firestoreDb) return;

    estado?.classList.remove('is-error', 'is-ok');
    setText(estado, '');

    const { maxPases } = readPersonalizationParams();
    const nombre = (document.getElementById('rsvp-nombre')?.value || '').trim();
    const pasesRaw = document.getElementById('rsvp-pases')?.value;
    const mensaje = (document.getElementById('rsvp-mensaje')?.value || '').trim().slice(0, 500);
    const asistencia =
      form.querySelector('input[name="asistencia"]:checked')?.value || 'ambos';

    if (!nombre || nombre.length > 120) {
      setText(estado, 'Escribe un nombre válido (máx. 120 caracteres).');
      estado?.classList.add('is-error');
      return;
    }

    const pases = clampPasses(pasesRaw, maxPases);
    const allowed = ['misa', 'recepcion', 'ambos', 'no'];
    if (!allowed.includes(asistencia)) {
      setText(estado, 'Selecciona una opción de asistencia.');
      estado?.classList.add('is-error');
      return;
    }

    submitBtn.disabled = true;
    setText(estado, 'Enviando…');

    try {
      await addDoc(collection(firestoreDb, CONFIG.rsvp.coleccionFirestore), {
        nombre,
        pases,
        asistencia,
        mensaje,
        createdAt: serverTimestamp(),
      });
      setText(estado, '¡Gracias! Tu confirmación fue recibida.');
      estado?.classList.add('is-ok');
      form.reset();
      const nombreInput = document.getElementById('rsvp-nombre');
      if (nombreInput) nombreInput.value = nombre;
    } catch (err) {
      console.error(err);
      setText(
        estado,
        'No se pudo enviar. Verifica tu conexión o contacta a la familia por otro medio.',
      );
      estado?.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}