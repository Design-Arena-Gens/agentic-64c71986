import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Blinks Salon',
  description: 'Luxe beauty & hair salon for the modern glow.',
  metadataBase: new URL('https://agentic-64c71986.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-dvh bg-hero-grid bg-hero-grid/10">
          {children}
        </div>
      </body>
    </html>
  );
}
