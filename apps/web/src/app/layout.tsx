import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Suivi PDP | SAFT Bordeaux',
    template: '%s | Suivi PDP',
  },
  description: 'Suivi sécurisé des plans de prévention des entreprises extérieures.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
