import { catalogueFor } from '../../../../content/messages/index';
import {
  createMessages,
  isLocaleCode,
  type LocaleCode,
  localeOf,
} from '../../../../core/index';
import {
  DISPLAY_MODE,
  MANIFEST_ICONS,
  manifestId,
  SCOPE,
  startUrl,
  SURFACE_COLOUR,
} from '../../../manifest-values';

/**
 * One web app manifest per locale. Spec 015, FR-001 and FR-007.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * WHY THIS IS A ROUTE HANDLER AND NOT THE FRAMEWORK'S OWN CONVENTION, which was settled by
 * BUILDING both and not by reasoning (research D1).
 *
 * A home screen shows ONE name for one installed origin, and this course is bilingual. The
 * framework's file-based convention lives at the root of the application directory and emits
 * exactly one manifest, which cannot carry two names. It also FAILED the build outright under
 * `output: 'export'`:
 *
 *   Error: export const dynamic = "force-static" ... not configured on route
 *   "/manifest.webmanifest" with "output: export".
 *   Error: Failed to collect page data for /manifest.webmanifest
 *
 * A statically-exported route handler under the locale segment emits two ordinary files, verified
 * in this repository:
 *
 *   out/en/manifest.webmanifest
 *   out/es/manifest.webmanifest
 *
 * with the page count still 403 and all 429 built tests green — both of those suites filter
 * `.html`, so a manifest is invisible to them.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 *
 * THE ENTRY ADDRESS LINKS NO MANIFEST, deliberately (FR-007a). It declares no locale and exists to
 * ask which language; pointing it at either manifest would pick a language for a learner on the
 * one page whose whole purpose is not to. Installing is therefore something a learner can do once
 * they have chosen a language, which is a consequence of this design rather than an oversight.
 */

/** Required by `output: 'export'`. Without it the build refuses this route by name. */
export const dynamic = 'force-static';

/** Both locales, so two files are emitted. Removing this emits one, and a test says which is missing. */
export function generateStaticParams(): readonly { locale: LocaleCode }[] {
  return [{ locale: 'es' }, { locale: 'en' }];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
): Promise<Response> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: generateStaticParams emits two locales, so "${locale}" cannot be requested`,
    );
  }

  // One catalogue, for this manifest's language. The words never cross: a learner who chose
  // Spanish installs a course that is called, described and opened in Spanish.
  const messages = createMessages(locale, catalogueFor(locale));

  const manifest = {
    // Separate from start_url though they hold the same string today: this says WHICH installation
    // this is, and the two locales must differ or installing one replaces the other in silence.
    id: manifestId(locale),
    name: messages.t('app.name'),
    short_name: messages.t('app.shortName'),
    description: messages.t('app.description'),
    lang: localeOf(locale).documentLanguage,
    start_url: startUrl(locale),
    // Wider than start_url on purpose: a narrower scope would throw a learner out of the installed
    // application the moment they used the language switcher.
    scope: SCOPE,
    display: DISPLAY_MODE,
    theme_color: SURFACE_COLOUR,
    background_color: SURFACE_COLOUR,
    icons: MANIFEST_ICONS,
    // The Apple touch icon is NOT among them: iOS ignores a manifest’s icons entirely and reads a
    // <link>, which both root layouts declare. Its absence here is a decision, not a gap.
    // No `orientation`: a learner props a phone at whatever angle their hands allow (FR-004).
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'content-type': 'application/manifest+json' },
  });
}
