import { Users, ClipboardList, Download } from 'lucide-react';

const SAMPLE_BATCHES = [
  { id: 'b1', name: 'SSC CHSL Morning Batch A', students: 42, inactive: 4, avgWpm: 34 },
  { id: 'b2', name: 'RRB NTPC Evening Batch', students: 28, inactive: 2, avgWpm: 29 },
];

export default function InstructorPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Instructor Portal
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Manage your batches, assign drills & mocks, and review inactive students.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold dark:border-slate-700 dark:bg-slate-900"
        >
          <Download className="h-4 w-4" /> Export CSV Report
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {SAMPLE_BATCHES.map((b) => (
          <div
            key={b.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 dark:text-white">{b.name}</h2>
              <Users className="h-5 w-5 text-indigo-600" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800">
                <div className="text-xs text-slate-500">Students</div>
                <div className="font-bold">{b.students}</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800">
                <div className="text-xs text-slate-500">Avg WPM</div>
                <div className="font-bold">{b.avgWpm}</div>
              </div>
              <div className="rounded-lg bg-amber-50 p-2 dark:bg-amber-950/40">
                <div className="text-xs text-amber-700 dark:text-amber-300">Inactive</div>
                <div className="font-bold text-amber-700 dark:text-amber-300">{b.inactive}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 font-bold">
          <ClipboardList className="h-5 w-5 text-indigo-600" />
          Assign Drill or Scheduled Mock
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Batch isolation enforced on the server: instructors only view and assign to their own batches.
        </p>
      </div>
    </div>
  );
}
