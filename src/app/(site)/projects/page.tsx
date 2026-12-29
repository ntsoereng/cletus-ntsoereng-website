import Invitation from "@/components/global/Invitation";
import { getProjects } from "@/sanity/utils/sanity.query";
import Projects from "@/components/global/Projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/projects",
  "Software development projects",
  "See how Cletus Ntsoereng built websites, admissions portals and publishing tools for schools and businesses in Lesotho.",
);

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <main className="shell inside-page" id="main">
      <header className="page-heading">
        <p className="eyebrow">Portfolio</p>
        <h1>
          Projects<span className="dot">.</span>
        </h1>
      </header>
      {projects.length ? (
        <Projects projects={projects} />
      ) : (
        <p className="lead">For examples of my work, please get in touch.</p>
      )}
      <Invitation />
    </main>
  );
}
