import { cache } from "react";
import { groq } from "next-sanity";
import client from "@/sanity/config/sanity.client";
import type { ProfileType, ProjectType } from "@/types";
import { fallbackProfile, fallbackProjects } from "./portfolio";

const options = { next: { revalidate: 3600 } };

function reportError(error: unknown) {
  console.warn(
    "Could not load portfolio from Sanity.",
    error instanceof Error ? error.message : error,
  );
}

export const getProfile = cache(async (): Promise<ProfileType> => {
  try {
    const profile = await client.fetch<ProfileType | null>(
      groq`*[_type == "profile"][0]{
        fullName, headline, shortBio, location, fullBio, socialLinks, skills,
        profileImage {alt, "image": asset->url},
        "resumeURL": resumeURL.asset->url
      }`,
      {},
      options,
    );
    return profile ?? fallbackProfile;
  } catch (error) {
    reportError(error);
    return fallbackProfile;
  }
});

const projectFields = groq`
  name, tagline, projectUrl, "slug": slug.current,
  coverImage {alt, "image": asset->url}
`;

export const getProjects = cache(async (): Promise<ProjectType[]> => {
  try {
    return await client.fetch<ProjectType[]>(
      groq`*[_type == "project" && defined(slug.current)] | order(coalesce(featured, false) desc, _createdAt asc) {
        ${projectFields}
      }`,
      {},
      options,
    );
  } catch (error) {
    reportError(error);
    return fallbackProjects;
  }
});

export const getSingleProject = cache(async (slug: string): Promise<ProjectType | null> => {
  try {
    return await client.fetch<ProjectType | null>(
      groq`*[_type == "project" && slug.current == $slug][0]{
        ${projectFields}, description
      }`,
      { slug },
      options,
    );
  } catch (error) {
    reportError(error);
    return fallbackProjects.find((project) => project.slug === slug) ?? null;
  }
});
