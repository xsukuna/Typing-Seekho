import { LAUNCH_EXAM_PROFILES } from '@/lib/exam-profiles';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Admin & Exam Profile Sign-Off
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Versioned exam configurations. Profiles remain labelled Provisional until a named owner records the official notice link, clause, and date.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800">
            <tr>
              <th className="px-4 py-3">Profile</th>
              <th className="px-4 py-3">Version</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Basis Today</th>
              <th className="px-4 py-3">What to Confirm</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {LAUNCH_EXAM_PROFILES.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold">{p.name}</td>
                <td className="px-4 py-3">v{p.version}</td>
                <td className="px-4 py-3">
                  {p.status === 'PROVISIONAL' ? (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                      <AlertTriangle className="h-3 w-3" /> Provisional
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                      <ShieldCheck className="h-3 w-3" /> Signed-off
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                  {p.signOffBasis}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                  {p.whatToConfirm}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
