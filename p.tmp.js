const fs=require('node:fs');const p='specs/008-printable-templates/spec.md';let s=fs.readFileSync(p,'utf8');
function edit(from,to){
  if(!s.includes(from)){console.error('ANCHOR: '+from.slice(0,55));process.exit(1);}
  const n=s.replace(from,to);
  if(n===s){console.error('NO CHANGE: '+from.slice(0,55));process.exit(1);}
  s=n;
}

// 1. Clarifications section, after the context section.
edit('## User Scenarios & Testing *(mandatory)*', [
'## Clarifications',
'',
'### Session 2026-12-30',
'',
'- Q: The five basic shapes are rolled by hand, not cut from a sheet. What does a template draw? → A: Two kinds, declared by the template: an outline to cut around, and a size guide to compare a rolled piece against.',
'- Q: Where does a learner meet a template? → A: Both — listed on the materials page among what they need, and shown again in the step that uses it.',
'- Q: Where does a template sit among the ordered blocks of a step? → A: After the image and before the instruction, so it still follows the precaution.',
'- Q: What exactly is the measuring reference? → A: A 100 mm square, measured against a ruler of the learner\'s own.',
'- Q: Must the learner confirm they measured before the course offers the template? → A: No. They are told; nothing is withheld and no confirmation is recorded.',
'',
'## User Scenarios & Testing *(mandatory)*'].join('\n'));

// 2. The context section gains the finding that drove question one.
edit('Two other facts shape it.', [
'A third fact arrived while clarifying, and it is the reason a template is not one thing. **The five',
'basic shapes are rolled between the palms** — ball, teardrop, log, disc and cone — not cut from a',
'sheet. An outline to cut around would be no help at all for them, while it is exactly what the cut',
'flower needs. So a template is either an outline or a size guide, and it says which.',
'',
'Two other facts shape it.'].join('\n'));

// 3. User story 1 was written as though every template were cut around.
edit([
'### User Story 1 - A learner cuts a shape to the right size (Priority: P1)',
'',
'Someone making the five basic shapes opens the lesson, prints its template, lays a barrier over it,',
'and cuts around the outline. The piece is the size the course said it would be.'].join('\n'),
[
'### User Story 1 - A learner makes a piece the right size (Priority: P1)',
'',
'Someone cutting a flower prints its outline, lays a barrier over it, and cuts along the line.',
'Someone rolling the five basic shapes prints the size guide and holds each piece against its',
'silhouette until it matches. Both end with a piece the size the course said it would be.'].join('\n'));

edit([
'1. **Given** a lesson whose decoration has a template, **when** the learner opens the lesson,',
'   **then** the template is offered, with what it is for.'].join('\n'),
[
'1. **Given** a lesson whose decoration has a template, **when** the learner opens the materials',
'   page, **then** the template is listed among what they need, saying which kind it is and what to',
'   do with it.',
'2. **Given** the learner has reached the step that uses it, **then** the template is shown there',
'   too, after the image and before the instruction.'].join('\n'));

edit([
'2. **Given** the learner prints it on A4, **when** they measure the printed outline, **then** it is',
'   the size the template declares.',
'3. **Given** the learner prints the same template on US Letter, **then** the outline is the same',
'   size on both; only the paper differs.'].join('\n'),
[
'3. **Given** the learner prints it on A4, **when** they measure the printed drawing, **then** it is',
'   the size the template declares.',
'4. **Given** the learner prints the same template on US Letter, **then** the drawing is the same',
'   size on both; only the paper differs.',
'5. **Given** a size guide, **when** the learner reads the sheet, **then** nothing on it invites them',
'   to cut around a silhouette, because the pieces it guides are rolled rather than cut.'].join('\n'));

fs.writeFileSync(p,s);console.log('  contexto, clarificaciones e historia 1 actualizados');
