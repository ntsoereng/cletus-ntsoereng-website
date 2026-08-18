import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProfile } from "@/sanity/utils/sanity.query";
import PortableContent from "@/components/global/PortableContent";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cletus Ntsoereng, a software developer building websites, applications, digital products, and software systems from Maseru, Lesotho.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Cletus Ntsoereng",
    description:
      "Software developer building websites, applications, digital products, and software systems.",
    url: "/about",
  },
  twitter: {
    title: "About Cletus Ntsoereng",
    description:
      "Software developer building websites, applications, digital products, and software systems.",
  },
};

export default async function About() {
  const profiles = await getProfile();
  const profile = profiles[0];

  if (!profile) {
    return null;
  }

  return (
    <main className="section-shell pt-32 sm:pt-40">
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="parallax-media-frame scroll-reveal">
          <Image
            className="parallax-media aspect-[4/5] w-full object-cover"
            src={profile.profileImage.image}
            alt={profile.profileImage.alt}
            priority
            width={700}
            height={875}
          />
        </div>

        <div className="scroll-reveal">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            About
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
            {profile.headline}
          </h1>
          <div className="rich-text mt-8 text-lg leading-8">
            <PortableContent value={profile.fullBio} />
          </div>
          <Link href="/contact" className="button-primary mt-10">
            Contact me
          </Link>
        </div>
      </div>

      {profile.skills?.length > 0 && (
        <section className="scroll-reveal mt-20 grid gap-8 border-t border-slate-200 pt-10 dark:border-white/10 md:grid-cols-[1fr_2fr]">
          <h2 className="text-xl font-semibold">Capabilities</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-slate-600 dark:text-slate-300">
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
