"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/navlinks";

export default function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isNavOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isNavOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-[#111111]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-ink dark:text-white"
          aria-label="Cletus Ntsoereng, home"
        >
          Cletus Ntsoereng
        </Link>

        <nav
          id="mobile-navigation"
          aria-label="Primary navigation"
          className={`fixed inset-x-0 bottom-0 top-16 z-50 h-[calc(100dvh-4rem)] overflow-y-auto bg-white px-5 py-8 transition-transform duration-200 dark:bg-[#111111] lg:static lg:flex lg:h-auto lg:translate-x-0 lg:items-center lg:overflow-visible lg:bg-transparent lg:p-0 lg:dark:bg-transparent ${
            isNavOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-7">
            {navLinks.map((navLink) => {
              const isActive =
                navLink.slug === "/"
                  ? pathname === "/"
                  : pathname.startsWith(navLink.slug);

              return (
                <li key={navLink.slug}>
                  <Link
                    href={navLink.slug}
                    onClick={() => setIsNavOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block border-b border-slate-200 py-4 text-lg font-medium dark:border-white/10 lg:border-0 lg:py-2 lg:text-sm ${
                      isActive
                        ? "text-ink underline decoration-brand decoration-2 underline-offset-8 dark:text-white"
                        : "text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {navLink.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setIsNavOpen((open) => !open)}
          aria-expanded={isNavOpen}
          aria-controls="mobile-navigation"
          className="grid size-10 place-items-center text-ink dark:text-white lg:hidden"
        >
          <span className="sr-only">
            {isNavOpen ? "Close navigation" : "Open navigation"}
          </span>
          {isNavOpen ? (
            <span aria-hidden="true" className="text-2xl leading-none">
              ×
            </span>
          ) : (
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
