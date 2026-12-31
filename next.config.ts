import type { NextConfig } from 'next';

/**
 * The published site is fully pre-rendered: constitution v1.2.0 requires every
 * learner-reachable page to be built ahead of time, with no server-side
 * execution needed to serve a lesson.
 */
const nextConfig: NextConfig = {
  output: 'export',

  /**
   * Not debt. This is the only correct setting, and spec 012 closed the question.
   *
   * A static export has no server, so request-time optimisation cannot run at all. The optimisation
   * happens at AUTHORING time and already does: tools/imagery/optimise.ts encodes WebP at quality
   * 82, and the 77 photographs that ship run 24 KB to 118 KB with a median of 52 KB. The roadmap's
   * "image pipeline tuning" for spec 012 was therefore already true when spec 012 arrived.
   *
   * A custom loader was rejected: it adds a request-time indirection to a site with no server, to
   * re-encode images a build-time tool already encoded. Re-encoding lower was rejected as a content
   * change dressed as performance. Spec 001's Complexity Tracking row is closed with this reasoning.
   */
  images: { unoptimized: true },

  typedRoutes: true,
};

export default nextConfig;
