# Research: Application Scaffold and Continuous Integration

**Date**: 2026-12-26 · Versions were read from the npm registry on this date, not from memory.

Every dependency below carries a justification, as the constitution requires.

---

## D1 · Framework and rendering mode

**Decision**: Next.js 16.5.3 with the App Router and `output: 'export'`, producing static files
in `out/`.

**Rationale**: the constitution requires every learner-reachable page to be pre-rendered with no
server-side execution. Static export satisfies it exactly, and search engines receive finished
HTML. React 19.3 is the version Next 16 declares as its peer.

**Consequences to carry forward**:

- `next/image` optimisation is unavailable under static export without a custom loader. This
  feature sets `images: { unoptimized: true }` because it ships no imagery; the image pipeline
  belongs to spec 012 and must revisit this.
- Cache Components and Partial Prefetching are unsupported under static export and must stay off.
- Dynamic routes will require `generateStaticParams()`. Specs 004 and 009 will meet this first.
- `next lint` was removed in Next.js 16. The project must wire its own linter, which it does.

**Alternatives considered**: server rendering on Firebase App Hosting, rejected by the
constitution and by the fact that course content changes when it is authored, not per request.
Astro, rejected because it would abandon the React skills and ecosystem the project already
assumes.

---

## D2 · Linting and formatting

**Decision**: Biome 2.6.12 as the single tool for both.

**Rationale**: one dependency replaces an ESLint and Prettier stack that typically pulls in ten
or more packages plus their plugins, and the constitution asks for dependencies to be justified
rather than accumulated. Biome ships accessibility rules in its `a11y` group, which matters for a
project committed to WCAG 2.1 AA. Since Next.js 16 removed `next lint`, there is no built-in
linter to conflict with.

**Risk accepted**: Biome's plugin ecosystem is far smaller than ESLint's. If a rule the project
needs turns out to be missing, the fallback is to add ESLint for that rule alone rather than to
migrate wholesale. The architecture rule is handled separately (D4), which removes the most
likely reason to need a plugin.

**Alternatives considered**: ESLint 9 with flat config plus Prettier, rejected for dependency
count and speed with no capability this project needs; Oxlint, rejected as less mature for
formatting.

---

## D3 · Test runner

**Decision**: Vitest 5.1.2 with jsdom 31.3.0 and Testing Library 16.3.3.

**Rationale**: the Next.js documentation covers Vitest directly, setup is smaller than Jest's,
and Testing Library tests move between the two runners unchanged, so the choice is reversible.

**Node version consequence**: Vitest 5 requires Node `^22.12.0` and jsdom 31 requires
`^22.22.2`. The project minimum is therefore **Node 22.22.2**, not merely "Node 22". The local
machine runs 22.23.1 and satisfies it.

**Known limitation**: Vitest renders in jsdom without the Next.js request context, so router
hooks must be mocked, and Server Components are better covered by an end-to-end tool. Not a
problem for this feature, which has one static page; specs 004 and later may need Playwright,
and that decision is deferred to them rather than taken speculatively here.

**Alternatives considered**: Jest 30, rejected as heavier to configure for no gain here;
`node:test`, rejected because it has no component rendering story.

---

## D4 · Enforcing the dependency direction

**Decision**: dependency-cruiser 18.9.1, run as part of the lint gate.

**Rationale**: principle I is the architectural core of the project, and a rule that lives only
in a review checklist is a rule that eventually breaks. dependency-cruiser is purpose-built for
exactly this, states violations in plain language, and the constitution prefers a package to a
bespoke implementation.

**Rules encoded**: `core` imports no other layer; `engine` imports only `core`; `content` imports
only `core`; `ui` imports `engine` and `core` but never `content`; `app` may import anything, as
the composition root; no layer imports from `tests`.

**Alternatives considered**: Biome's `noRestrictedImports`, rejected because it matches import
strings and relative paths such as `../../engine/x` escape the patterns too easily; a hand-written
test that walks the import graph, rejected because the constitution prefers a package over a
bespoke implementation.

---

## D5 · TypeScript version

**Decision**: TypeScript 7.1.2, the current stable release, in strict mode.

**Rationale**: it is the published `latest`, and the native compiler makes the type gate fast
enough to run on every save.

**Risk and fallback**: TypeScript 7 is a recent major line and Next.js 16 does not pin a
TypeScript peer, so compatibility is not guaranteed by anyone. If the type gate or the Next.js
type plugin misbehaves during implementation, fall back to 6.0.3 and, failing that, to 5.9.3.
This is a plan decision to verify early, before the rest of the configuration is built on it.

**Verified on 2026-12-26 (task T005)**: TypeScript 7.1.2 compiles a sample using Next.js 16.5.3
and React 19.3.1 types with no errors, and strict mode rejects an invalid assignment as expected.
No fallback was needed.

**Two breaking changes in the TypeScript 7 line surfaced by the spike, and both are now reflected
in `tsconfig.json`:**

- `baseUrl` has been removed. The compiler rejects it outright rather than ignoring it.
- Entries in `paths` must be relative: `"./src/core/*"`, not `"src/core/*"`.

This is exactly the failure the spike existed to catch. A `tsconfig.json` copied from any
TypeScript 5 or 6 era template will not compile under this toolchain, which is worth knowing
before specs 002 and later add their own path aliases.

**Also corrected during setup**: `@types/node` resolves to the 26 line by default, which would
have described APIs that do not exist on the Node 22 runtime this project targets. It is pinned
to the 22 line instead.

---

## D6 · Hosting and publishing

**Decision**: Firebase Hosting serving `out/`, published manually with
`firebase deploy --only hosting` from the maintainer's machine.

**Rationale**: FR-018 forbids storing a deployment credential. A manual command keeps the
credential in the maintainer's local Firebase login and nowhere else. The account is on the
pay-as-you-go plan, so the free tier's 360 MB per day transfer cap does not apply.

**Prerequisites for the maintainer, not deliverable by this spec**:

- A Firebase project must exist; its id goes in `.firebaserc`, which is configuration, not a
  secret.
- `firebase login` must have been run locally.
- The local Firebase CLI is 15.29.0 while the current release is 16.0.1; it should be updated
  before the first publish.

**Alternatives considered**: deploying from CI on merge, rejected by FR-018; preview channels per
pull request, rejected for the same reason, since they also require a stored credential.

---

## D7 · Enforcing the Node version

**Decision**: `engines.node` set to `>=22.22.2` in `package.json`, `engine-strict=true` in
`.npmrc`, and `.nvmrc` pinning the version for anyone using a version manager.

**Rationale**: FR-003 requires the project to refuse an unsupported runtime with an explicit
message instead of failing somewhere unrelated. `engine-strict` turns the advisory `engines`
field into a hard install-time error naming the required range.

**Alternatives considered**: a runtime check in a start script, rejected because it fires after a
failed install rather than before it.

---

## Open questions

None. Both questions raised during specification were settled by the maintainer before planning
began: publishing is manual with no stored credential, and the published site is pre-rendered.
