import Link from "next/link";
import type { ProfileType } from "@/types";

type FooterProps = {
  fullName?: string;
  socialLinks?: ProfileType["socialLinks"];
};

export default function Footer({ fullName, socialLinks }: FooterProps) {
  const links = [
    ["LinkedIn", socialLinks?.linkedin],
    ["GitHub", socialLinks?.github],
    ["Instagram", socialLinks?.instagram],
  ].filter((link): link is [string, string] => Boolean(link[1]));

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold text-ink dark:text-white">
            {fullName || "Cletus Ntsoereng"}
          </Link>
          <p className="mt-2 text-sm">© {new Date().getFullYear()}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map(([label, url]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
