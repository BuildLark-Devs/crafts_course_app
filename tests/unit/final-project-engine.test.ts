import { describe, expect, it } from 'vitest';
import { projectChecklist, projectProduces } from '../../src/engine/index';
import { catalogue, course } from '../fixtures/sample-course';

/**
 * Contract C2. The count guard comes first, and everything else comes after it.
 *
 * Specs 008, 009 and 010 each added a guard like this before asserting a property, because a mapping
 * that returns fewer entries than it was given is the one failure a per-entry assertion cannot see:
 * every entry it does return can be perfectly correct.
 */
describe('projectChecklist', () => {
  it('returns one entry per declared item — the count, before anything else', () => {
    expect(projectChecklist(course)).toHaveLength(course.finalProject.checklist.length);
  });

  it('keeps the declared order among the entries it returns', () => {
    // Deliberately a statement about RELATIVE order, not about completeness. Written as
    // `returned ids equal declared ids` it would silently subsume the count, and then dropping an
    // entry would fail here too and the guard above could never be shown to be the thing that
    // catches it. Discovered by breaking the mapping and watching both fail together.
    const returned = projectChecklist(course).map((entry) => entry.lesson);
    const declared = course.finalProject.checklist.map((item) => item.lesson);
    const positions = returned.map((lesson) => declared.indexOf(lesson));

    expect(positions).not.toContain(-1);
    expect([...positions]).toEqual([...positions].sort((a, b) => a - b));
  });

  it("resolves each lesson's own title, so src/ui never looks a lesson up", () => {
    const lessons = course.units.flatMap((unit) => unit.lessons);
    for (const entry of projectChecklist(course)) {
      const lesson = lessons.find((candidate) => candidate.id === entry.lesson);
      expect(lesson, `the fixture must have lesson ${entry.lesson}`).toBeDefined();
      expect(entry.title).toEqual(lesson?.title);
    }
  });

  it('carries the contribution the author wrote, unchanged', () => {
    for (const [index, entry] of projectChecklist(course).entries()) {
      expect(entry.contribution).toEqual(
        course.finalProject.checklist[index]?.contribution,
      );
    }
  });

  it('says nothing about whether an item is marked', () => {
    // The engine runs at build time. Spec 009 proved by building it that a mark derived there is
    // false for everybody forever, so the mark is read in the browser and must not appear here.
    for (const entry of projectChecklist(course)) {
      expect(Object.keys(entry).sort()).toEqual(['contribution', 'lesson', 'title']);
    }
  });
});

describe('projectProduces', () => {
  it('returns one decoration per produced identifier — the count, before anything else', () => {
    expect(projectProduces(course.finalProject, catalogue)).toHaveLength(
      course.finalProject.produces.length,
    );
  });

  it('keeps the declared order and hands over the decoration itself', () => {
    const produced = projectProduces(course.finalProject, catalogue);
    expect(produced.map((decoration) => decoration.id)).toEqual([
      ...course.finalProject.produces,
    ]);
    for (const decoration of produced) {
      expect(decoration).toEqual(
        catalogue.decorations.find((candidate) => candidate.id === decoration.id),
      );
    }
  });
});
