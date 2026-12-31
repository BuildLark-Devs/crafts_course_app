import type { AssetManifest, Catalogue, Course } from '../../src/core/index';

/**
 * The fixture course.
 *
 * Small, complete, and exercising all eleven entity types. It lives here rather than in
 * `src/content` for two reasons: the layer rules make `src/app` the only importer of
 * `src/content`, so a fixture there would be unreachable from tests; and this is not course
 * material, so it must never ship to a learner (research D6).
 *
 * Every text field carries both languages, as spec 003 requires. The text is still placeholder and
 * the Spanish is a plain translation of it: inventing lesson material here would be inventing course
 * content, which is spec 006's work.
 */

export const catalogue: Catalogue = {
  crafts: [
    { id: 'fondant', name: { en: 'Fondant', es: 'Fondant' } },
    { id: 'cold-porcelain', name: { en: 'Cold porcelain', es: 'Porcelanicrón' } },
  ],
  occasions: [
    { id: 'birthday', name: { en: 'Birthday', es: 'Cumpleaños' } },
    { id: 'wedding', name: { en: 'Wedding', es: 'Boda' } },
  ],
  materials: [
    {
      id: 'fondant-paste',
      name: { en: 'Fondant paste', es: 'Pasta de fondant' },
      edible: true,
    },
    { id: 'gum-paste', name: { en: 'Gum paste', es: 'Goma pastelera' }, edible: true },
    { id: 'cornstarch', name: { en: 'Cornstarch', es: 'Maicena' }, edible: true },
    {
      id: 'cold-porcelain-paste',
      name: { en: 'Cold porcelain paste', es: 'Masa de porcelanicrón' },
      edible: false,
    },
    {
      id: 'craft-glue',
      name: { en: 'Craft glue', es: 'Pegante de manualidades' },
      edible: false,
    },
  ],
  tools: [
    { id: 'rolling-pin', name: { en: 'Rolling pin', es: 'Rodillo' } },
    { id: 'ball-tool', name: { en: 'Ball tool', es: 'Bolillo' } },
    { id: 'craft-knife', name: { en: 'Craft knife', es: 'Bisturí' } },
  ],
  templates: [
    {
      id: 'petal-template',
      kind: 'outline',
      name: { en: 'Petal outlines', es: 'Contornos de pétalo' },
      decoration: 'fondant-rose',
      widthMm: 120,
      heightMm: 90,
      asset: 'petal-outlines-a4',
    },
  ],
  decorations: [
    {
      id: 'fondant-rose',
      name: { en: 'Fondant rose', es: 'Rosa de fondant' },
      craft: 'fondant',
      materials: ['fondant-paste', 'cornstarch'],
      occasions: ['birthday', 'wedding'],
      edible: true,
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A fondant rose with layered petals.',
          es: 'Una rosa de fondant con petalos superpuestos.',
        },
      },
    },
    {
      id: 'porcelain-figure',
      name: { en: 'Cold porcelain figure', es: 'Figura de porcelanicrón' },
      craft: 'cold-porcelain',
      materials: ['cold-porcelain-paste', 'craft-glue'],
      occasions: ['birthday'],
      edible: false,
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A small cold porcelain figure. Not edible.',
          es: 'Una figurita de porcelanicron. No comestible.',
        },
      },
    },
  ],
};

export const course: Course = {
  id: 'crafts-course',
  title: { en: 'Crafts course', es: 'Curso de manualidades' },
  description: {
    en: 'Placeholder description for the fixture course.',
    es: 'Descripción provisional del curso de prueba.',
  },
  units: [
    {
      id: 'first-shapes',
      title: { en: 'First shapes', es: 'Primeras formas' },
      summary: {
        en: 'Placeholder summary for the fixture unit.',
        es: 'Resumen provisional de la unidad de prueba.',
      },
      difficulty: 'beginner',
      lessons: [
        {
          id: 'fondant-rose-lesson',
          title: { en: 'A fondant rose', es: 'Una rosa de fondant' },
          objective: {
            en: 'A rose that can sit on a cake and be eaten with it.',
            es: 'Una rosa que se puede poner sobre una torta y comer con ella.',
          },
          craft: 'fondant',
          difficulty: 'beginner',
          estimatedMinutes: 45,
          cover: {
            asset: 'placeholder-step',
            alt: {
              en: 'Fixture cover. The fixture declares its own manifest and needs no file on disk.',
              es: 'Portada de la fixture. La fixture declara su propio manifiesto y no necesita fichero en disco.',
            },
          },
          materials: [
            {
              material: 'fondant-paste',
              quantity: { amount: 200, unit: 'g' },
              // Gum paste is also edible, so this substitution does not change what the result is.
              substitutes: ['gum-paste'],
            },
            {
              material: 'cornstarch',
              quantity: { amount: 20, unit: 'g' },
              substitutes: [],
            },
          ],
          tools: ['rolling-pin', 'craft-knife'],
          templates: ['petal-template'],
          steps: [
            {
              position: 1,
              instruction: {
                en: 'Knead the paste until it stops cracking at the edges.',
                es: 'Amasa la pasta hasta que deje de agrietarse en los bordes.',
              },
              hazards: [],
              durationMinutes: 5,
            },
            {
              position: 2,
              instruction: {
                en: 'Roll it thin enough to see your hand through it.',
                es: 'Extiéndela tan delgada que puedas ver tu mano a través.',
              },
              image: {
                asset: 'placeholder-step',
                alt: {
                  en: 'A thin sheet of paste with a hand visible behind it.',
                  es: 'Una lámina delgada de pasta con una mano visible por detrás.',
                },
              },
              hazards: [],
              tip: {
                en: 'Dust the board with cornstarch, not with more paste.',
                es: 'Espolvorea la tabla con maicena, no con más pasta.',
              },
            },
            {
              position: 3,
              instruction: {
                en: 'Cut the petals around the template.',
                es: 'Corta los pétalos siguiendo el contorno.',
              },
              hazards: ['blade'],
              precaution: {
                en: 'The knife is sharp. Cut away from your fingers and onto the board.',
                es: 'La cuchilla está afilada. Corta en dirección contraria a tus dedos y apoyando sobre la tabla.',
              },
            },
          ],
          produces: ['fondant-rose'],
          // One text question and one comparison, which is the smallest valid checkpoint once
          // R-CHECKPOINT-NO-COMPARISON exists. The two halves point at two manifest entries rather
          // than one used twice, so a test can break one half and leave the other resolving.
          checkpoint: {
            questions: [
              {
                kind: 'text',
                id: 'thin-enough',
                step: 2,
                prompt: {
                  en: 'How thin is thin enough?',
                  es: '¿Cuánto es lo bastante delgado?',
                },
                answer: 'see-hand',
                options: [
                  {
                    id: 'see-hand',
                    label: {
                      en: 'Thin enough to see your hand through it.',
                      es: 'Tan delgada que puedas ver tu mano a través.',
                    },
                    reason: {
                      en: 'That is the test the step gives, and it needs no ruler.',
                      es: 'Es la prueba que da el paso, y no hace falta regla.',
                    },
                  },
                  {
                    id: 'two-fingers',
                    label: {
                      en: 'About two fingers thick.',
                      es: 'Como dos dedos de grosor.',
                    },
                    reason: {
                      en: 'A petal that thick will not bend into a curl.',
                      es: 'Un pétalo así de grueso no se curva.',
                    },
                  },
                ],
              },
              {
                kind: 'comparison',
                id: 'which-one-rose',
                step: 2,
                prompt: { en: 'Which one is right?', es: '¿Cuál está bien?' },
                answer: 'right',
                options: [
                  {
                    id: 'right',
                    label: { en: 'The first one.', es: 'La primera.' },
                    reason: {
                      en: 'Because the step says so.',
                      es: 'Porque lo dice el paso.',
                    },
                    image: {
                      asset: 'placeholder-step',
                      alt: {
                        en: 'Fixture comparison, correct half. The fixture needs no file on disk.',
                        es: 'Comparacion de la fixture, mitad correcta. La fixture no necesita fichero en disco.',
                      },
                    },
                  },
                  {
                    id: 'wrong',
                    label: { en: 'The other one.', es: 'La otra.' },
                    reason: {
                      en: 'Because the step says otherwise.',
                      es: 'Porque el paso dice lo contrario.',
                    },
                    image: {
                      asset: 'placeholder-comparison',
                      alt: {
                        en: 'Fixture comparison, wrong half. The fixture needs no file on disk.',
                        es: 'Comparacion de la fixture, mitad equivocada. La fixture no necesita fichero en disco.',
                      },
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'porcelain-figure-lesson',
          title: { en: 'A cold porcelain figure', es: 'Una figura de porcelanicrón' },
          objective: {
            en: 'A figure that keeps its shape and is never eaten.',
            es: 'Una figura que conserva su forma y que nunca se come.',
          },
          craft: 'cold-porcelain',
          difficulty: 'intermediate',
          estimatedMinutes: 90,
          cover: {
            asset: 'placeholder-step',
            alt: {
              en: 'Fixture cover. The fixture declares its own manifest and needs no file on disk.',
              es: 'Portada de la fixture. La fixture declara su propio manifiesto y no necesita fichero en disco.',
            },
          },
          materials: [
            {
              material: 'cold-porcelain-paste',
              quantity: { amount: 150, unit: 'g' },
              substitutes: [],
            },
            {
              material: 'craft-glue',
              quantity: { amount: 10, unit: 'ml' },
              substitutes: [],
            },
          ],
          tools: ['ball-tool'],
          templates: [],
          steps: [
            {
              position: 1,
              instruction: {
                en: 'Shape the body around a length of wire.',
                es: 'Moldea el cuerpo alrededor de un trozo de alambre.',
              },
              hazards: ['wire'],
              precaution: {
                en: 'Cut the wire before you shape it, and turn the cut ends inwards.',
                es: 'Corta el alambre antes de moldearlo y dobla las puntas hacia adentro.',
              },
            },
            {
              position: 2,
              instruction: {
                en: 'Leave it to dry away from food and out of reach of children.',
                es: 'Déjala secar lejos de los alimentos y fuera del alcance de los niños.',
              },
              hazards: [],
            },
          ],
          produces: ['porcelain-figure'],
          checkpoint: {
            questions: [
              {
                kind: 'text',
                id: 'where-to-dry',
                step: 2,
                prompt: {
                  en: 'Where does the figure dry?',
                  es: '¿Dónde se seca la figura?',
                },
                answer: 'away-from-food',
                options: [
                  {
                    id: 'away-from-food',
                    label: {
                      en: 'Away from food and out of reach of children.',
                      es: 'Lejos de los alimentos y fuera del alcance de los niños.',
                    },
                    reason: {
                      en: 'Cold porcelain is not edible, and a drying figure looks like a sweet.',
                      es: 'El porcelanicrón no se come, y una figura secándose parece un dulce.',
                    },
                  },
                  {
                    id: 'on-the-table',
                    label: {
                      en: 'On the kitchen table, beside the cake.',
                      es: 'En la mesa de la cocina, junto a la torta.',
                    },
                    reason: {
                      en: 'Beside something edible is exactly where it must not be.',
                      es: 'Junto a algo comestible es justo donde no debe estar.',
                    },
                  },
                ],
              },
              {
                kind: 'comparison',
                id: 'which-one-figure',
                step: 2,
                prompt: { en: 'Which one is right?', es: '¿Cuál está bien?' },
                answer: 'right',
                options: [
                  {
                    id: 'right',
                    label: { en: 'The first one.', es: 'La primera.' },
                    reason: {
                      en: 'Because the step says so.',
                      es: 'Porque lo dice el paso.',
                    },
                    image: {
                      asset: 'placeholder-step',
                      alt: {
                        en: 'Fixture comparison, correct half. The fixture needs no file on disk.',
                        es: 'Comparacion de la fixture, mitad correcta. La fixture no necesita fichero en disco.',
                      },
                    },
                  },
                  {
                    id: 'wrong',
                    label: { en: 'The other one.', es: 'La otra.' },
                    reason: {
                      en: 'Because the step says otherwise.',
                      es: 'Porque el paso dice lo contrario.',
                    },
                    image: {
                      asset: 'placeholder-comparison',
                      alt: {
                        en: 'Fixture comparison, wrong half. The fixture needs no file on disk.',
                        es: 'Comparacion de la fixture, mitad equivocada. La fixture no necesita fichero en disco.',
                      },
                    },
                  },
                ],
              },
            ],
          },
        },
      ],
    },
  ],
  // Required since spec 011. The fixture needs one so the now-required field is satisfied; rule R6
  // keeps this file importing `core` only, so the assets it names are the fixture's own.
  finalProject: {
    id: 'sample-project',
    title: { en: 'Sample final project', es: 'Proyecto final de prueba' },
    brief: {
      en: 'Placeholder brief for the fixture project.',
      es: 'Resumen provisional del proyecto de prueba.',
    },
    image: {
      asset: 'placeholder-step',
      alt: { en: 'Placeholder project picture.', es: 'Imagen provisional del proyecto.' },
    },
    produces: ['fondant-rose'],
    // Inedible, so that marking any decoration inedible cannot contradict the project and make an
    // unrelated case fail. Spec 002's `accepts a decoration marked inedible however it is made`
    // does exactly that to `fondant-rose`, and with an edible project here it began failing on
    // R-PROJECT-EDIBLE-FROM-INEDIBLE -- a true positive about a bundle the case had made
    // inconsistent in a second way it never meant to. Inedible is always accepted, so this keeps the
    // fixture's cases independent of each other. The two cases that do test the rule set the flag
    // themselves.
    edible: false,
    // Two items, not one. With a single item, dropping the last one from the engine's mapping
    // leaves nothing, so the order assertion fails alongside the count guard and the guard cannot be
    // shown to be the one that catches it. Two makes that demonstration honest.
    checklist: [
      {
        lesson: 'fondant-rose-lesson',
        contribution: {
          en: 'Placeholder contribution for the fixture checklist.',
          es: 'Aportación provisional de la lista de prueba.',
        },
      },
      {
        lesson: 'porcelain-figure-lesson',
        contribution: {
          en: 'A second placeholder contribution, so the count guard can be broken on its own.',
          es: 'Una segunda aportación provisional, para poder romper la guarda de recuento sola.',
        },
      },
    ],
    examples: [
      {
        id: 'sample-stage',
        stage: { en: 'Placeholder stage.', es: 'Etapa provisional.' },
        image: {
          asset: 'placeholder-step',
          alt: {
            en: 'Placeholder stage picture.',
            es: 'Imagen provisional de la etapa.',
          },
        },
      },
    ],
  },
};

/**
 * The assets the fixture's content names.
 *
 * Declared here rather than imported from `src/content`, because rule R6 keeps this file importing
 * `core` only. The dimensions are a fixture's dimensions: nothing reads them for layout here.
 */
export const assets: AssetManifest = [
  {
    id: 'placeholder-step',
    file: 'assets/line-art/placeholder-step.svg',
    kind: 'line-art',
    format: 'svg',
    width: 160,
    height: 120,
    bytes: 886,
    origin: 'fixture',
  },
  {
    id: 'petal-outlines-a4',
    // `drawn` rather than `fixture`: R-TEMPLATE-NOT-DRAWN refuses a template whose asset was not
    // drawn, and this fixture stands in for a real printable sheet.
    file: 'assets/line-art/petal-outlines-a4.svg',
    kind: 'line-art',
    format: 'svg',
    width: 595,
    height: 842,
    bytes: 1024,
    origin: 'drawn',
  },
  {
    // The second half of a fixture comparison. Last rather than first, because
    // tests/unit/content-validation.test.ts addresses manifest entries by index — `at(draft.assets,
    // 1, 'the template asset')` is petal-outlines-a4 — and inserting at the front renumbered them
    // silently. Two entries rather than one used twice, so a test can point one half at an
    // undeclared asset and leave the other half resolving.
    id: 'placeholder-comparison',
    file: 'assets/line-art/placeholder-step.svg',
    kind: 'line-art',
    format: 'svg',
    width: 160,
    height: 120,
    bytes: 886,
    origin: 'fixture',
  },
];

/** The fixture as the validator takes it. */
export const sampleBundle = { course, catalogue, assets };
