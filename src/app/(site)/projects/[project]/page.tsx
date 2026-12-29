import Invitation from "@/components/global/Invitation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { getProjects, getSingleProject } from "@/sanity/utils/sanity.query";
import { imageSource, projectSummary } from "@/sanity/utils/portfolio";
import PortableContent from "@/components/global/PortableContent";

type Props = {
  params: Promise<{ project: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(({ slug }) => ({ project: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: slug } = await params;
  const project = await getSingleProject(slug);
  if (!project) notFound();

  const image = project.coverImage?.image;
  const description = projectSummary(project);
  return {
    title: project.name,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.name,
      description,
      url: `/projects/${slug}`,
      type: "article",
      images: image ? [{ url: image, alt: project.coverImage?.alt || project.name }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: project.name,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { project: slug } = await params;
  const project = await getSingleProject(slug);
  if (!project) notFound();

  return (
    <main id="main" className="shell inside-page">
      <article>
        <Link href="/projects" className="text-link">
          <FiArrowLeft aria-hidden /> All projects
        </Link>
        <header className="project-heading">
          <div>
            <h1>
              {project.name}
              <span className="dot">.</span>
            </h1>
            <p className="lead">{projectSummary(project)}</p>
          </div>
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="button button-primary"
            >
              Visit website <FiArrowUpRight aria-hidden />
            </a>
          )}
        </header>

        {project.coverImage?.image && (
          <Image
            src={imageSource(project.coverImage.image)}
            width={1672}
            height={941}
            alt={project.coverImage.alt || project.name}
            sizes="(max-width: 1300px) 92vw, 1180px"
            preload
            className="detail-cover"
          />
        )}

        {project.description?.length ? (
          <div className="rich-text project-story">
            <PortableContent value={project.description} />
          </div>
        ) : null}
      </article>
      <Invitation />
    </main>
  );
}
