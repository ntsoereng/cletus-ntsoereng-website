import Projects from "@/components/global/Projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Development Projects",
  description:
    "Explore websites, web applications, digital products, and software systems designed and developed by Cletus Ntsoereng.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Software Development Projects — Cletus Ntsoereng",
    description:
      "Selected websites, applications, digital products, and software systems built by Cletus Ntsoereng.",
    url: "/projects",
  },
  twitter: {
    title: "Software Development Projects — Cletus Ntsoereng",
    description:
      "Selected websites, applications, digital products, and software systems built by Cletus Ntsoereng.",
  },
};

export default async function Project() {
  return (
    <>
      <Projects />
    </>
  );
}
