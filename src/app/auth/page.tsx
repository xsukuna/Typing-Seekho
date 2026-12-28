'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, KeyRound, Mail, Phone, User } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [method, setMethod] = useState<'email' | 'otp'>('email');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [passwordOrOtp, setPasswordOrOtp] = useState('');
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const user = {
      name: name.trim() || identifier.split('@')[0] || 'Aspirant',
      identifier: identifier.trim() || 'aspirant@typingseekho.in',
      role: 'student',
    };
    localStorage.setItem('ts_user', JSON.stringify(user));
    setDone(true);
    setTimeout(() => {
      router.push('/dashboard');
      router.refresh();
    }, 600);
  }

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
              mode === 'signin'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
              mode === 'signup'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Create Account
          </button>
        </div>

        <h1 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
          {mode === 'signin' ? 'Welcome back' : 'Start your 45-day journey'}
        </h1>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Save your diagnostic, 45-day progress, and exam-mode readiness.
        </p>

        <div className="mt-4 flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => setMethod('email')}
            className={`flex-1 rounded-lg border px-3 py-1.5 font-medium ${
              method === 'email'
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => setMethod('otp')}
            className={`flex-1 rounded-lg border px-3 py-1.5 font-medium ${
              method === 'otp'
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Mobile OTP
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="mb-1 block text-xs font-medium">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium">
              {method === 'email' ? 'Email Address' : 'Mobile Number'}
            </label>
            <div className="relative">
              {method === 'email' ? (
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              ) : (
                <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              )}
              <input
                type={method === 'email' ? 'email' : 'tel'}
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={method === 'email' ? 'you@example.com' : '+91 98765 43210'}
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              {method === 'email' ? 'Password' : '6-Digit OTP'}
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type={method === 'email' ? 'password' : 'text'}
                required
                value={passwordOrOtp}
                onChange={(e) => setPasswordOrOtp(e.target.value)}
                placeholder={method === 'email' ? '••••••••' : '123456'}
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>

          {done && (
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 className="h-4 w-4" /> Signed in! Redirecting to Dashboard...
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
