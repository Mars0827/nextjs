import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kleos — Get discovered by AI answer engines',
  description:
    'Kleos audits your website and shows whether AI systems can understand, trust, and recommend your business — with the signals to fix first.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&f[]=general-sans@300,400,500,600,700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
