import type { LocaleCode, Messages } from '../core/index';
import type { NavigationDestination } from '../ui/index';
import {
  courseAddress,
  designsAddress,
  projectAddress,
  workshopAddress,
} from './addresses';

/**
 * The navigation's four destinations, resolved for one locale. Spec 014.
 *
 * **This lives in `src/app` because that is the only layer allowed to know both halves**: the
 * addresses, which are this layer's own, and the labels, which come from the catalogue. `src/ui`
 * may import neither, and a client component cannot receive `Messages` at all because it holds
 * functions (spec 004).
 *
 * **Every label is resolved here, for this page's locale only.** That is not tidiness. The built
 * test asserts that no value from the other locale's catalogue appears in a page and checks
 * multi-word values against the whole file INCLUDING SCRIPTS, so a component handed both halves
 * would ship the other language inside the page data and fail it.
 */
export type NavigationSection = 'course' | 'designs' | 'workshop' | 'project';

export function navigationDestinations(
  locale: LocaleCode,
  messages: Messages,
  current: NavigationSection,
): readonly NavigationDestination[] {
  return [
    {
      href: courseAddress(locale),
      label: messages.t('nav.course'),
      current: current === 'course',
      icon: 'course',
    },
    {
      href: designsAddress(locale),
      label: messages.t('nav.designs'),
      current: current === 'designs',
      icon: 'designs',
    },
    {
      href: workshopAddress(locale),
      label: messages.t('nav.workshop'),
      current: current === 'workshop',
      icon: 'workshop',
    },
    {
      href: projectAddress(locale),
      label: messages.t('nav.project'),
      current: current === 'project',
      icon: 'project',
    },
  ];
}
