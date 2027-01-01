import type { MessageCatalogue } from '../../core/index';

/**
 * The Spanish interface strings.
 *
 * The values are Spanish because they are read by a learner. Everything else about this file is
 * English, as principle II requires: the keys, these comments, and the identifier below.
 *
 * Spanish is the default locale, but it is not the authoritative catalogue. Both answer to
 * `MESSAGE_KEYS`, and neither is checked against the other (FR-001).
 */
export const ES_MESSAGES = {
  'step.position': 'Paso {position} de {total}',
  'step.next': 'Paso siguiente',
  'storage.cannotSave':
    'Este navegador no puede guardar tu sitio, así que empezarás cada lección desde el principio.',
  'progress.notStarted': 'Sin empezar',
  'progress.clearLesson': 'Borrar el progreso de esta lección',
  'progress.clearAll': 'Borrar todo el progreso',
  'progress.cannotBeUndone': 'Esto no se puede deshacer.',
  'progress.confirmClear': 'Sí, bórralo',
  'progress.keepIt': 'Consérvalo',
  'progress.stepsDone.one': '{done} de {total} paso hecho',
  'progress.stepsDone.other': '{done} de {total} pasos hechos',
  'progress.lessonsDone.one': '{done} de {total} lección terminada',
  'progress.lessonsDone.other': '{done} de {total} lecciones terminadas',
  'progress.finishLesson': 'He terminado esta lección',
  'progress.lessonFinished': 'Terminada',
  // The design library, spec 009. 'safety.chokingHazard' is reused, never re-worded.
  'designs.title': 'Diseños que puedes hacer',
  'designs.intro':
    'Todos los diseños que enseña este curso, con la lección que los enseña.',
  'designs.filterCraft': 'Técnica',
  'designs.filterDifficulty': 'Dificultad',
  'designs.filterAny': 'Cualquiera',
  'designs.noMatches':
    'Ningún diseño coincide con {craft} y {difficulty}. Quita los filtros para verlos todos.',
  'designs.clearFilters': 'Quitar los filtros',
  'designs.made': 'Ya lo has hecho',
  'designs.openLesson': 'Aprende a hacerlo',
  'designs.openTemplate': 'Plantilla para imprimir',
  'designs.madeOf': 'Hecho de {materials}',
  'designs.forOccasion': 'Diseños para {occasion}',
  'checkpoint.title': 'Comprueba lo que entendiste',
  'checkpoint.intro':
    'Unas preguntas sobre esta lección, para probar antes de gastar pasta. Aquí no se califica nada ni se cronometra nada.',
  'checkpoint.open': 'Comprueba lo que entendiste',
  'checkpoint.backToLesson': 'Volver a la lección',
  'checkpoint.aboutStep': 'Sobre el paso {position}',
  'checkpoint.showAnswer': 'Ver la respuesta y las razones',
  'checkpoint.correct': 'Esa es la que elegiría este curso.',
  'checkpoint.incorrect': 'Este curso elegiría otra.',
  'checkpoint.answerIs': 'La que elegiría: {label}',
  'checkpoint.alreadyRight': 'Ya habías elegido esta antes, en este dispositivo.',
  'checkpoint.remembered':
    'Lo que aciertas se guarda solo en este dispositivo, y puedes borrarlo desde la página de inicio.',
  'step.previous': 'Paso anterior',
  'step.produces': 'Has hecho {name}.',
  'step.producesHeading': 'Lo que has hecho',
  'lesson.open': 'Abrir esta lección',
  'course.unitsHeading': 'Las unidades de este curso',
  'courseUnit.lessonsHeading': 'Lecciones de esta unidad',
  'courseUnit.backToCourse': 'Volver al curso',
  'courseUnit.open': 'Abrir esta unidad',
  'courseUnit.notBegunYet': 'Empieza por la primera lección de abajo.',
  'course.lessonCount.one': '{count} lección',
  'course.lessonCount.other': '{count} lecciones',
  'lesson.materials': 'Lo que necesitas',
  'lesson.tools': 'Herramientas',
  'lesson.templates': 'Plantillas',
  'template.outlineUse': 'Corta siguiendo la línea.',
  'template.sizeGuideUse': 'Apoya cada pieza sobre su contorno hasta que coincida.',
  'template.print': 'Imprime esta plantilla',
  'template.beforePrinting':
    'Las impresoras suelen cambiar el tamaño de lo que imprimen.',
  'template.checkSquare':
    'Mide el cuadrado de la hoja: debe medir {millimetres} mm, que son {inches} pulgadas.',
  'template.doNotMeasureOnSheet':
    'Mídelo con una regla, nunca contra nada que esté impreso en la misma hoja.',
  'template.ifWrong':
    'Si no mide bien, pon la impresora en tamaño real y vuelve a imprimirla.',
  'template.download': 'Descarga el fichero',
  'lesson.substitutes': 'O en su lugar:',
  'lesson.time': 'Unos {minutes} minutos',
  'lesson.start': 'Empezar por el primer paso',
  'lesson.resume': 'Seguir en el paso {position} de {total}',
  'lesson.objective': 'Lo que vas a aprender',
  'difficulty.beginner': 'Principiante',
  'difficulty.intermediate': 'Intermedio',
  'difficulty.advanced': 'Avanzado',
  'keepAwake.on': 'Mantener la pantalla encendida',
  'keepAwake.off': 'Dejar que la pantalla se apague',
  'keepAwake.unavailable': 'Este dispositivo no mantendrá la pantalla encendida.',
  'unit.g': '{amount} g',
  'unit.ml': '{amount} ml',
  'unit.cm': '{amount} cm',
  'unit.unit': '{amount}',
  'switcher.label': 'Idioma',
  'switcher.changeLanguage': 'Cambiar de idioma',
  'root.chooseLanguage': 'Elige el idioma en el que quieres leer el curso',

  // Safety strings. See the note in en.ts: these are the ones a substitution would endanger.
  'safety.edible':
    'Comestible: esta decoración está hecha con alimentos y se puede comer.',
  'safety.notEdible': 'No comestible: esto no se debe comer.',
  'safety.chokingHazard': 'Las piezas pequeñas y secas pueden provocar atragantamiento.',
  'safety.inkNotFood': 'La tinta impresa no es comida.',
  'safety.useBarrier':
    'Pon papel de horno o una funda de plástico sobre la hoja antes de poner masa encima.',
  'safety.keepFromFood':
    'Mantén esta pieza lejos de los alimentos y fuera del alcance de los niños pequeños.',
  'safety.precautionHeading': 'Lee esto antes de empezar el paso',
  'hazard.heat': 'Este paso usa calor.',
  'hazard.blade': 'Este paso usa una cuchilla.',
  'hazard.wire': 'Este paso usa alambre.',
  // Spec 011. El proyecto final y la galería del aprendiz.
  'project.heading': 'Tu proyecto final',
  'project.produces': 'Lo que vas a hacer',
  'project.examples': 'Cómo se ve por el camino',
  'project.checklist': 'En qué se apoya este proyecto',
  'project.checklist.done': 'Hecho',
  'project.complete':
    'Has recorrido todas las lecciones en las que se apoya este proyecto. Lo que hagas a partir de aquí es tuyo.',
  'project.link': 'El proyecto final',
  'gallery.heading': 'Tus fotografías',
  'gallery.empty':
    'Aquí se guardarán, en este dispositivo, las fotografías que añadas de lo que hayas hecho.',
  'gallery.add': 'Añadir una fotografía',
  'gallery.limits':
    'Puedes guardar aquí hasta {count} fotografías, y cada una se almacena en unos {size} kilobytes.',
  'gallery.reduces':
    'Las fotografías se reducen antes de guardarse, para que añadirlas nunca impida a este dispositivo recordar por dónde vas.',
  'gallery.refused.notAnImage':
    'Ese fichero no es una imagen que este navegador pueda abrir, así que no se guardó nada.',
  'gallery.refused.tooLarge':
    'Esa fotografía tiene demasiado detalle para guardarse a este tamaño, incluso reducida, así que no se guardó nada. Una imagen con menos detalle fino sí cabrá.',
  'gallery.refused.full':
    'La galería está llena. Quita una fotografía que ya no necesites e inténtalo de nuevo.',
  'gallery.refused.storage':
    'Este dispositivo no quiso guardar esa fotografía, así que no se añadió. Todo lo que ya había sigue intacto.',
  'gallery.unreadable':
    'Aquí hay algo guardado que este navegador no puede leer. Se ha dejado exactamente como estaba.',
  'gallery.caption.add': 'Di algo sobre esta fotografía',
  'gallery.description': 'Una fotografía que añadiste a tu galería.',
  'gallery.needsScripts':
    'Para añadir fotografías hacen falta los scripts, que están desactivados. Todo lo demás de esta página funciona sin ellos.',
  'gallery.remove': 'Quitar esta fotografía',
  'gallery.remove.confirm':
    '¿Quitar esta fotografía? Un paso se puede volver a andar; una fotografía no se puede volver a tomar.',
  'progress.cannotBeUndoneWithGallery':
    'Esto no se puede deshacer, y también quita las fotografías de tu galería.',
  'a11y.skipToContent': 'Saltar a la lección',

  'nav.label': 'Secciones del curso',
  'nav.course': 'Curso',
  'nav.designs': 'Diseños',
  'nav.workshop': 'Mi taller',
  'nav.project': 'Proyecto',
  'nav.current': 'Sección actual',
  'workshop.heading': 'Mi taller',
  'workshop.intro': 'Todo lo que has hecho hasta ahora. Nada de esto baja nunca.',
  'momentum.stepsTaken': 'Pasos dados',
  'momentum.lessonsFinished': 'Lecciones terminadas',
  'momentum.piecesYouCanMake': 'Piezas que sabes hacer',
  'momentum.yourPhotographs': 'Tus fotos',
  'momentum.piecesHeading': 'Piezas que sabes hacer',
  'momentum.nothingYet': 'Aquí va tu primer paso. Abre una lección y empieza.',
  'resume.continueHeading': 'Sigue donde lo dejaste',
  'resume.continueAction': 'Seguir',
  'resume.startHeading': 'Empieza por aquí',
  'resume.startAction': 'Abrir esta lección',
  'resume.finishedHeading': 'Has terminado todas las lecciones',
  'resume.finishedBody': 'El proyecto final te espera cuando quieras.',
  'resume.projectAction': 'Abrir el proyecto final',
  'resume.stepsLeft.one': 'queda {count} paso',
  'resume.stepsLeft.other': 'quedan {count} pasos',
  'resume.minutesLeft.one': 'unos {count} minuto',
  'resume.minutesLeft.other': 'unos {count} minutos',
  'unit.finished': 'Terminada',
  'unit.lessonsHeading': 'Lecciones de esta unidad',
  'checkpoint.noGrade': 'Sin nota. Nadie guarda tus errores.',
  'offline.storedCopy':
    'Estás sin conexión. Esta es la copia guardada en tu dispositivo la última vez que la abriste.',

  'app.title': 'Curso de fondant y porcelanicrón',
  'app.name': 'Curso de fondant y porcelanicrón',
  // This half is NOT an untranslated string left behind: "fondant" is the same word in Spanish.
  // "Porcelanicrón" is thirteen characters and truncates under an icon, and "Curso" alone says
  // nothing about what the course teaches. Confirmed on a device by a person, not by a gate.
  'app.shortName': 'Fondant',
  'app.description':
    'Aprende a hacer decoraciones a mano en fondant y porcelanicrón, paso a paso.',

  // ── Spec 017: paid access ──
  'gate.displacedHeading': 'Has iniciado sesión en otro sitio',
  'gate.displacedBody':
    'Tu curso está abierto en otro dispositivo, así que este se cerró. Solo puede haber un dispositivo con la sesión iniciada a la vez.',
  'gate.displacedAction': 'Iniciar sesión otra vez en este dispositivo',
  'gate.strangerBody':
    'Inicia sesión para abrir el curso. Si aún no lo has comprado, esta página explica qué enseña y cuánto cuesta.',
  'gate.unavailableBody':
    'Ahora mismo el curso no se puede abrir. Es un fallo nuestro, no un problema con tu compra, y no se pierde nada de lo que has pagado.',
  // Spec 017, FR-049.
  'gate.signedOutBody':
    'Has cerrado la sesión en este dispositivo, y las lecciones que estaban guardadas en él para usarlas sin conexión se han borrado. Tu progreso, tus comprobaciones y tus fotografías siguen intactos.',
  'signOut.action': 'Cerrar la sesión en este dispositivo',
  // ── El correo de bienvenida y el control de compra. Spec 017, fase 7. ─────────────────────────
  'email.welcomeSubject': 'Bienvenido al Curso de Manualidades: tu acceso está listo',
  'email.welcomeGreeting': 'Gracias por comprar el Curso de Manualidades.',
  'email.welcomeBody':
    'Tu pago se realizó y tu acceso está listo. Tienes el curso entero: todas las lecciones, todos los diseños, las plantillas para imprimir y el proyecto final, en español y en inglés.',
  'email.codeIs': 'Tu código para entrar es {code}',
  'email.codeLater':
    'Entra en la página de acceso y pide un código. Hace un momento se pidió uno para este correo, así que si no lo ves, espera unos minutos y vuelve a pedirlo.',
  'email.codeLifetime':
    'El código vale quince minutos y sirve en cualquier dispositivo. Puedes pedir otro cuando lo necesites.',
  'email.oneDevice':
    'Tu compra entra en un dispositivo a la vez. Si entras en otro, aquí se cierra la sesión, y los dos dispositivos se enteran.',
  'buy.action': 'Comprar el acceso',
  'buy.notAvailable':
    'Ahora mismo no se puede comprar. Es un fallo nuestro, no un problema con tu tarjeta. Inténtalo de nuevo en un rato.',
  'signOut.explains':
    'Esto borra las lecciones guardadas en este dispositivo para usarlas sin conexión. No toca tu progreso ni tus fotografías, y puedes volver a entrar cuando quieras.',
  'gate.closedAnother':
    'Se cerró la sesión en tu otro dispositivo, porque solo puede haber un dispositivo con la sesión iniciada a la vez.',
  'signIn.heading': 'Iniciar sesión',
  'signIn.intro':
    'Escribe la dirección con la que compraste el curso. Te enviaremos un código para escribirlo aquí.',
  'signIn.addressLabel': 'Correo electrónico',
  'signIn.sendCode': 'Envíame un código',
  'signIn.codeLabel': 'El código del correo',
  'signIn.submitCode': 'Abrir el curso',
  'signIn.sent':
    'Si esa dirección compró el curso, ya va un código en camino. Sirve durante quince minutos.',
  'signIn.wrongCode':
    'Ese código no es correcto. Revisa el correo y vuelve a intentarlo.',
  'signIn.expiredCode': 'Ese código ya caducó. Pide uno nuevo.',
  'signIn.tooManyAttempts':
    'Ese código se ha intentado demasiadas veces y ya no sirve. Pide uno nuevo.',
  'signIn.throttled':
    'Ya se han enviado varios códigos a esa dirección. Espera un poco y vuelve a pedirlo.',
  'signIn.codeFromAnotherDevice':
    'El código sirve en cualquier dispositivo, no solo en el que recibió el correo.',
  'payment.heading': 'Tu pago',
  'payment.approved':
    'Tu pago se completó. Revisa tu correo: ahí está el código que abre el curso.',
  'payment.declined':
    'El pago no se completó y no se cobró nada. Puedes intentarlo otra vez.',
  'payment.notYetKnown':
    'Todavía no sabemos el resultado. Tu banco aún no nos ha dicho nada y te escribiremos en cuanto lo haga.',
  'payment.backToWelcome': 'Volver a la página del curso',
  'welcome.heading': 'Fondant y porcelanicrón, hechos a mano',
  'welcome.intro':
    'Un curso que te enseña a hacer decoraciones a mano, paso a paso, con una foto de cada paso.',
  // ── La portada. Spec 017, fase 6. ─────────────────────────────────────────────────────────────
  'welcome.teaches':
    'Un curso para hacer decoraciones a mano, en fondant y en porcelanicrón. Aprendes a amasar, teñir, cortar y modelar la pasta hasta convertirla en flores, figuras y letras, y a rematar una pieza lo bastante bien como para ponerla delante de alguien.',
  'welcome.seeHeading': 'Lo que vas a hacer',
  'welcome.seeBody':
    'Cada foto de aquí es una pieza que el curso enseña, fotografiada para este curso. Ninguna es de banco de imágenes.',
  'welcome.insideHeading': 'Qué hay dentro',
  'welcome.lessonsInside.one': '{count} lección, fotografiada paso a paso',
  'welcome.lessonsInside.other': '{count} lecciones, fotografiadas paso a paso',
  'welcome.designsInside.one':
    '{count} diseño para hacer, con su material y su dificultad',
  'welcome.designsInside.other':
    '{count} diseños para hacer, cada uno con su material y su dificultad',
  'welcome.templatesInside.one':
    '{count} plantilla para imprimir, a su tamaño real en A4 o carta',
  'welcome.templatesInside.other':
    '{count} plantillas para imprimir, a su tamaño real en A4 o carta',
  'welcome.checkpointsInside':
    'Una comprobación de práctica en cada lección, para cazar los fallos antes de que la pasta seque',
  'welcome.projectInside':
    'Un proyecto final que junta las lecciones en una pieza terminada',
  'welcome.galleryInside':
    'Un sitio donde guardar fotos de lo que haces, en tu propio dispositivo',
  'welcome.offlineInside':
    'Cada lección que hayas abierto se sigue leyendo sin conexión, que es lo que importa cuando tienes las manos llenas de pasta',
  'welcome.bilingualInside':
    'El curso entero en español y en inglés, y se cambia cuando quieras',
  'welcome.priceHeading': 'Cuánto cuesta',
  'welcome.price': '$10.000 COP',
  'welcome.buys':
    'Un solo pago por el curso entero. No hay suscripción, no se renueva nada y el acceso no caduca.',
  'welcome.notBuysHeading': 'Qué no incluye',
  'welcome.notBuys':
    'No se te envía ningún material, herramienta ni ingrediente: esos los compras tú, y cada lección dice lo que hace falta. No hay profesor a quien escribir, ni certificado, ni corrección de tu trabajo, ni grupo privado. Lo que compras es el curso tal y como está en esta página.',
  'welcome.withdrawalHeading': 'Si cambias de idea',
  // FR-012b. Cinco días, decididos el 2027-01-01. En palabras y no en cifra: ver en.ts.
  'welcome.withdrawal':
    'Puedes pedir la devolución completa dentro de los cinco días siguientes a la compra, por el motivo que sea, escribiendo a la dirección que aparece en tu recibo. Te devolvemos el importe entero y no te pedimos explicaciones.',
  'welcome.oneSessionHeading': 'Un dispositivo a la vez',
  'welcome.oneSession':
    'Tu compra entra en un dispositivo a la vez. Si entras en otro, aquí se cierra la sesión, y los dos dispositivos se enteran. Puedes ir y venir entre el móvil, la tableta y el ordenador todas las veces que quieras.',
  'welcome.sharingLimit':
    'Esto evita que una misma compra la lean varias personas a la vez. No hace que el curso sea imposible de compartir, y no vamos a decir lo contrario.',
  'welcome.addressHeading': 'Qué guardamos',
  'welcome.addressHolds':
    'Tu correo es lo único que sostiene tu acceso. Te enviamos un código cuando entras. No vemos tu tarjeta: esa se queda en la pasarela de pago.',
  'welcome.removal':
    'Puedes pedirnos que borremos tu correo cuando quieras, y lo haremos. Hacerlo termina tu acceso, porque el correo es lo que lo sostiene. Del pago sí guardamos constancia — la referencia, el importe y la fecha — porque eso es el recibo, y borrarlo nos dejaría sin poder responder a una pregunta sobre tu propia compra.',
  'welcome.signInLink': '¿Ya lo compraste? Inicia sesión',
} as const satisfies MessageCatalogue;
