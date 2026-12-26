import { content } from './content';

/**
 * The placeholder page.
 *
 * It reads the course title from the composed content for a reason beyond decoration: importing
 * `./content` is what puts validation into the build graph, so `next build` runs it while
 * generating this page. A validation step nothing imports validates nothing.
 *
 * Spec 004 replaces this with the lesson player.
 */
export default function HomePage() {
  const { course } = content;
  const lessons = course.units.reduce((total, unit) => total + unit.lessons.length, 0);

  return (
    <main>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p>
        {course.units.length} unit(s), {lessons} lesson(s). The lesson player replaces
        this page in spec 004.
      </p>
    </main>
  );
}
