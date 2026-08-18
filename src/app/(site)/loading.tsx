export default function SiteLoading() {
  return (
    <main className="section-shell pt-32 sm:pt-40" aria-busy="true" aria-label="Loading page">
      <div className="loading-skeleton h-4 w-36" />
      <div className="loading-skeleton mt-7 h-14 max-w-3xl sm:h-20" />
      <div className="loading-skeleton mt-4 h-14 max-w-2xl" />
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="loading-skeleton aspect-[4/3]" />
        <div className="loading-skeleton aspect-[4/3]" />
      </div>
    </main>
  );
}
