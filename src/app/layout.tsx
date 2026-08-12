import type { Metadata } from 'next';
import './globals.scss';
import { Geist, Geist_Mono } from 'next/font/google'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Dev Playground - Gui Ferreira',
  description: 'Site onde reúno diversos experimentos para estudar novos conceitos em programação front-end usando React',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-BR' className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
