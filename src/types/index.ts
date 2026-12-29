import type { PortableTextBlock } from "sanity";

type PortfolioImage = {
  alt?: string | null;
  image: string;
};

export type ProfileType = {
  fullName: string;
  headline?: string;
  profileImage?: PortfolioImage;
  shortBio?: string;
  fullBio?: PortableTextBlock[];
  location?: string;
  resumeURL?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    instagram?: string;
  };
  skills?: string[];
};

export type ProjectType = {
  name: string;
  tagline: string;
  slug: string;
  projectUrl?: string;
  coverImage?: PortfolioImage;
  description?: PortableTextBlock[];
};
