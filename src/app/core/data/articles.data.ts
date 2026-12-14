import { Article } from '../models/models';

const daysAgo = (days: number, hour = 9): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

/** Datos de ejemplo. En una versión real vendrían de una API / base de datos. */
export const ARTICLES: Article[] = [
  {
    id: 1,
    title: 'El IES Julio Verne estrena su nueva aula de robótica',
    summary: 'Más de veinte kits de robótica y una impresora 3D llegan al centro para el alumnado de ciclos formativos.',
    content: [
      'El instituto inauguró esta semana un aula dedicada por completo a la robótica y la automatización. El espacio dispone de veinte puestos equipados con kits programables, sensores y una impresora 3D de uso compartido.',
      'La dirección del centro explicó que el aula nace del esfuerzo conjunto del profesorado de informática, electrónica y mantenimiento, que durante dos cursos ha preparado el proyecto y gestionado la financiación.',
      'El alumnado de 2º de DAM ya utiliza el espacio para probar prototipos conectados con sus aplicaciones híbridas: desde sistemas de riego hasta pequeños robots controlados desde el móvil.',
      'El aula estará abierta también por las tardes para las actividades extraescolares y los talleres que se organicen con las familias.'
    ],
    category: 'Centro', author: 'Redacción InfoVerne', date: daysAgo(0, 8), imageSeed: 'robotica-aula', readMinutes: 3
  },
  {
    id: 2,
    title: 'Guía rápida: tu primera app híbrida con Ionic y Angular',
    summary: 'Componentes, rutas y un par de buenas prácticas para arrancar un proyecto sin perderte por el camino.',
    content: [
      'Ionic permite construir una aplicación una sola vez y ejecutarla en la web, en Android y en iOS. Su punto fuerte es una librería de componentes que se adapta al aspecto de cada plataforma.',
      'Con Angular, cada pantalla es un componente independiente (standalone) que se carga de forma perezosa con loadComponent. Así solo se descarga el código de la vista que el usuario visita.',
      'Una buena práctica es separar la lógica en servicios: uno para los datos, otro para la autenticación y otro para los avisos al usuario. Los componentes quedan más pequeños y fáciles de probar.',
      'Para el diseño responsivo, el sistema de rejilla de Ionic (ion-grid, ion-row, ion-col) divide la pantalla en 12 columnas y permite cambiar el tamaño según el punto de ruptura: xs, sm, md, lg y xl.'
    ],
    category: 'Tecnología', author: 'Lucía Márquez', date: daysAgo(1, 12), imageSeed: 'ionic-angular', readMinutes: 5
  },
  {
    id: 3,
    title: 'La Semana Cultural llena el patio de música y exposiciones',
    summary: 'Cinco días de conciertos, teatro y muestras de arte con participación de todos los cursos.',
    content: [
      'Del lunes al viernes, el patio del instituto se transforma en escenario. El programa incluye conciertos del alumnado, una obra de teatro y una exposición de fotografía sobre el entorno del municipio.',
      'Las clases de dibujo han preparado un mural colectivo que quedará en la fachada del edificio como recuerdo de esta edición.',
      'La organización pide a las familias que se acerquen en horario de tarde, cuando tendrá lugar la actuación final con todos los grupos.'
    ],
    category: 'Cultura', author: 'Marta Ruiz', date: daysAgo(2, 10), imageSeed: 'semana-cultural', readMinutes: 3
  },
  {
    id: 4,
    title: 'El equipo de baloncesto gana la liga escolar por tercer año',
    summary: 'Un último cuarto agónico decidió una final que puso en pie a toda la grada.',
    content: [
      'El equipo del instituto se proclamó campeón de la liga escolar tras vencer por dos puntos en una final igualadísima. La canasta decisiva llegó a falta de cuatro segundos.',
      'El entrenador destacó el trabajo defensivo del grupo y la capacidad de sufrir en los momentos difíciles. «Hemos ganado como equipo», resumió al terminar el encuentro.',
      'La celebración continuó en el centro, donde el alumnado recibió a los jugadores con un pasillo y la copa pasó de mano en mano.'
    ],
    category: 'Deporte', author: 'Álvaro Gil', date: daysAgo(3, 19), imageSeed: 'baloncesto-final', readMinutes: 2
  },
  {
    id: 5,
    title: 'Opinión: ¿necesitamos tantas notificaciones en el móvil?',
    summary: 'Una reflexión sobre atención, diseño y el derecho a desconectar.',
    content: [
      'Cada aplicación quiere que volvamos a ella. Una insignia roja, un sonido, una vibración. Las notificaciones se han convertido en la moneda con la que pagamos nuestra atención.',
      'Como desarrolladores tenemos una responsabilidad: avisar solo de lo importante, agrupar los mensajes y dar al usuario control real sobre qué quiere recibir y cuándo.',
      'Diseñar bien un sistema de avisos es, en el fondo, respetar a quien está al otro lado de la pantalla.'
    ],
    category: 'Opinión', author: 'Daniel Torres', date: daysAgo(4, 11), imageSeed: 'notificaciones-opinion', readMinutes: 4
  },
  {
    id: 6,
    title: 'Jornada de puertas abiertas: así será la visita al centro',
    summary: 'Talleres, recorridos guiados y charlas con antiguos alumnos para conocer los ciclos formativos.',
    content: [
      'El próximo mes el centro abrirá sus puertas a futuras familias. Habrá recorridos guiados por las aulas y talleres, además de charlas sobre salidas profesionales.',
      'Antiguos alumnos contarán su experiencia laboral y cómo la formación recibida les ayudó a incorporarse a empresas de la zona.',
      'Se puede reservar plaza para los talleres desde la secretaría o a través de la aplicación.'
    ],
    category: 'Centro', author: 'Redacción InfoVerne', date: daysAgo(5, 9), imageSeed: 'puertas-abiertas', readMinutes: 2
  },
  {
    id: 7,
    title: 'Modo oscuro en tu app: por qué y cómo implementarlo',
    summary: 'Ahorra batería, cuida la vista y ofrece una opción que los usuarios ya esperan.',
    content: [
      'El modo oscuro no es solo una moda. En pantallas OLED reduce el consumo y en entornos con poca luz resulta más cómodo para leer.',
      'Ionic incluye paletas de color preparadas. Basta con importar la paleta por clase y añadir o quitar ion-palette-dark en el elemento html según la preferencia del usuario.',
      'Lo ideal es respetar la configuración del sistema por defecto y guardar la elección manual para la próxima vez que se abra la aplicación.'
    ],
    category: 'Tecnología', author: 'Lucía Márquez', date: daysAgo(6, 16), imageSeed: 'modo-oscuro', readMinutes: 4
  },
  {
    id: 8,
    title: 'Club de lectura: cinco novelas para empezar el trimestre',
    summary: 'Propuestas de aventuras, ciencia ficción y misterio elegidas por el propio alumnado.',
    content: [
      'El club de lectura abre el trimestre con una lista de cinco novelas elegidas por votación. Entre ellas hay clásicos de aventuras y alguna sorpresa de ciencia ficción.',
      'Las sesiones se celebran los jueves en la biblioteca durante el recreo. No hace falta haber leído el libro completo para participar.',
      'Quien quiera proponer títulos para el siguiente mes puede hacerlo desde el formulario del tablón.'
    ],
    category: 'Cultura', author: 'Marta Ruiz', date: daysAgo(8, 13), imageSeed: 'club-lectura', readMinutes: 3
  },
  {
    id: 9,
    title: 'Resultados del torneo de fútbol sala de primavera',
    summary: 'Los mixtos de 1º de ciclo sorprenden y se llevan el trofeo tras la tanda de penaltis.',
    content: [
      'El torneo de fútbol sala reunió a doce equipos de distintos ciclos y cursos. La final se decidió desde el punto de penalti tras un empate a tres.',
      'La organización agradeció la deportividad mostrada en todos los partidos y anunció que repetirán el formato el próximo curso.',
      'La clasificación completa está colgada en el tablón del gimnasio.'
    ],
    category: 'Deporte', author: 'Álvaro Gil', date: daysAgo(10, 18), imageSeed: 'futbol-sala', readMinutes: 2
  },
  {
    id: 10,
    title: 'Consejos para estudiar con constancia sin agobiarte',
    summary: 'Pequeños hábitos que funcionan mejor que las maratones de última hora.',
    content: [
      'Estudiar un poco cada día rinde más que acumular horas la víspera del examen. Fija bloques cortos, con descansos, y revisa lo aprendido al día siguiente.',
      'Cambiar de asignatura entre bloques ayuda a mantener la atención. Y dormir bien es, con diferencia, el mejor aliado de la memoria.',
      'Si algo no te sale, pregunta. Tus compañeros y el profesorado agradecen que se hable de dudas a tiempo.'
    ],
    category: 'Opinión', author: 'Daniel Torres', date: daysAgo(12, 17), imageSeed: 'estudiar-habitos', readMinutes: 4
  },
  {
    id: 11,
    title: 'FCT: el alumnado de DAM ya trabaja en empresas de la comarca',
    summary: 'Las prácticas en empresa arrancan con más plazas que nunca y buenas valoraciones.',
    content: [
      'Las prácticas en empresas comenzaron con más plazas ofertadas que alumnos disponibles, un dato que refleja la demanda de perfiles de desarrollo en la zona.',
      'Los tutores destacan la autonomía y la capacidad de aprendizaje del alumnado, y varias empresas ya han manifestado su interés en incorporar a algunos estudiantes al terminar.',
      'El centro mantiene reuniones periódicas con las empresas para ajustar los contenidos del ciclo a las necesidades reales del sector.'
    ],
    category: 'Centro', author: 'Redacción InfoVerne', date: daysAgo(14, 10), imageSeed: 'fct-empresas', readMinutes: 3
  },
  {
    id: 12,
    title: 'Fotografía móvil: encuadres sencillos que mejoran cualquier foto',
    summary: 'Regla de tercios, luz natural y una limpieza de lente: lo básico para fotos con más impacto.',
    content: [
      'No hace falta una cámara profesional. Con el móvil, la regla de los tercios y la luz natural puedes conseguir imágenes mucho más atractivas.',
      'Activa la cuadrícula en los ajustes de la cámara, evita el zoom digital y limpia la lente antes de disparar. Parece obvio, pero marca la diferencia.',
      'Si participas en el concurso de fotografía del centro, recuerda que valoramos la mirada original por encima de la técnica.'
    ],
    category: 'Cultura', author: 'Marta Ruiz', date: daysAgo(16, 15), imageSeed: 'fotografia-movil', readMinutes: 3
  }
];
