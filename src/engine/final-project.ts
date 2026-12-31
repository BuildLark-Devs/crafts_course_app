import type {
  Catalogue,
  Course,
  Decoration,
  FinalProject,
  LocalisedText,
} from '../core/index';

/**
 * What the final project's page is made of.
 *
 * Teaching logic, not website logic, exactly as `designEntries` is: which lessons the project draws
 * on and in what order is a property of the course, while the address each one links to belongs to
 * `src/app`.
 *
 * **Plain arguments, never a `ContentBundle`** (research D5, and spec 009's reasoning before it).
 * The bundle is declared in `src/core/validation/types.ts`, exists in order to be validated, and
 * carries an asset manifest neither function here has any use for. `projectChecklist` reads a
 * course and nothing else; `projectProduces` reads a project and a catalogue. Each says exactly what
 * it touches.
 */

/** One line of the checklist, with the lesson it names already resolved. */
export interface ChecklistEntry {
  readonly lesson: string;
  /** The lesson's own title, resolved here so that `src/ui` never looks a lesson up. */
  readonly title: LocalisedText;
  readonly contribution: LocalisedText;
}

/**
 * The checklist, in declared order, with each lesson's title resolved.
 *
 * **It says nothing about whether an item is marked, and that is the whole point.** Spec 009 put a
 * derivation like that in `src/app`, built it, and found the flag `false` for every design because
 * that layer runs before any learner exists — the label appeared six times inside the script payload
 * of `out/en/designs.html` and never once in the markup. Spec 010 repeated the finding. So the
 * engine says which items exist; the browser reads which are marked.
 *
 * An item naming a lesson the course does not have is refused by `R-DANGLING-REF`, so a missing
 * title here would mean the build let something through. It is reported as an absent entry rather
 * than guessed at, and the count guard in the test is what notices.
 */
export function projectChecklist(course: Course): readonly ChecklistEntry[] {
  const titles = new Map<string, LocalisedText>();
  for (const unit of course.units) {
    for (const lesson of unit.lessons) titles.set(lesson.id, lesson.title);
  }

  const entries: ChecklistEntry[] = [];
  for (const item of course.finalProject.checklist) {
    const title = titles.get(item.lesson);
    if (title === undefined) continue;
    entries.push({ lesson: item.lesson, title, contribution: item.contribution });
  }
  return entries;
}

/**
 * The decorations the project produces, in declared order.
 *
 * The decoration itself rather than a copy of some of its fields, for the reason `DesignEntry` gives:
 * the interface needs its name, its edibility and its picture, and re-deriving those in `src/app`
 * would move content shaping out of the engine for no gain.
 */
export function projectProduces(
  project: FinalProject,
  catalogue: Catalogue,
): readonly Decoration[] {
  const byId = new Map(
    catalogue.decorations.map((decoration) => [decoration.id, decoration]),
  );
  const produced: Decoration[] = [];
  for (const id of project.produces) {
    const decoration = byId.get(id);
    if (decoration !== undefined) produced.push(decoration);
  }
  return produced;
}
