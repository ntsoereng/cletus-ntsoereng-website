import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProfile, getProjects } from "@/sanity/utils/sanity.query";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [profiles, projects] = await Promise.all([getProfile(), getProjects()]);
  const profile = profiles[0];
  const featuredProjects = projects.slice(0, 3);

  return (
    <main>
      <section className="hero-parallax-shell border-b border-slate-200 px-5 pb-24 pt-40 dark:border-white/10 sm:px-8 sm:pb-32 sm:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="hero-kicker mb-7 text-sm font-medium text-slate-500 dark:text-slate-400">
            Cletus Ntsoereng · Software developer
          </p>
          <h1 className="hero-parallax max-w-5xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-ink dark:text-white sm:text-7xl lg:text-[5.5rem]">
            I build software, digital products, and systems.
          </h1>
          <p className="hero-support mt-8 max-w-2xl text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
            {profile?.shortBio ||
              "I help people and businesses turn ideas into thoughtful, well-built digital experiences."}
          </p>
          <div className="hero-actions mt-10 flex flex-wrap gap-4">
            <Link href="/projects" className="button-primary">
              View projects
            </Link>
            <Link href="/contact" className="button-secondary">
              Contact me
            </Link>
          </div>
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section className="section-shell scroll-reveal">
          <div className="flex items-end justify-between gap-6 border-b border-slate-200 pb-6 dark:border-white/10">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Selected projects
            </h2>
            <Link href="/projects" className="text-link text-sm">
              View all
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                href={`/projects/${project.slug}`}
                key={project._id}
                className="project-card scroll-reveal group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-white/5">
                  {project.coverImage?.image ? (
                    <Image
                      src={project.coverImage.image}
                      alt={project.coverImage.alt || project.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-sm text-slate-400">
                      {project.name}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{project.name}</h3>
                <p className="mt-2 text-sm leading-6">{project.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
