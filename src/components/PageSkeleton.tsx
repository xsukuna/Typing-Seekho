export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="skeleton-shimmer h-8 w-64 rounded-lg" />
      <div className="skeleton-shimmer h-4 w-96 rounded" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="skeleton-shimmer h-32 rounded-2xl" />
        <div className="skeleton-shimmer h-32 rounded-2xl" />
        <div className="skeleton-shimmer h-32 rounded-2xl" />
      </div>
      <div className="skeleton-shimmer h-64 rounded-2xl" />
    </div>
  );
}
