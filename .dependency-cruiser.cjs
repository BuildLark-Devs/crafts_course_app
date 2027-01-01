/**
 * Layer rules R1 to R5, the machine-checked form of constitution principle I.
 *
 * Imports may flow one way only:  ui -> engine -> core <- content
 *
 * src/app is the composition root and the only layer allowed to import
 * content, because something must wire content into the engine and if the
 * engine did it, the engine would learn the name of a specific craft.
 *
 * Each rule carries a comment because that comment is what a contributor reads
 * when the gate fails. Loosening one of these restates a constitutional
 * principle and requires an amendment, not a configuration change.
 *
 * See specs/001-app-scaffold-ci/data-model.md and contracts/layers.md.
 */
module.exports = {
  forbidden: [
    {
      name: 'R6-fixtures-import-core-only',
      comment:
        'The fixture course under tests/fixtures may depend on the shared vocabulary and on ' +
        'nothing else. It stands in for real content so that the engine and the lesson player ' +
        'can be tested without it; a fixture that reached into src/content would stop being ' +
        'independent of the course, and a change to the course would start breaking tests that ' +
        'are not about the course.',
      severity: 'error',
      from: { path: '^tests/fixtures' },
      to: { path: '^src/(?!core)' },
    },
    {
      name: 'R1-core-imports-nothing',
      comment:
        'R1: core is the vocabulary every other layer speaks, so it must depend on none of them. ' +
        'If core needs something from engine, ui, content or app, the type belongs in core.',
      severity: 'error',
      from: { path: '^src/core' },
      to: { path: '^src/(engine|ui|content|app)' },
    },
    {
      name: 'R2-engine-imports-core-only',
      comment:
        'R2: the engine knows about teaching, never about fondant or cold porcelain. ' +
        'Importing content here would tie the engine to one craft and break principle I.',
      severity: 'error',
      from: { path: '^src/engine' },
      to: { path: '^src/(content|ui|app)' },
    },
    {
      name: 'R3-content-imports-core-only',
      comment:
        'R3: content is data implementing the contracts in core. It must not reach into the ' +
        'engine or the interface that renders it.',
      severity: 'error',
      from: { path: '^src/content' },
      to: { path: '^src/(engine|ui|app)' },
    },
    {
      name: 'R4-ui-never-imports-content',
      comment:
        'R4: components render what the engine gives them. A component that imports content ' +
        'directly hard-codes one craft into the interface.',
      severity: 'error',
      from: { path: '^src/ui' },
      to: { path: '^src/(content|app)' },
    },
    {
      name: 'R9-access-imports-core-only',
      comment:
        'spec 017. The gate is a layer of its own and may import src/core only. Constitution ' +
        'v2.0.0 permits the server to decide whether a learner is entitled to a page and says ' +
        'that decision "MUST be the only thing the server contributes". A gate that could reach ' +
        'src/content or src/ui would be a gate with an opinion about what it is admitting people ' +
        'to, which is how a door becomes a rendering server. Same shape as R8, for the same ' +
        'reason: the first draft of tools/imagery imported src/content and no rule caught it.',
      severity: 'error',
      from: { path: '^src/access' },
      to: { path: '^src/(engine|ui|content|app)' },
    },
    {
      name: 'R8-tools-import-core-only',
      comment:
        'research D1. The authoring tool may share types with the application and nothing else: it ' +
        'may import src/core, never src/app, src/ui or src/content. The first draft of ' +
        'tools/imagery/generate.ts imported src/content/assets and no rule caught it, because none ' +
        'existed. Importing the generated manifest would also be circular, since the tool writes it.',
      severity: 'error',
      from: { path: '^tools' },
      to: { path: '^src/(app|ui|content)' },
    },
    {
      name: 'R7-src-never-imports-tools',
      comment:
        'FR-010 and FR-011. tools/imagery talks to a generation API and spends money. Nothing the ' +
        'published application is built from may reach it, so a generation call added to an ' +
        'application layer fails here, naming the file. This is one of three checks behind the ' +
        'constitutional rule that image generation is authoring and never a product feature; see ' +
        'scripts/check-no-generation.mjs for the other two.',
      severity: 'error',
      from: { path: '^src' },
      to: { path: '^tools' },
    },
    {
      name: 'R5-src-never-imports-tests',
      comment:
        'R5: production code must not depend on test helpers. Tests live outside src precisely ' +
        'so this cannot happen by accident.',
      severity: 'error',
      from: { path: '^src' },
      to: { path: '^tests' },
    },
    {
      name: 'no-circular',
      comment:
        'A cycle between modules makes the dependency direction unprovable, whatever the layer ' +
        'rules say.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
    },
  },
};
