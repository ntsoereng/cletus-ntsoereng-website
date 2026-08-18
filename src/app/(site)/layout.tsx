import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/global/Navbar";
import { ThemeProvider } from "@/components/theme/theme-provider";
import Footer from "@/components/global/Footer";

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

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Cletus Ntsoereng",
  url: "https://cletusntsoereng.com",
  image: "https://cletusntsoereng.com/img/cletus-1.png",
  jobTitle: "Software Developer",
  email: "mailto:contact@cletusntsoereng.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Maseru",
    addressCountry: "LS",
  },
  sameAs: [
    "https://github.com/ntsoereng",
    "https://linkedin.com/in/ntsoereng",
    "https://instagram.com/ntsoereng",
  ],
  knowsAbout: [
    "Software development",
    "Web application development",
    "Full-stack development",
    "Software systems",
    "Product design",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider
          defaultTheme="system"
          attribute="class"
          enableSystem
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
