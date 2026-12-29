import { FiArrowUpRight, FiDownload, FiMapPin } from "react-icons/fi";
import { imageSource } from "@/sanity/utils/portfolio";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { getProfile } from "@/sanity/utils/sanity.query";
import PortableContent from "@/components/global/PortableContent";

export const revalidate = 3600;

const processSteps = [
  {
    title: "Brainstorm",
    description:
      "We explore the idea, the problem it solves, and what a successful outcome looks like.",
  },
  {
    title: "Requirements",
    description:
      "I gather the content, features, technical needs, and constraints that will shape the work.",
  },
  {
    title: "Scope & budget",
    description:
      "We agree on priorities, deliverables, timing, and a practical budget before development begins.",
  },
  {
    title: "Development",
    description:
      "I design and build in focused stages, sharing progress and inviting feedback along the way.",
  },
  {
    title: "Launch",
    description:
      "After testing and final approval, I prepare the product and take it live with care.",
  },
  {
    title: "Ongoing support",
    description:
      "We can arrange maintenance, updates, and improvements after launch based on what you need.",
  },
];

export const metadata = pageMetadata(
  "/about",
  "About",
  "Meet Cletus Ntsoereng, a software developer in Maseru, Lesotho. Explore his tools and how he works with clients from planning to launch.",
);

export default async function About() {
  const profile = await getProfile();

  return (
    <main id="main" className="shell inside-page">
      <section className="about-grid">
        <div className="about-photo">
          <Image
            src={imageSource(profile.profileImage?.image || "/img/profile.webp")}
            alt={profile.profileImage?.alt || profile.fullName}
            preload
            width={800}
            height={800}
            sizes="(max-width: 720px) 90vw, 40vw"
          />
        </div>
        <div>
          <p className="eyebrow">About me</p>
          <h1>
            I’m {profile.fullName.split(" ")[0]}
            <span className="dot">.</span>
          </h1>
          <p className="lead">{profile.headline}</p>
          {profile.location && (
            <p className="location">
              <FiMapPin aria-hidden />
              {profile.location}
            </p>
          )}
          <div className="rich-text">
            {profile.fullBio?.length ? (
              <PortableContent value={profile.fullBio} />
            ) : (
              <p>
                {profile.shortBio ||
                  "I work with schools and businesses to build websites and applications. My projects range from online admissions to custom tools that let teams publish their own content."}
              </p>
            )}
          </div>
          <div className="about-actions">
            <Link href="/contact" className="button button-primary">
              Get in touch <FiArrowUpRight aria-hidden />
            </Link>
            {profile.resumeURL && (
              <a
                className="text-link"
                href={profile.resumeURL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <FiDownload aria-hidden />
              </a>
            )}
          </div>
        </div>
      </section>

      {!!profile.skills?.length && (
        <section className="section-block skills reveal">
          <h2>
            Tools I use<span className="dot">.</span>
          </h2>
          <ul>
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="section-block">
        <h2>
          How I work<span className="dot">.</span>
        </h2>
        <ol className="process-grid">
          {processSteps.map((step, index) => (
            <li key={step.title} className="reveal">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
