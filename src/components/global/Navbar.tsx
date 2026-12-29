"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { navLinks } from "@/lib/navlinks";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-row">
        <Link
          href="/"
          aria-label="CN. Cletus Ntsoereng, home"
          className="wordmark"
          onClick={() => setOpen(false)}
        >
          CN<span>.</span>
        </Link>
        <div className="nav-tools">
          <ThemeSwitcher />
          <Link
            className="button button-dark"
            href="/contact"
            onClick={() => setOpen(false)}
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Let’s talk <FiArrowUpRight aria-hidden />
          </Link>
          <button
            type="button"
            ref={menuButton}
            className="menu-button icon-link"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
        <nav
          id="primary-navigation"
          aria-label="Primary"
          className="site-nav"
          data-open={open}
        >
          {navLinks.map(({ title, slug }) => {
            const current = slug === "/" ? pathname === "/" : pathname.startsWith(slug);
            return (
              <Link
                key={slug}
                href={slug}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
              >
                {title}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
