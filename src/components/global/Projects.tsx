import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import type { ProjectType } from "@/types";
import { imageSource, projectSummary } from "@/sanity/utils/portfolio";

export default function Projects({
  projects,
  heading: Heading = "h2",
}: {
  projects: ProjectType[];
  heading?: "h2" | "h3";
}) {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <Link
          href={`/projects/${project.slug}`}
          key={project.slug}
          className="project-card reveal"
        >
          <div className="project-cover">
            {project.coverImage?.image ? (
              <Image
                src={imageSource(project.coverImage.image)}
                alt=""
                fill
                loading={index < 2 ? "eager" : "lazy"}
                sizes="(min-width: 1320px) 580px, (min-width: 721px) 45vw, 92vw"
              />
            ) : (
              <span aria-hidden>{project.name}</span>
            )}
          </div>
          <div className="project-caption">
            <div>
              <Heading>{project.name}</Heading>
              <p>{projectSummary(project)}</p>
            </div>
            <span className="project-arrow" aria-hidden>
              <FiArrowUpRight />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
