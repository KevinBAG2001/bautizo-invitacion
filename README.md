# Invitación digital — Bautizo y Primer Año (Zoé Dionne)

Sitio estático en español (es-MX) con tema vintage: sobre de apertura, cuenta regresiva, línea del tiempo con ilustraciones, mapas, calendario, RSVP en Firestore y enlaces personalizados.

**URL publicada:** [https://kevinbag2001.github.io/bautizo-invitacion/](https://kevinbag2001.github.io/bautizo-invitacion/)

---

## Qué debes hacer tú (checklist)

1. **GitHub Pages** — en el repo: [Settings → Pages](https://github.com/KevinBAG2001/bautizo-invitacion/settings/pages) → *Build and deployment* → origen **GitHub Actions**. El workflow `.github/workflows/deploy-pages.yml` publica cada push a `main`. Si el primer run falló en *Setup Pages*, activa Pages ahí (o deja que el workflow lo intente con `enablement`) y luego en *Actions* → *Deploy GitHub Pages* → **Run workflow**.
2. **Firebase (gratis, Spark)** — crear proyecto, activar Firestore, pegar config en `js/firebase-config.js`, desplegar `firestore.rules` (abajo).
3. **Nombres de lugares** — si conoces el título exacto del templo o salón, edita `lugares.misa` / `lugares.recepcion` en `js/config.js` (los enlaces de Maps ya están).
4. **Audio opcional** — MP3 sin copyright en `assets/audio/` y ruta en `js/config.js`.
5. **Regalos** — decidir si activas `regalos.habilitado` y llenar campos placeholder.
6. **Fotos** — por defecto **no** se usan fotos del bebé; lee la sección [Privacidad](#privacidad).

---

## Editar el contenido del evento

Todo el texto, fechas, banderas y rutas de medios viven en un solo archivo:

**`js/config.js`**

Ahí están familia, horarios, RSVP, línea del tiempo, audio, sección de regalos, la **carta** (`carta.parrafos`, cita bíblica, texto del padrino) y la experiencia del sobre. Los bloques marcados con **✏️ EDITABLE** en comentarios son los que mamá y papá pueden personalizar con más calidez.

---

## Privacidad

Este repositorio y la página en GitHub Pages son **públicos**. Cualquier archivo que hagas commit (fotos, audio, textos) puede ser visto por terceros y **permanece en el historial de git** aunque lo borres después.

Recomendaciones:

- **No subas fotos del rostro del bebé** ni imágenes que permitan identificarla fácilmente. El sitio está diseñado con **ilustraciones SVG**; la línea del tiempo usa fotos solo si activas `lineaTiempo.fotosHabilitadas` (viene en `false`).
- La imagen para WhatsApp (`assets/og-image.png`) es **ilustración**, no fotografía.
- El sitio incluye `<meta name="robots" content="noindex, nofollow">` y `robots.txt` con `Disallow: /` para **no indexar** en buscadores (no es seguridad absoluta, pero reduce descubrimiento casual).
- Las confirmaciones RSVP en Firestore **no son legibles** desde la web pública (reglas: solo `create`).

### Quitar metadatos EXIF / GPS antes de subir imágenes

Las cámaras y celulares suelen guardar ubicación GPS y datos personales en el EXIF.

**En terminal (recomendado):**

```bash
# Instalar exiftool (Debian/Ubuntu: sudo apt install libimage-exiftool-perl)
exiftool -all= ruta/a/tu-foto.jpg
```

**En el navegador (sin instalar nada):** exporta o guarda la imagen desde un editor que no reincruste GPS, o usa herramientas locales de “quitar metadatos” antes de hacer commit.

**En este repo:** el workflow `.github/workflows/check-exif.yml` y el script `scripts/check-gps-exif.sh` **fallan el CI** si detectan coordenadas GPS en imágenes del proyecto. Puedes probar localmente:

```bash
bash scripts/check-gps-exif.sh
```

---

## Firebase + Firestore (plan Spark gratis)

### 1. Crear proyecto

1. [Firebase Console](https://console.firebase.google.com/) → *Agregar proyecto*.
2. *Build → Firestore Database → Create database* → modo **producción** (las reglas del repo restringen todo excepto crear RSVPs).
3. *Project settings → General → Your apps → Web* → registrar app y copiar el objeto `firebaseConfig`.

### 2. Pegar configuración

Reemplaza los valores `PLACEHOLDER_*` en **`js/firebase-config.js`**. No subas claves privadas de otro tipo; la config web de Firebase está pensada para el cliente, y las reglas protegen los datos.

### 3. Desplegar reglas de seguridad

Instala [Firebase CLI](https://firebase.google.com/docs/cli) y, en la raíz del repo:

```bash
firebase login
firebase use --add    # elige tu projectId
# Edita .firebaserc si hace falta
firebase deploy --only firestore:rules
```

Archivo de reglas: **`firestore.rules`** — solo permite **crear** documentos válidos en la colección `rsvps`; **lectura, actualización y borrado denegados** para clientes anónimos.

### 4. Ver confirmaciones (RSVP)

Firebase Console → *Firestore → Data* → colección **`rsvps`**. Cada documento incluye `nombre`, `pases`, `asistencia`, `mensaje`, `createdAt`.

No hay panel en el sitio: solo la familia con acceso al proyecto Firebase puede leerlos.

---

## Enlaces personalizados

Parámetros de URL (sin HTML en el nombre; el sitio sanea la entrada):

| Parámetro   | Ejemplo        | Efecto                                      |
|------------|----------------|---------------------------------------------|
| `invitado` | `María López`  | Saludo y nombre precargado en el RSVP       |
| `pases`    | `4`            | Tope de pases en el formulario (1–10)       |

**Ejemplo:**

```
https://kevinbag2001.github.io/bautizo-invitacion/?invitado=Mar%C3%ADa%20L%C3%B3pez&pases=4
```

**Generador local:** abre `tools/link-generator.html` en tu navegador (no hace falta publicarlo; no contiene secretos).

---

## Fotos y música

| Recurso        | Dónde                         | Config                          |
|----------------|-------------------------------|---------------------------------|
| Música ambiente | `assets/audio/`              | `audio.src` en `js/config.js`   |
| Fotos timeline | `assets/photos/` (opcional) | `lineaTiempo.fotosHabilitadas` + `foto` por hito |
| Vista previa OG | `assets/og-image.png`       | Meta tags en `index.html` (illustración) |

---

## Sección de regalos / lluvia de sobres

En `js/config.js`:

```js
regalos: {
  habilitado: false,  // cambiar a true cuando decidan
  // ...
}
```

---

## Desarrollo local

Desde la raíz del repositorio:

```bash
python3 -m http.server 8080
```

Abre [http://localhost:8080/](http://localhost:8080/) (rutas relativas `./`). Prueba también con parámetros `?invitado=Ana&pases=2` y con la config Firebase aún en placeholder para ver el aviso de RSVP.

---

## Estructura principal

```
index.html          Página única
css/styles.css      Estilos vintage, mobile-first
js/config.js        Datos del evento (editar aquí)
js/firebase-config.js   Config Firebase
js/*.js             Módulos ES (RSVP, cuenta, calendario, etc.)
firestore.rules     Seguridad Firestore
assets/             Ilustraciones, og-image, carpetas audio/photos
robots.txt          no indexar
.github/workflows/  Pages + verificación EXIF
tools/              Generador de enlaces (local)
```

---

## Licencia y uso

Proyecto privado familiar. No incluyas música o imágenes con derechos de autor sin permiso.