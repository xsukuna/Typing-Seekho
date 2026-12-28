export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
        <div>
          <span className="font-semibold text-slate-900 dark:text-white">Typing Seekho</span> ·
          Developed by <span className="font-semibold text-slate-900 dark:text-white">Aditya Kaushik</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href="mailto:Kaushikaditya5555@gmail.com"
            className="hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Kaushikaditya5555@gmail.com
          </a>
          <span>·</span>
          <a
            href="mailto:scarfaceatwork@outlook.com"
            className="hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            scarfaceatwork@outlook.com
          </a>
        </div>
      </div>
    </footer>
  );
}
