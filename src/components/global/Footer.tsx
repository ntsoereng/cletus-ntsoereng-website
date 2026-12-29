import { FiArrowUp } from "react-icons/fi";
import type { ProfileType } from "@/types";
import SocialLinks from "./SocialLinks";

export default function Footer({
  fullName,
  socialLinks,
}: Pick<ProfileType, "fullName" | "socialLinks">) {
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <p>
          © {new Date().getFullYear()} {fullName}
        </p>
        <SocialLinks links={socialLinks} showInstagram />
        <a href="#top" className="text-link">
          Back to top <FiArrowUp aria-hidden />
        </a>
      </div>
    </footer>
  );
}
