"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site, socials, works } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="header__left">
          <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
            <span />
          </button>
          <Link href="/" className="wordmark">
            {site.name}
          </Link>
        </div>
        <Link href="/works" className="link-line header__cta">
          See works
        </Link>
      </header>

      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav className="menu__nav">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} className={pathname === n.href ? "is-active" : ""} style={{ transitionDelay: `${open ? 120 + i * 60 : 0}ms` }} tabIndex={open ? 0 : -1}>
              <span className="menu__num">0{i + 1}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="menu__aside">
          <p className="eyebrow">Selected works</p>
          <ul>
            {works.slice(0, 5).map((w) => (
              <li key={w.slug}>
                <Link href={`/works/${w.slug}`} tabIndex={open ? 0 : -1}>
                  {w.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow">Follow</p>
          <ul>
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
