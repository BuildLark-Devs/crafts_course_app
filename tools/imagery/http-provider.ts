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
/**
 * Ten minutes, and a wait that grows.
 *
 * Three minutes was spec 005's figure and it is too short: this model queues, and a run that gives
 * up while the provider is still working has spent the money and thrown the result away. The
 * prototype waited ten minutes with a backoff from three seconds to ten, and it delivered; that is
 * the only evidence available about how long this endpoint actually takes.
 */
const POLL_TIMEOUT_MS = 600_000;
const POLL_MAX_INTERVAL_MS = 10_000;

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

      // `request_id`, not `id`. The provider answers with the first and spec 005 read the second, so
      // every run polled /requests/unknown/status, took a 404 the loop swallowed, and waited the full
      // ten minutes. Eleven paid requests went that way.
      //
      // When neither is present the request is given up at once and the provider's own answer is
      // reported, because waiting ten minutes on a URL built from a missing identifier can only ever
      // produce the same 404.
      const accepted = (await response.json().catch(() => ({}))) as {
        request_id?: string;
        id?: string;
      };
      const requestId = accepted.request_id ?? accepted.id;
      if (requestId === undefined) {
        return {
          status: 'failed',
          requestId: 'none',
          reason: `the provider accepted the request and named no request_id or id: ${JSON.stringify(accepted).slice(0, 300)}`,
        };
      }
      const deadline = Date.now() + POLL_TIMEOUT_MS;
      let lastSeen = 'the status endpoint was never reached';

      while (Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
        const status = await fetch(`${HOST}/requests/${requestId}/status`, {
          headers: headers(credential),
        });
        if (!status.ok) {
          lastSeen = `the status endpoint answered ${status.status}`;
          continue;
        }
        const body = (await status.json()) as {
          status?: string;
          images?: readonly { url?: string }[];
          results?: { raw?: { url?: string } };
        };

        // `images[0].url` first, because that is where the result actually arrives: the prototype
        // read it there and delivered three images against this endpoint. `results.raw.url` is what
        // spec 005 assumed, kept as a fallback rather than deleted in case another model answers
        // that way.
        //
        // This was the third defect of one kind in the only networked module in the repository, and
        // the three together meant the tool as shipped could not have produced an image: it sent a
        // resolution this endpoint rejects, it charged for requests the provider never accepted, and
        // it waited for a field that never arrives. No test exercises this file — deliberately, so
        // that no test can spend — and the consequence is that nothing caught any of them. The
        // absence checks of spec 005 established that the *application* cannot generate. They never
        // established that the *tool* can.
        lastSeen = JSON.stringify(body).slice(0, 500);
        const url = body.images?.[0]?.url ?? body.results?.raw?.url;
        if (url !== undefined) return { status: 'delivered', requestId, url };
        if (body.status === 'failed') {
          return { status: 'failed', requestId, reason: 'the provider reported a failure' };
        }
        if (body.status === 'completed') {
          return {
            status: 'failed',
            requestId,
            reason: 'the provider reported completion and returned no image URL',
          };
        }
      }

      // Accepted, never answered. Money may be gone and the identifier is what makes that checkable.
      //
      // The last thing the provider said is reported with it. A run that waits ten minutes and then
      // says only "unresolved" leaves the next person to guess at the response shape one paid
      // request at a time, which is exactly how the three defects above were found.
      return { status: 'unresolved', requestId, lastSeen };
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
