import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell flex min-h-[75vh] items-center pt-32 sm:pt-40">
      <div className="max-w-3xl">
        <p className="hero-kicker text-sm font-medium text-brand">404</p>
        <h1 className="hero-parallax mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-7xl">
          That stuff you are looking for ain't here.
        </h1>
        <p className="hero-support mt-7 max-w-xl text-lg leading-8">
          It probably exists in another dimension in the multiverse!
        </p>
        <div className="hero-actions mt-10 flex flex-wrap gap-4">
          <Link href="/" className="button-primary">
            Back home
          </Link>
          <Link href="/projects" className="button-secondary">
            View projects
          </Link>
        </div>
      </div>
    </main>
  );
}
