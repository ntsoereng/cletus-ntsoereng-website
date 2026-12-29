import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { contactEmail } from "@/lib/navlinks";
import type { ProfileType } from "@/types";

export default function SocialLinks({
  links,
  showInstagram = false,
}: {
  links: ProfileType["socialLinks"];
  showInstagram?: boolean;
}) {
  const items = [
    { label: "GitHub", url: links?.github, Icon: FaGithub },
    { label: "LinkedIn", url: links?.linkedin, Icon: FaLinkedin },
    { label: "Instagram", url: showInstagram && links?.instagram, Icon: FaInstagram },
    { label: "Email Cletus", url: `mailto:${contactEmail}`, Icon: FiMail },
  ];

  return (
    <div className="socials">
      {items.map(
        ({ label, url, Icon }) =>
          url && (
            <a
              className="icon-link"
              key={label}
              href={url}
              target={url.startsWith("https:") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden />
            </a>
          ),
      )}
    </div>
  );
}
