import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'context.me — Your AI context layer',
  description:
    'One endpoint, every model, you in control. Store your identity, goals, and stack. Grant fine-grained access to any AI model.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
