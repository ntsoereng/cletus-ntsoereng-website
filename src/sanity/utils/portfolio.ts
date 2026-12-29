import type { ProfileType, ProjectType } from "@/types";

// A compact copy of the published portfolio for builds and requests during a CMS outage.
export const fallbackProfile: ProfileType = {
  fullName: "Cletus Ntsoereng",
  headline: "Software Engineer and Web Developer",
  location: "Maseru, Lesotho",
  profileImage: { image: "/img/profile.webp" },
  skills: ["Python", "Django", "Next.js", "PHP", "WordPress"],
  socialLinks: {
    github: "https://github.com/ntsoereng",
    linkedin: "https://linkedin.com/in/ntsoereng",
    instagram: "https://instagram.com/mr.cletus.ntsoereng",
  },
};

export const fallbackProjects: ProjectType[] = [
  {
    name: "Khoboko Law Chambers",
    tagline:
      "A law firm website with a custom publishing system for legal articles, attorney profiles and practice areas.",
    slug: "khoboko-law-chambers",
    projectUrl: "https://khobokolawchambers.com",
    coverImage: { image: "/img/khoboko-law-chambers.webp" },
  },
  {
    name: "Sacred Heart High School",
    tagline:
      "An online admissions portal, alumni directory and news platform for my former high school.",
    slug: "sacred-heart-high-school",
    projectUrl: "https://sacredheart.ac.ls",
    coverImage: { image: "/img/sacred-heart-high-school.webp" },
  },
  {
    name: "Holy Family High School",
    tagline:
      "A school website where staff can publish news, upcoming events and academic information for families.",
    slug: "holy-family-high-school",
    projectUrl: "https://holyfamily.ac.ls",
    coverImage: { image: "/img/holy-family-high-school.webp" },
  },
];

// Match the exact asset so a new image published in Studio takes effect immediately.
const localImages: Record<string, string> = {
  "4abb43d48142676f90050176036490fafb7f8bf6-1254x1254.png": "/img/profile.webp",
  "5e682dce9b2877b74bcd2f9de9c373cdcd0a29f8-1672x941.png": "/img/khoboko-law-chambers.webp",
  "abe647c975a30e81e55238a8b806594662d73227-1672x941.png":
    "/img/sacred-heart-high-school.webp",
  "c616626f1334873d7aec0b4b591606f55e4c0e34-1361x699.png":
    "/img/holy-family-high-school.webp",
};

export function imageSource(url: string) {
  return localImages[url.split("/").pop()!] ?? url;
}

export function projectSummary(project: ProjectType) {
  const original = fallbackProjects.find(({ slug }) => slug === project.slug);
  // Expand the short labels on the original entries until edited in Studio.
  if (
    original &&
    ["Lawfirm website", "School Online Plattform", "School website"].includes(
      project.tagline,
    )
  ) {
    return original.tagline;
  }
  return project.tagline;
}
