import type { NextConfig } from 'next';

/**
 * The published site is fully pre-rendered: constitution v1.2.0 requires every
 * learner-reachable page to be built ahead of time, with no server-side
 * execution needed to serve a lesson.
 */
const nextConfig: NextConfig = {
  output: 'export',

  /**
   * Static export cannot run the image optimisation server. This project ships
   * no imagery yet, so optimisation is simply off. Spec 012 owns the build-time
   * image pipeline and must revisit this; recorded as known debt in
   * specs/001-app-scaffold-ci/plan.md, Complexity Tracking.
   */
  images: { unoptimized: true },

  typedRoutes: true,
};

export default nextConfig;
