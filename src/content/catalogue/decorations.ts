import type { AuthoredDecoration } from '../authoring';

/**
 * What a learner ends up with.
 *
 * Ten, where spec 004's placeholder had one, and the shape of the list is the teaching. The four
 * lessons that work with either paste produce a **pair**: the same object in fondant, which is
 * edible, and in cold porcelain, which is not. They appear side by side on one page with opposite
 * `edible` values, which states the distinction this unit exists to teach better than any sentence
 * could — and states it as data the build checks rather than prose an author might forget.
 *
 * Every reference is checked against what this content declares.
 */
export const DECORATIONS = [
  {
    id: 'fondant-disc',
    name: { en: 'Fondant disc', es: 'Disco de fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
  },
  {
    id: 'porcelain-disc',
    name: { en: 'Cold porcelain disc', es: 'Disco de porcelanicrón' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['birthday'],
    edible: false,
  },
  {
    id: 'fondant-colour-strip',
    name: { en: 'Fondant colour strip', es: 'Tira de color en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
  },
  {
    id: 'porcelain-colour-strip',
    name: { en: 'Cold porcelain colour strip', es: 'Tira de color en porcelanicrón' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['birthday'],
    edible: false,
  },
  {
    id: 'fondant-cut-flower',
    name: { en: 'Cut fondant flower', es: 'Flor recortada en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['wedding'],
    edible: true,
  },
  {
    id: 'porcelain-cut-flower',
    name: { en: 'Cut cold porcelain flower', es: 'Flor recortada en porcelanicrón' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['wedding'],
    edible: false,
  },
  {
    id: 'fondant-shape-set',
    name: { en: 'Set of basic fondant shapes', es: 'Juego de formas básicas en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
  },
  {
    id: 'porcelain-shape-set',
    name: {
      en: 'Set of basic cold porcelain shapes',
      es: 'Juego de formas básicas en porcelanicrón',
    },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['birthday'],
    edible: false,
  },
  {
    id: 'fondant-figure',
    name: { en: 'Simple fondant figure', es: 'Figura sencilla en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
  },
  {
    id: 'porcelain-figure',
    name: { en: 'Simple cold porcelain figure', es: 'Figura sencilla en porcelanicrón' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['birthday'],
    edible: false,
  },
] as const satisfies readonly AuthoredDecoration[];
