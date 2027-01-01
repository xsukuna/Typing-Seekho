'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Keyboard, Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/simulator', label: 'Exam Simulator' },
  { href: '/learn', label: '45-Day Course' },
  { href: '/studio', label: 'Practice Center' },
  { href: '/practice', label: 'Mock Studio' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/instructor', label: 'Instructor' },
  { href: '/admin', label: 'Admin' },
];

export function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [siteLang, setSiteLang] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    const saved = localStorage.getItem('ts_theme');
    if (saved === 'dark') setDark(true);
    const savedLang = localStorage.getItem('ts_lang');
    if (savedLang === 'hi') setSiteLang('hi');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('ts_theme', dark ? 'dark' : 'light');
  }, [dark]);

  function toggleSiteLang(next: 'en' | 'hi') {
    setSiteLang(next);
    localStorage.setItem('ts_lang', next);
    window.dispatchEvent(new CustomEvent('ts-lang-change', { detail: next }));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Keyboard className="h-4 w-4" />
          </span>
          <span className="text-lg tracking-tight">Typing Seekho</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200 p-0.5 text-xs font-semibold dark:border-slate-700">
            <button
              type="button"
              onClick={() => toggleSiteLang('en')}
              className={`rounded-md px-2 py-1 transition ${
                siteLang === 'en'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => toggleSiteLang('hi')}
              className={`rounded-md px-2 py-1 transition ${
                siteLang === 'hi'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              हिंदी
            </button>
          </div>
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle dark mode"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/auth"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Sign In
          </Link>
          <Link
            href="/simulator"
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Start Mock
          </Link>
        </div>
      </div>
    </header>
  );
}
