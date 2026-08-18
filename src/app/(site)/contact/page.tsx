import type { Metadata } from "next";
import ContactForm from "@/components/global/ContactForm";

export const metadata: Metadata = {
  title: "Contact a Software Developer",
  description:
    "Contact Cletus Ntsoereng about a website, web application, digital product, or custom software system.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Cletus Ntsoereng",
    description:
      "Discuss a website, application, digital product, or custom software system.",
    url: "/contact",
  },
  twitter: {
    title: "Contact Cletus Ntsoereng",
    description:
      "Discuss a website, application, digital product, or custom software system.",
  },
};

export default function ContactPage() {
  return (
    <main className="section-shell pt-32 sm:pt-40">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <header className="scroll-reveal">
          <h1 className="text-balance text-5xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
            Contact
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8">
            Need a website, application, or software system? Send me a message
            or email me at{" "}
            <a
              href="mailto:contact@cletusntsoereng.com"
              className="text-link underline decoration-slate-300 underline-offset-4 dark:decoration-slate-600"
            >
              contact@cletusntsoereng.com
            </a>
            .
          </p>
        </header>
        <div className="scroll-reveal">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
