import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';

export const metadata: Metadata = { title: { default: 'Garden', template: '%s | Garden' }, description: 'Beds and beans' };

export const generateViewport = async (): Promise<Viewport> => {
  const list = await headers();
  return { width: 'device-width', initialScale: 1, themeColor: list.get('x-theme') === 'light' ? '#f5f5f5' : '#000000' };
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const list = await headers();
  const light = list.get('x-theme') === 'light';
  return (
    <html lang="en" className={light ? 'light-mode' : undefined}>
      <body>{children}</body>
    </html>
  );
}
