import type { Metadata } from "next";

const image = {
  url: "/img/social-card.png",
  alt: "Cletus Ntsoereng, software developer in Maseru, Lesotho",
  width: 1200,
  height: 630,
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = path === "/" ? title : `${title} — Cletus Ntsoereng`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: "Cletus Ntsoereng",
      type: "website",
      locale: "en_ZA",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
