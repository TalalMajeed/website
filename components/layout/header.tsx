"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme";

const navItems = [
  ["About", "/#about"],
  ["Research", "/research"],
  ["Experience", "/#experience"],
  ["Projects", "/projects"],
  ["Writing", "/writing"],
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the phone menu whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`header fixed inset-x-0 top-0 z-[100] border-b backdrop-blur-[14px] transition-colors duration-300 ${
        scrolled
          ? "border-[var(--line)] bg-[rgb(var(--ink-rgb)_/_80%)]"
          : "border-transparent bg-[rgb(var(--ink-rgb)_/_55%)]"
      }`}
      id="header"
    >
      <div className="mx-auto flex w-full max-w-[var(--maxw)] items-center justify-between px-[var(--gutter)] py-[18px]">
        <Link
          href="/"
          className="brand whitespace-nowrap [font-family:var(--display)] text-[19px] font-semibold tracking-[-0.02em] max-[780px]:text-base"
          data-link
        >
          Talal <span className="text-[var(--accent)]">Majeed</span>
        </Link>
        <nav className="nav flex items-center gap-9 max-[780px]:gap-3" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="relative text-[13px] font-medium tracking-[0.02em] text-[var(--muted)] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--accent)] after:transition-all hover:text-[var(--text)] hover:after:w-full max-[780px]:hidden"
              data-link
            >
              {label}
            </Link>
          ))}
          <a
            href="/Talal%20Majeed%20-%20Resume.pdf"
            download
            className="relative text-[13px] font-medium tracking-[0.02em] text-[var(--muted)] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--accent)] after:transition-all hover:text-[var(--text)] hover:after:w-full max-[780px]:hidden"
            data-link
          >
            Resume
          </a>
          <Button href="/#contact" variant="nav" className="max-[780px]:hidden">
            Get in touch <span aria-hidden="true">-&gt;</span>
          </Button>
          <ThemeToggle />
          <button
            type="button"
            className="hidden h-9 items-center border border-[var(--line)] px-3 [font-family:var(--mono)] text-[11px] text-[var(--text)] max-[780px]:inline-flex"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            data-link
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>
      </div>
      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="hidden border-t border-[var(--line)] bg-[var(--ink)] px-[var(--gutter)] pb-6 pt-2 max-[780px]:block"
        >
          {[...navItems, ["Resume", "/Talal%20Majeed%20-%20Resume.pdf"], ["Contact", "/#contact"]].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center border-b border-[var(--line)] [font-family:var(--display)] text-[20px] tracking-[-0.01em] text-[var(--text)]"
              data-link
            >
              {label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
