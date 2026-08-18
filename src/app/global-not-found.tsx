import "./globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <title>Page Not Found — Cletus Ntsoereng</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body>
        <header className="border-b border-slate-200">
          <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
            <a href="/" className="text-sm font-semibold tracking-tight text-ink">
              Cletus Ntsoereng
            </a>
          </div>
        </header>
        <main className="section-shell flex min-h-[75vh] items-center">
          <div className="max-w-3xl">
            <p className="hero-kicker text-sm font-medium text-brand">404</p>
            <h1 className="hero-parallax mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-7xl">
              That stuff you are looking for ain't here.
            </h1>
            <p className="hero-support mt-7 max-w-xl text-lg leading-8">
              It probably exists in another dimension in the multiverse!
            </p>
            <div className="hero-actions mt-10 flex flex-wrap gap-4">
              <a href="/" className="button-primary">
                Back home
              </a>
              <a href="/projects" className="button-secondary">
                View projects
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
