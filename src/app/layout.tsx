import './globals.css';
import type { Metadata, Viewport } from 'next';
import { metadataObj, viewportObj } from '@/src/constants';
import { outfit, inter } from '@/src/fonts';

export const viewport: Viewport = viewportObj

export const metadata: Metadata = metadataObj

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        {/* Preconnect to external origins used at runtime */}
        <link rel="preconnect" href="https://calendly.com" />
      </head>
      <body className="bg-black text-zinc-100 antialiased overflow-x-hidden cursor-none selection:bg-pink-500/20 selection:text-pink-100">
        {children}
      </body>
    </html>
  );
}

