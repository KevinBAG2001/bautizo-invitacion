/**
 * Configuración de Firebase — reemplaza los valores PLACEHOLDER con tu proyecto.
 * Mientras sigan siendo placeholders, el RSVP mostrará un aviso y no intentará escribir.
 * @see README.md
 */

export const firebaseConfig = {
  apiKey: 'PLACEHOLDER_API_KEY',
  authDomain: 'PLACEHOLDER_PROJECT.firebaseapp.com',
  projectId: 'PLACEHOLDER_PROJECT',
  storageBucket: 'PLACEHOLDER_PROJECT.appspot.com',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:0000000000000000000000',
};

/** true cuando aún no has pegado la config real del Firebase console */
export function isFirebasePlaceholder() {
  return (
    firebaseConfig.apiKey.startsWith('PLACEHOLDER') ||
    firebaseConfig.projectId.startsWith('PLACEHOLDER')
  );
}

export default firebaseConfig;