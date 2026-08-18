export default function ProjectLoading() {
  return (
    <main className="section-shell pt-32 sm:pt-40" aria-busy="true" aria-label="Loading project">
      <div className="loading-skeleton h-4 w-24" />
      <div className="loading-skeleton mt-12 h-16 max-w-3xl sm:h-20" />
      <div className="loading-skeleton mt-5 h-7 max-w-xl" />
      <div className="loading-skeleton mt-12 aspect-[4/3] w-full" />
      <div className="mx-auto mt-14 max-w-3xl space-y-4">
        <div className="loading-skeleton h-5 w-full" />
        <div className="loading-skeleton h-5 w-full" />
        <div className="loading-skeleton h-5 w-4/5" />
      </div>
    </main>
  );
}
