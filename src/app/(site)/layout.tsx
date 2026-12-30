import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import "@fontsource-variable/dm-sans/index.css";
import "../globals.css";
import Navbar from "@/components/global/Navbar";
import { ThemeProvider } from "@/components/theme/theme-provider";
import Footer from "@/components/global/Footer";
import { getProfile } from "@/sanity/utils/sanity.query";

export const revalidate = 3600;

export const metadata: Metadata = {
  ...pageMetadata(
    "/",
    "Cletus Ntsoereng — Software Developer",
    "Cletus Ntsoereng is a software developer in Maseru, Lesotho building websites, web apps and custom software for schools and businesses.",
  ),
  metadataBase: new URL("https://cletusntsoereng.com"),
  title: {
    default: "Cletus Ntsoereng — Software Developer",
    template: "%s — Cletus Ntsoereng",
  },
  applicationName: "Cletus Ntsoereng",
  authors: [{ name: "Cletus Ntsoereng", url: "https://cletusntsoereng.com" }],
  creator: "Cletus Ntsoereng",
  publisher: "Cletus Ntsoereng",
  keywords: [
    "software developer",
    "software engineer",
    "web application development",
    "custom software systems",
    "full-stack development",
    "Lesotho software developer",
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  const sameAs = Object.values(profile.socialLinks || {}).filter((url): url is string =>
    Boolean(url),
  );
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName || "Cletus Ntsoereng",
    url: "https://cletusntsoereng.com",
    image: new URL(
      profile.profileImage?.image || "/img/cletus-1-cutout.webp",
      "https://cletusntsoereng.com",
    ).href,
    jobTitle: "Software Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Maseru",
      addressCountry: "LS",
    },
    sameAs,
    knowsAbout: [
      "Software development",
      "Web application development",
      "Full-stack development",
      "Software systems",
      "Product design",
    ],
  };
  const structuredData = JSON.stringify(personSchema).replace(/</g, "\\u003c");

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <ThemeProvider
          defaultTheme="system"
          disableTransitionOnChange
          attribute="class"
          enableSystem
        >
          <Navbar />
          {children}
          <Footer fullName={profile.fullName} socialLinks={profile.socialLinks} />
        </ThemeProvider>
      </body>
    </html>
  );
}
