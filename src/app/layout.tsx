import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlobalUXShell } from '@/components/GlobalUXShell';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Typing Seekho — Government Exam Typing Simulator & Course',
  description:
    'Learn touch typing, build speed, and rehearse SSC, RRB, AIIMS, and Delhi Police typing tests on a screen that behaves like the real exam.',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <GlobalUXShell />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
