import type { AuthoredDecoration } from '../authoring';

/** What a learner ends up with. Every reference is checked against what this content declares. */
export const DECORATIONS = [
  {
    id: 'fondant-disc',
    name: { en: 'Fondant disc', es: 'Disco de fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
  },
] as const satisfies readonly AuthoredDecoration[];
