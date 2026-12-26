import type { Catalogue } from '../core/index';
import {
  CRAFTS,
  DECORATIONS,
  MATERIALS,
  OCCASIONS,
  TEMPLATES,
  TOOLS,
} from './catalogue/index';

export type {
  AuthoredCourse,
  AuthoredDecoration,
  AuthoredLesson,
  AuthoredLessonMaterial,
  AuthoredUnit,
} from './authoring';
export type {
  DeclaredCraftId,
  DeclaredMaterialId,
  DeclaredOccasionId,
} from './catalogue/index';
export { course } from './course';

/** The catalogue as `core` takes it. */
export const catalogue: Catalogue = {
  crafts: CRAFTS,
  occasions: OCCASIONS,
  materials: MATERIALS,
  tools: TOOLS,
  templates: TEMPLATES,
  decorations: DECORATIONS,
};
