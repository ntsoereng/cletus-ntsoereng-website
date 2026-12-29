import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { contactEmail } from "@/lib/navlinks";
import { getProfile } from "@/sanity/utils/sanity.query";
import SocialLinks from "@/components/global/SocialLinks";
import { pageMetadata } from "@/lib/metadata";
import ContactForm from "@/components/global/ContactForm";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Get in touch with Cletus Ntsoereng about your next website, web application or custom software project.",
);

export default async function ContactPage() {
  const profile = await getProfile();
  return (
    <main id="main" className="shell inside-page contact-grid">
      <header>
        <p className="eyebrow">Contact</p>
        <h1>
          Let’s talk<span className="dot">.</span>
        </h1>
        <p className="lead">
          Tell me what you’re working on, who it’s for and where you’d like some help.
        </p>
        <a href={`mailto:${contactEmail}`} className="text-link">
          {contactEmail} <FiArrowUpRight aria-hidden />
        </a>
        {profile.location && (
          <p className="location">
            <FiMapPin aria-hidden />
            {profile.location}
          </p>
        )}
        <SocialLinks links={profile.socialLinks} />
      </header>
      <ContactForm />
    </main>
  );
}
