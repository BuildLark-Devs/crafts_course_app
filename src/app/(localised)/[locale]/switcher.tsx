'use client';

import { usePathname } from 'next/navigation';
import type { ReactElement } from 'react';
import type { LocaleCode } from '../../../core/index';
import { LanguageSwitcher } from '../../../ui/index';

/**
 * Where the other language's copy of this page lives.
 *
 * The switcher in `src/ui` decides nothing, so the deciding happens here: the current path with its
 * locale segment replaced. That is what keeps FR-013's promise that switching lands on the same
 * place in the other language rather than back at the start.
 */
export interface SwitcherProps {
  readonly current: LocaleCode;
  readonly other: LocaleCode;
  readonly currentName: string;
  readonly otherName: string;
  readonly otherDocumentLanguage: string;
  readonly label: string;
}

/** `/en/unit/x` becomes `/es/unit/x`. Only the first segment is the locale. */
export function pathInOtherLocale(pathname: string, other: LocaleCode): string {
  const segments = pathname.split('/').filter((segment) => segment !== '');
  const rest = segments.slice(1);
  return `/${[other, ...rest].join('/')}`;
}

export default function Switcher(props: Readonly<SwitcherProps>): ReactElement {
  const pathname = usePathname();
  return (
    <LanguageSwitcher
      current={props.current}
      other={props.other}
      currentName={props.currentName}
      otherName={props.otherName}
      otherDocumentLanguage={props.otherDocumentLanguage}
      otherHref={pathInOtherLocale(pathname, props.other)}
      label={props.label}
    />
  );
}
