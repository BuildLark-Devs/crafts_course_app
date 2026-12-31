import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 10. Letters, numbers and a plaque to put them on.
 *
 * The lesson the one new printable sheet belongs to: letters and numbers are the one thing here a
 * learner genuinely works to a printed measurement, which is why `fondant-letter-template` exists and
 * why no other new lesson has a sheet. It is a SIZE GUIDE and not an outline, because an outline
 * carries one letter and a learner’s initial is their own. The blade hazard arrives with the craft knife at step 4, and the
 * precaution precedes the instruction, as it does on every hazardous step in this course.
 */
export const cutLettersAndNumbers: AuthoredLesson = {
  id: 'cut-letters-and-numbers',
  title: { en: 'Cut letters and numbers', es: 'Letras y números recortados' },
  objective: {
    en: 'Letters and numbers whose strokes stay the width you drew them, and a plaque to set them on.',
    es: 'Letras y números cuyos trazos conservan el grosor con el que los dibujaste, y un cartel donde ponerlos.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  cover: {
    asset: 'cut-letters-and-numbers-cover',
    alt: {
      en: 'A cut initial, a cut number and a small bordered plaque resting together, every edge clean and square.',
      es: 'Una inicial recortada, un número recortado y un cartel pequeño con filete, juntos, con todos los bordes limpios y en ángulo.',
    },
  },
  materials: [
    {
      material: 'fondant-paste',
      quantity: { amount: 150, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'craft-knife', 'palette-knife', 'smoother'],
  templates: ['fondant-letter-template'],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll the paste to an even thickness and smooth the top. Letters show every ripple a sheet has.',
        es: 'Estira la pasta a un grosor parejo y alisa la cara de arriba. Las letras delatan cualquier ondulación de la lámina.',
      },
      hazards: [],
      image: {
        asset: 'cut-letters-and-numbers-1',
        alt: {
          en: 'A sheet of fondant rolled out to an even thickness, its surface smoothed flat.',
          es: 'Una lámina de fondant estirada a grosor parejo, con la superficie alisada.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Leave the sheet until it loses its shine and feels firm to a fingertip. Everything else in this lesson depends on this wait.',
        es: 'Deja la lámina hasta que pierda el brillo y se note firme a la yema. Todo lo demás de esta lección depende de esta espera.',
      },
      hazards: [],
      durationMinutes: 10,
      image: {
        asset: 'cut-letters-and-numbers-2',
        alt: {
          en: 'A sheet of fondant resting untouched, its surface just beginning to firm and lose its shine.',
          es: 'Una lámina de fondant reposando sin que nadie la toque, con la superficie empezando a firmarse y a perder el brillo.',
        },
      },
      tip: {
        en: 'Too long and the sheet cracks as you cut; the window is wide, but it is a window.',
        es: 'Si esperas de más la lámina se agrieta al cortar; la ventana es amplia, pero es una ventana.',
      },
    },
    {
      position: 3,
      template: 'fondant-letter-template',
      instruction: {
        en: 'Print the sheet at its natural size and check its square with a ruler. Lay the firmed paste over it to compare the height and the stroke width before you cut anything.',
        es: 'Imprime la plantilla a tamaño real y comprueba su cuadrado con una regla. Pon encima la pasta ya firme para comparar la altura y el grosor del trazo antes de cortar nada.',
      },
      hazards: [],
      image: {
        asset: 'cut-letters-and-numbers-3',
        alt: {
          en: 'A printed size guide lying under a firmed sheet of fondant, its lines visible through the paste.',
          es: 'Una guía de tamaño impresa debajo de una lámina de fondant ya firme, con sus líneas visibles a través de la pasta.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Cut the letter following the line, drawing the blade once along each stroke rather than sawing.',
        es: 'Corta la letra siguiendo la línea, pasando la hoja una sola vez por cada trazo en lugar de serrar.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'cut-letters-and-numbers-4',
        alt: {
          en: 'A single fondant letter cut out and lifted clear, its strokes even and its corners sharp.',
          es: 'Una letra de fondant recortada y ya levantada, con los trazos parejos y las esquinas vivas.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Smooth away the faint drag the blade leaves along each cut edge with a fingertip.',
        es: 'Alisa con la yema el leve arrastre que deja la hoja a lo largo de cada borde cortado.',
      },
      hazards: [],
      image: {
        asset: 'cut-letters-and-numbers-5',
        alt: {
          en: 'A cut fondant letter resting alone, the drag of the blade smoothed away from its edges.',
          es: 'Una letra de fondant recortada reposando sola, con el arrastre de la hoja ya alisado en los bordes.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Cut a number the same way, and keep its strokes the same width as the letter’s so the two read as a set.',
        es: 'Corta un número igual, y mantén sus trazos del mismo grosor que los de la letra para que los dos se lean como un conjunto.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'cut-letters-and-numbers-6',
        alt: {
          en: 'A cut fondant number, its strokes the same width as the letter beside it.',
          es: 'Un número de fondant recortado, con los trazos del mismo grosor que la letra de al lado.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Cut a rectangle from the same sheet with square corners, drawing each of the four cuts once.',
        es: 'Corta de la misma lámina un rectángulo con las esquinas en ángulo, pasando una sola vez por cada uno de los cuatro cortes.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'cut-letters-and-numbers-7',
        alt: {
          en: 'A fondant rectangle cut from the sheet with square corners, lying flat and clean.',
          es: 'Un rectángulo de fondant recortado de la lámina con las esquinas en ángulo, plano y limpio.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Press a shallow line just inside the rectangle’s edge, all the way round, with the back of the palette knife. That line is the border.',
        es: 'Marca un filete suave justo por dentro del borde del rectángulo, dando toda la vuelta, con el canto de la espátula. Esa línea es el filete.',
      },
      hazards: [],
      image: {
        asset: 'cut-letters-and-numbers-8',
        alt: {
          en: 'A finished fondant plaque with a shallow line pressed in just inside its edge, forming a border.',
          es: 'Un cartel de fondant terminado con un filete suave marcado justo por dentro del borde.',
        },
      },
      tip: {
        en: 'In cold porcelain the same cuts work and the paste firms harder, so cut sooner rather than later.',
        es: 'En porcelanicrón los mismos cortes funcionan y la pasta endurece más, así que corta antes y no después.',
      },
    },
  ],
  produces: ['fondant-initial', 'fondant-number', 'fondant-name-plaque'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'why-wait',
        step: 2,
        prompt: {
          en: 'Why does the sheet rest before anything is cut?',
          es: '¿Por qué reposa la lámina antes de cortar nada?',
        },
        answer: 'so-strokes-hold',
        options: [
          {
            id: 'so-strokes-hold',
            label: {
              en: 'So the strokes keep the width they were cut.',
              es: 'Para que los trazos conserven el grosor con el que se cortaron.',
            },
            reason: {
              en: 'Soft paste spreads under the blade, so a stroke cut at two millimetres finishes wider than two and with rounded corners.',
              es: 'La pasta blanda se extiende bajo la hoja, así que un trazo cortado a dos milímetros acaba más ancho de dos y con las esquinas redondeadas.',
            },
          },
          {
            id: 'to-dry-out',
            label: {
              en: 'So the paste dries out completely.',
              es: 'Para que la pasta se seque del todo.',
            },
            reason: {
              en: 'Dry right through it cracks as the blade goes in. Firm is the state wanted, not dry.',
              es: 'Seca del todo se agrieta al entrar la hoja. Lo que se busca es firme, no seco.',
            },
          },
          {
            id: 'to-stick',
            label: {
              en: 'So it sticks to the template.',
              es: 'Para que se pegue a la plantilla.',
            },
            reason: {
              en: 'The template goes under the paste and must not stick to it at all; that is why the sheet is dusted.',
              es: 'La plantilla va debajo de la pasta y no debe pegarse en absoluto; para eso se espolvorea la lámina.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'one-pass',
        step: 4,
        prompt: {
          en: 'How many times does the blade travel along one stroke?',
          es: '¿Cuántas veces pasa la hoja por un mismo trazo?',
        },
        answer: 'once',
        options: [
          {
            id: 'once',
            label: {
              en: 'Once, drawn through in a single movement.',
              es: 'Una, pasando de un solo movimiento.',
            },
            reason: {
              en: 'A second pass never lands exactly on the first, and the gap between them is the furred edge.',
              es: 'La segunda pasada nunca cae justo sobre la primera, y la diferencia entre las dos es el borde deshilachado.',
            },
          },
          {
            id: 'sawing',
            label: {
              en: 'Back and forth, like a saw.',
              es: 'De ida y vuelta, como una sierra.',
            },
            reason: {
              en: 'Sawing tears rather than cuts, which is the one thing a firmed sheet was prepared to avoid.',
              es: 'Serrar desgarra en vez de cortar, que es justo lo que se preparó la lámina firme para evitar.',
            },
          },
          {
            id: 'twice',
            label: {
              en: 'Twice, to be sure it is through.',
              es: 'Dos, para asegurarse de que ha pasado.',
            },
            reason: {
              en: 'If one pass did not go through, the paste was too thick or the blade too blunt; a second pass fixes neither.',
              es: 'Si una pasada no atravesó, la pasta era demasiado gruesa o la hoja estaba roma; una segunda no arregla ninguna de las dos cosas.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-letter',
        step: 2,
        prompt: {
          en: 'Which letter was cut after the sheet had firmed?',
          es: '¿Qué letra se cortó después de firmarse la lámina?',
        },
        answer: 'crisp',
        options: [
          {
            id: 'spread',
            label: {
              en: 'The one with bulging strokes and rounded corners.',
              es: 'La de trazos abultados y esquinas redondeadas.',
            },
            reason: {
              en: 'Soft paste moves away from the blade on both sides, so every stroke finishes wider than it was drawn and no corner stays square.',
              es: 'La pasta blanda se aparta de la hoja por los dos lados, así que cada trazo acaba más ancho de lo dibujado y ninguna esquina se queda en ángulo.',
            },
            image: {
              asset: 'checkpoint-letter-spread',
              alt: {
                en: 'A fondant letter cut while the paste was still soft, its strokes spread and bulging and its corners rounded over.',
                es: 'Una letra de fondant cortada con la pasta todavía blanda, con los trazos extendidos y abultados y las esquinas redondeadas.',
              },
            },
          },
          {
            id: 'crisp',
            label: {
              en: 'The one whose corners are square.',
              es: 'La que tiene las esquinas en ángulo.',
            },
            reason: {
              en: 'A firmed sheet holds still under the blade, which is why this lesson spends a whole step waiting rather than doing.',
              es: 'Una lámina ya firme se queda quieta bajo la hoja, y por eso esta lección dedica un paso entero a esperar en vez de a hacer algo.',
            },
            image: {
              asset: 'checkpoint-letter-crisp',
              alt: {
                en: 'A fondant letter cut after the paste had firmed, its strokes the width they were drawn and its corners square.',
                es: 'Una letra de fondant cortada después de firmarse la pasta, con los trazos del grosor dibujado y las esquinas en ángulo.',
              },
            },
          },
        ],
      },
    ],
  },
};
