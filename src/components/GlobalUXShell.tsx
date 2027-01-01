'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpen,
  Command,
  Gauge,
  Home,
  Keyboard,
  LayoutDashboard,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { LAUNCH_EXAM_PROFILES } from '@/lib/exam-profiles';

interface ToastItem {
  id: number;
  message: string;
  tone: 'info' | 'success' | 'warning';
}

export function GlobalUXShell() {
  const pathname = usePathname();
  const router = useRouter();

  const [navProgress, setNavProgress] = useState(0);
  const [booting, setBooting] = useState(true);
  const [offline, setOffline] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = (message: string, tone: ToastItem['tone'] = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Branded initial loading screen (brief, non-blocking)
  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 350);
    return () => clearTimeout(t);
  }, []);

  // Top navigation progress indicator on route change
  useEffect(() => {
    setNavProgress(35);
    const t1 = setTimeout(() => setNavProgress(85), 90);
    const t2 = setTimeout(() => setNavProgress(100), 220);
    const t3 = setTimeout(() => setNavProgress(0), 380);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  // Offline & reconnection detection
  useEffect(() => {
    setOffline(!navigator.onLine);
    const onOffline = () => {
      setOffline(true);
      pushToast('You are offline. Local typing continues.', 'warning');
    };
    const onOnline = () => {
      setOffline(false);
      pushToast('Back online! Connection restored.', 'success');
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  // Global toast event listener + Ctrl+K Command Palette shortcut
  useEffect(() => {
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<{ message: string; tone?: ToastItem['tone'] }>).detail;
      if (detail?.message) pushToast(detail.message, detail.tone ?? 'info');
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('ts-toast', onToast);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('ts-toast', onToast);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Register PWA service worker + lightweight Web Vitals observer
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    if (typeof PerformanceObserver !== 'undefined') {
      try {
        const po = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
              // Recorded silently for diagnostics
              (window as unknown as { __tsLCP?: number }).__tsLCP = Math.round(entry.startTime);
            }
          }
        });
        po.observe({ type: 'largest-contentful-paint', buffered: true });
        return () => po.disconnect();
      } catch {
        // unsupported entry type
      }
    }
  }, []);

  const commands = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Exam Simulator', href: '/simulator', icon: Keyboard },
    { label: '45-Day Course', href: '/learn', icon: BookOpen },
    { label: 'Practice Center', href: '/studio', icon: SlidersHorizontal },
    { label: 'Mock Studio', href: '/practice', icon: Gauge },
    { label: 'Student Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Instructor Portal', href: '/instructor', icon: Users },
    { label: 'Admin & Profiles', href: '/admin', icon: ShieldCheck },
    ...LAUNCH_EXAM_PROFILES.slice(0, 8).map((p) => ({
      label: `Mock: ${p.name}`,
      href: `/simulator?exam=${p.profileId}`,
      icon: Keyboard,
    })),
  ].filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      {/* Top Navigation Progress Bar */}
      {navProgress > 0 && (
        <div
          className="fixed left-0 top-0 z-50 h-0.5 bg-indigo-600 transition-all duration-150"
          style={{ width: `${navProgress}%` }}
        />
      )}

      {/* Branded Initial Loading Splash */}
      {booting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50/95 backdrop-blur-sm dark:bg-slate-950/95">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg">
            <Keyboard className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-bold tracking-tight text-slate-900 dark:text-white">
            Typing Seekho
          </p>
        </div>
      )}

      {/* Offline Banner */}
      {offline && (
        <div className="flex items-center justify-center gap-2 bg-amber-500 px-4 py-1.5 text-xs font-semibold text-slate-950">
          <WifiOff className="h-3.5 w-3.5" />
          Offline Mode — Your keystrokes are saved locally and will sync when reconnected.
        </div>
      )}

      {/* Toast Notifications */}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl px-4 py-2.5 text-xs font-semibold shadow-lg ${
              t.tone === 'success'
                ? 'bg-emerald-600 text-white'
                : t.tone === 'warning'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-white dark:bg-indigo-600'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Command Palette (Ctrl + K) */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 pt-24 px-4 backdrop-blur-xs"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to page or exam mock (Ctrl+K)..."
                className="w-full bg-transparent text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {commands.length === 0 ? (
                <p className="p-4 text-center text-xs text-slate-500">No matching commands</p>
              ) : (
                commands.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.href}
                      type="button"
                      onClick={() => {
                        setCmdOpen(false);
                        setQuery('');
                        router.push(cmd.href);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-indigo-950"
                    >
                      <Icon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      <span>{cmd.label}</span>
                    </button>
                  );
                })
              )}
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 text-[11px] text-slate-400 dark:border-slate-800">
              <span className="inline-flex items-center gap-1">
                <Command className="h-3 w-3" /> K to toggle
              </span>
              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
