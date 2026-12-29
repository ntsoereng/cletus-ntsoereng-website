import Invitation from "@/components/global/Invitation";
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { getProfile, getProjects } from "@/sanity/utils/sanity.query";
import Portrait from "@/components/global/Portrait";
import Projects from "@/components/global/Projects";
import SocialLinks from "@/components/global/SocialLinks";

export default async function Home() {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);
  const [firstName, ...lastName] = profile.fullName.trim().split(/\s+/);
  const hasWork = projects.length > 0;

  return (
    <main id="main">
      <section className="shell hero" aria-labelledby="intro">
        <div className="hero-copy">
          <p className="eyebrow">Software developer</p>
          <h1 id="intro">
            {firstName} <br />
            {lastName.join(" ")}
            <span className="dot">.</span>
          </h1>
          <p className="hero-bio">
            I build websites, web apps and custom software for schools, businesses and
            organisations in Lesotho and beyond.
          </p>
          <div className="hero-actions">
            {hasWork ? (
              <a href="#work" className="button button-primary">
                View my work <FiArrowDown aria-hidden />
              </a>
            ) : (
              <Link href="/about" className="button button-primary">
                About me <FiArrowUpRight aria-hidden />
              </Link>
            )}
            <SocialLinks links={profile.socialLinks} />
          </div>
        </div>
        <Portrait location={profile.location} />
      </section>

      {hasWork && (
        <section className="shell section-block" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">
              Selected work<span className="dot">.</span>
            </h2>
            <Link href="/projects" className="text-link">
              All projects <FiArrowUpRight aria-hidden />
            </Link>
          </div>
          <Projects projects={projects.slice(0, 2)} heading="h3" />
        </section>
      )}

      <Invitation />
    </main>
  );
}
