import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'VENZO — Tools for everything',
  description: 'A brutalist toolbox powered by DINZ API.',
  icons: { icon: '/venzo-logo.svg', shortcut: '/venzo-logo.svg', apple: '/venzo-logo.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
