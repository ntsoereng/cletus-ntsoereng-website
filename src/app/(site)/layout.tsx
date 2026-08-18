import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/global/Navbar";
import { ThemeProvider } from "@/components/theme/theme-provider";
import Footer from "@/components/global/Footer";
import { getProfile } from "@/sanity/utils/sanity.query";

export const metadata: Metadata = {
  metadataBase: new URL("https://cletusntsoereng.com"),
  title: {
    default: "Cletus Ntsoereng — Software Developer",
    template: "%s — Cletus Ntsoereng",
  },
  description:
    "Software developer in Lesotho building websites, web applications, digital products, and dependable software systems for organizations worldwide.",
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
  openGraph: {
    title: "Cletus Ntsoereng — Software Developer",
    description:
      "Websites, applications, digital products, and software systems designed and built for real business needs.",
    url: "https://cletusntsoereng.com",
    siteName: "Cletus Ntsoereng",
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Cletus Ntsoereng — Software Developer",
    description:
      "Websites, applications, digital products, and software systems designed and built for real business needs.",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profiles = await getProfile();
  const profile = profiles[0];
  const sameAs = Object.values(profile?.socialLinks || {}).filter(
    (url): url is string => Boolean(url),
  );
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile?.fullName || "Cletus Ntsoereng",
    url: "https://cletusntsoereng.com",
    image:
      profile?.profileImage?.image ||
      "https://cletusntsoereng.com/img/cletus-1.png",
    jobTitle: "Software Developer",
    email: `mailto:${profile?.email || "contact@cletusntsoereng.com"}`,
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
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
        <ThemeProvider
          defaultTheme="system"
          attribute="class"
          enableSystem
        >
          <Navbar />
          {children}
          <Footer
            fullName={profile?.fullName}
            socialLinks={profile?.socialLinks}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
