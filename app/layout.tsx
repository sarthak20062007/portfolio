import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Mono } from 'next/font/google';
import './globals.css';

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sarthak S. Surshetwar — Full Stack Developer & Cybersecurity Researcher',
  description:
    'Portfolio of Sarthak S. Surshetwar — IT Diploma Student, Full Stack Developer, Cybersecurity Researcher, and AI Integration Enthusiast based in Mumbai.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jetbrains.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
