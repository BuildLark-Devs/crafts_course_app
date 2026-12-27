import { writeFile } from 'node:fs/promises';
import type { Credential } from './credential.ts';
import type { GenerationOutcome, GenerationRequest, Provider } from './provider.ts';

/**
 * The only code in this repository that makes a network request.
 *
 * Reachable from no layer the application is built from: rule R7 forbids `src` from importing
 * `tools`, rule R8 forbids this layer from importing the application, and
 * `scripts/check-no-generation.mjs` asserts that the host below appears nowhere in the built output.
 *
 * It is never exercised by a test. Every test injects the stub in `provider.ts`, which is why no gate
 * in this repository has ever sent a request or needed a credential.
 */

const HOST = 'https://api.higgsfield.ai';
const POLL_INTERVAL_MS = 3_000;
/** After this, the tool stops waiting and records the request as unresolved (FR-007). */
const POLL_TIMEOUT_MS = 180_000;

function headers(credential: Credential): Record<string, string> {
  // The one place the value is used. It goes into a header and nowhere else: not a log, not an
  // error, not the ledger.
  return {
    Authorization: `Key ${credential.value}`,
    'Content-Type': 'application/json; charset=utf-8',
  };
}

export function httpProvider(): Provider {
  return {
    async generate(
      request: GenerationRequest,
      credential: Credential,
    ): Promise<GenerationOutcome> {
      const response = await fetch(`${HOST}/${request.endpoint}`, {
        method: 'POST',
        headers: headers(credential),
        body: JSON.stringify({
          prompt: request.prompt,
          resolution: request.resolution,
          aspect_ratio: request.aspectRatio,
        }),
      });

      if (!response.ok) {
        // No request identifier means the provider never accepted it, so nothing was charged.
        return {
          status: 'failed',
          requestId: 'none',
          reason: `the provider answered ${response.status}`,
        };
      }

      const accepted = (await response.json()) as { id?: string };
      const requestId = accepted.id ?? 'unknown';
      const deadline = Date.now() + POLL_TIMEOUT_MS;

      while (Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
        const status = await fetch(`${HOST}/requests/${requestId}/status`, {
          headers: headers(credential),
        });
        if (!status.ok) continue;
        const body = (await status.json()) as {
          status?: string;
          results?: { raw?: { url?: string } };
        };
        const url = body.results?.raw?.url;
        if (url !== undefined) return { status: 'delivered', requestId, url };
        if (body.status === 'failed') {
          return { status: 'failed', requestId, reason: 'the provider reported a failure' };
        }
      }

      // Accepted, never answered. Money may be gone and the identifier is what makes that checkable.
      return { status: 'unresolved', requestId };
    },

    async download(url: string, destination: string): Promise<void> {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`downloading the result failed with ${response.status}`);
      }
      // Buffered rather than streamed. A step image is a few megabytes, and piping a web stream
      // into a Node stream needs a cast between two ReadableStream types that describe the same
      // bytes — a cast to satisfy the compiler, for a file this size, is not worth it.
      await writeFile(destination, Buffer.from(await response.arrayBuffer()));
    },
  };
}
