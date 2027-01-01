export function TestSkeleton() {
  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
      <div className="h-96 rounded-lg bg-zinc-950/5 dark:bg-white/5" />
      <div className="h-96 rounded-lg bg-zinc-950/5 max-lg:hidden dark:bg-white/5" />
    </div>
  );
}
