/**
 * The one place the built suite learns where the bytes a browser receives live.
 *
 * Before spec 017 each of the fourteen files in this directory computed `'out'` for itself. That
 * was harmless while the answer never changed; the moment it did, fourteen copies of a path became
 * the same defect spec 012 spent three specifications undoing when `storage()` existed three times.
 *
 * `resolveServedDir` THROWS, naming the path it looked for, when the tree is not there. A built
 * test that walks a missing directory examines nothing, and a green gate that examined nothing
 * looks exactly like a real pass — the failure this project has been caught by four times.
 *
 * Declared in scripts/served-output.mjs, because the five checks under scripts/ need it too and
 * cannot import TypeScript.
 */

// @ts-expect-error - a plain ESM module with no declaration file; its single export is a string
// and a function, and a .d.mts beside it would be a second copy of the thing this file exists to
// keep singular.
export { resolveServedDir, SERVED_DIR } from '../../scripts/served-output.mjs';
