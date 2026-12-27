import type { Credential } from './credential.ts';

/**
 * The only module that knows where images come from.
 *
 * Everything else in the tool talks to this interface, which is what lets every test and every gate
 * run without a credential and without sending anything. The stub below is what the suite uses; the
 * real implementation is the only code in this repository that makes a network request, and it is
 * reachable from no layer the application is built from (rule R7).
 */

export interface GenerationRequest {
  readonly endpoint: string;
  readonly prompt: string;
  readonly resolution: string;
  readonly aspectRatio: string;
}

export type GenerationOutcome =
  | { readonly status: 'delivered'; readonly requestId: string; readonly url: string }
  /** The provider rejected it. A charge is unlikely but not impossible. */
  | { readonly status: 'failed'; readonly requestId: string; readonly reason: string }
  /**
   * Accepted, and no result before the tool stopped waiting.
   *
   * Money may have been spent and there is nothing to show for it. This outcome exists so that case
   * is visible rather than lost (FR-007).
   */
  | {
      readonly status: 'unresolved';
      readonly requestId: string;
      /** The last thing the provider said, so the next run is not another blind guess. */
      readonly lastSeen: string;
    };

export interface Provider {
  generate(request: GenerationRequest, credential: Credential): Promise<GenerationOutcome>;
  download(url: string, destination: string): Promise<void>;
}

/**
 * A provider that sends nothing.
 *
 * Used by every test and by `--dry-run`. It returns a fixture so the whole pipeline — optimisation,
 * ledger, manifest — can be exercised end to end without a credential and without a bill.
 */
export function stubProvider(options: {
  readonly outcome?: GenerationOutcome;
  readonly fixture?: string;
} = {}): Provider & { readonly calls: GenerationRequest[] } {
  const calls: GenerationRequest[] = [];
  return {
    calls,
    async generate(request) {
      calls.push(request);
      return (
        options.outcome ?? {
          status: 'delivered',
          requestId: `stub-${calls.length}`,
          url: 'stub://fixture',
        }
      );
    },
    async download(_url, destination) {
      const { copyFile } = await import('node:fs/promises');
      await copyFile(options.fixture ?? 'public/assets/line-art/placeholder-step.svg', destination);
    },
  };
}
