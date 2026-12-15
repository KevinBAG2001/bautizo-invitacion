/**
 * Configuración central del evento — edita este archivo para cambiar textos, fechas y banderas.
 * @see README.md para fotos, audio, Firebase y privacidad.
 */

export const CONFIG = {
  site: {
    lang: 'es-MX',
    basePath: '/bautizo-invitacion/',
    absoluteUrl: 'https://kevinbag2001.github.io/bautizo-invitacion/',
    title: 'Bautizo y Primer Año — Zoé Dionne',
    description:
      'Con alegría te invitamos al Bautizo y Primer Año de Zoé Dionne. Sábado 13 de febrero de 2027.',
  },

  bebe: {
    nombreCompleto: 'Zoé Dionne Austria Ortiz',
    celebracion: 'Bautizo y Primer Año',
  },

  familia: {
    papa: 'Kevin Bryan Austria Galvan',
    mama: 'Wendy Areli Ortiz Bautista',
    padrino: 'Juan José Ortiz Bautista',
  },

  evento: {
    /** ISO local Mexico City — sábado 13 feb 2027 00:00 */
    fechaIso: '2027-02-13',
    fechaTexto: 'sábado 13 de febrero de 2027',
    zonaHoraria: 'America/Mexico_City',
    codigoVestimenta: 'Formal (ocasión de bautizo)',
  },

  lugares: {
    misa: {
      etiqueta: 'Misa',
      hora: '11:00',
      horaTexto: '11:00 h',
      mapaUrl: 'https://maps.app.goo.gl/XbTr93fcST8R8TtC9',
      nombre: 'Parroquia y Santuario del Señor de la Divina Misericordia',
      direccion:
        'De Las Cigüeñas 101, Villas de Pachuca, 42083 Pachuca de Soto, Hgo.',
      calendarioTitulo: 'Misa — Bautizo de Zoé Dionne',
    },
    recepcion: {
      etiqueta: 'Recepción',
      hora: '14:30',
      horaTexto: '14:30 h',
      mapaUrl: 'https://maps.app.goo.gl/Z3RAsiXRJtTQq3ry9',
      nombre: 'Ainhara Eventos',
      direccion:
        'Lindero Durazno 218, Santa Matilde, 42083 Pachuca de Soto, Hgo.',
      calendarioTitulo: 'Recepción — Bautizo y Primer Año de Zoé',
    },
  },

  rsvp: {
    fechaLimiteTexto: 'miércoles 13 de enero de 2027',
    /** Máximo de pases si no viene ?pases= en la URL */
    pasesDefaultMax: 4,
    /** Tope absoluto del formulario (sanitizado) */
    pasesAbsolutoMax: 10,
    coleccionFirestore: 'rsvps',
  },

  personalizacion: {
    paramInvitado: 'invitado',
    paramPases: 'pases',
    saludoSinNombre: 'Querida familia y amigos',
  },

  /** Lluvia de sobres / mesa de regalos — oculto por defecto */
  regalos: {
    habilitado: false,
    titulo: 'Mesa de regalos',
    texto: 'Tu presencia es nuestro mejor regalo. Si deseas obsequiar algo, aquí encontrarás los detalles.',
    enlaceUrl: '',
    enlaceTexto: 'Ver mesa de regalos',
    notaSobres: '',
  },

  /**
   * Línea del tiempo del primer año — ilustraciones por defecto.
   * Para fotos opcionales: `fotosHabilitadas: true` y rutas relativas en cada hito.
   * No subas fotos que identifiquen el rostro del bebé; ver README (privacidad).
   */
  lineaTiempo: {
    habilitada: true,
    fotosHabilitadas: false,
    titulo: 'Su primer año',
    subtitulo: 'Pequeños recuerdos en el camino',
    hitos: [
      {
        mes: 'Nacimiento',
        texto: 'Una luz nueva iluminó nuestro hogar.',
        ilustracion: 'assets/illustrations/hito-nacimiento.svg',
        foto: '',
        fotoAlt: '',
      },
      {
        mes: '6 meses',
        texto: 'Sonrisas, abrazos y muchos descubrimientos.',
        ilustracion: 'assets/illustrations/hito-6meses.svg',
        foto: '',
        fotoAlt: '',
      },
      {
        mes: 'Primer año',
        texto: 'Celebramos con gratitud este regalo de Dios.',
        ilustracion: 'assets/illustrations/hito-primer-ano.svg',
        foto: '',
        fotoAlt: '',
      },
    ],
  },

  audio: {
    /** Archivo local (relativo). Vacío = sin pista hasta que agregues un MP3 sin derechos de autor. */
    src: '',
    etiquetaPlay: 'Reproducir música ambiente',
    etiquetaPausa: 'Pausar música ambiente',
  },

  apertura: {
    /** Experiencia inicial: sobre vintage */
    habilitada: true,
    tituloSobre: 'Estás invitado',
    textoSobre: 'Toca para abrir',
    botonAbrir: 'Abrir invitación',
  },

  frases: {
    bendicion:
      'Pedimos tu compañía en este día tan especial, en el que celebramos la fe y el primer año de nuestra pequeña.',
    despedida: 'Con cariño,',
  },
};

export default CONFIG;