import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Crafts Course App',
  description:
    'An interactive course for handmade decorations in fondant and cold porcelain.',
};

/**
 * The language is fixed to English here because the interface is not localised
 * yet. Spec 003 introduces internationalisation and makes this value follow the
 * learner's chosen locale.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>): ReactElement {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
