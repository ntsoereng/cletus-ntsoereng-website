import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/sanity/utils/sanity.query";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <main className="section-shell pt-32 sm:pt-40">
      <header className="scroll-reveal max-w-3xl border-b border-slate-200 pb-10 dark:border-white/10">
        <h1 className="text-balance text-5xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
          Projects
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8">
          Selected websites, applications, and software systems.
        </p>
      </header>

      <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((project) => (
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
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-sm text-slate-400">
                  {project.name}
                </span>
              )}
            </div>
            <div className="mt-5 flex items-start justify-between gap-5">
              <div>
                <h2 className="text-xl font-semibold">{project.name}</h2>
                <p className="mt-2 leading-7">{project.tagline}</p>
              </div>
              <span aria-hidden="true" className="mt-1 text-slate-400 transition group-hover:translate-x-1 group-hover:text-ink dark:group-hover:text-white">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
