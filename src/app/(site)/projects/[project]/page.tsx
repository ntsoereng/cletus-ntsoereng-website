import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSingleProject } from "@/sanity/utils/sanity.query";
import PortableContent from "@/components/global/PortableContent";

type Props = {
  params: Promise<{ project: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: slug } = await params;
  const project = await getSingleProject(slug);
  const image = project.coverImage?.image;

  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.name,
      description: project.tagline,
      url: `/projects/${slug}`,
      type: "article",
      images: image ? [{ url: image, alt: project.coverImage?.alt || project.name }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: project.name,
      description: project.tagline,
      images: image ? [image] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { project: slug } = await params;
  const project = await getSingleProject(slug);

  return (
    <main className="section-shell pt-32 sm:pt-40">
      <article>
        <Link href="/projects" className="text-link text-sm">
          ← Projects
        </Link>

        <header className="scroll-reveal mt-12 grid gap-8 border-b border-slate-200 pb-10 dark:border-white/10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h1 className="text-balance text-5xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8">{project.tagline}</p>
          </div>
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="button-secondary"
            >
              Visit website ↗
            </a>
          )}
        </header>

        {project.coverImage?.image && (
          <Image
            src={project.coverImage.image}
            width={1400}
            height={1050}
            alt={project.coverImage.alt || project.name}
            priority
            className="scroll-reveal mt-10 aspect-[4/3] w-full object-cover"
          />
        )}

        <div className="rich-text scroll-reveal mx-auto mt-14 max-w-3xl text-lg leading-8">
          <PortableContent value={project.description} />
        </div>

        <aside className="scroll-reveal mx-auto mt-16 flex max-w-3xl flex-col items-start justify-between gap-6 border-t border-slate-200 pt-8 dark:border-white/10 sm:flex-row sm:items-center">
          <p className="text-base text-ink dark:text-white">Have a project in mind?</p>
          <Link href="/contact" className="text-link">
            Contact me →
          </Link>
        </aside>
      </article>
    </main>
  );
}
