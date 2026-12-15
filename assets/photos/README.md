# Fotos opcionales (desactivadas por defecto)

Por privacidad, el sitio usa **ilustraciones SVG** en la línea del tiempo. Las fotos están apagadas en `js/config.js` (`lineaTiempo.fotosHabilitadas: false`).

Si más adelante agregas imágenes **sin rostro identificable** (manos, zapatitos, de espaldas, detalles):

1. Quita metadatos EXIF/GPS antes de subirlas (ver README principal, sección Privacidad).
2. Activa `fotosHabilitadas: true` y define rutas en cada hito (`foto`, `fotoAlt`).

Ejemplo:

```js
foto: 'assets/photos/zapatitos.jpg',
fotoAlt: 'Zapatitos del primer año',
```

Recuerda: todo lo que subas al repo es **público** y queda en el historial de git.