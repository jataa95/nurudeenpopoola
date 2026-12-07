import Link from "next/link";
import Image from "next/image";
import { nav, site, socials, works, studio } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__band" aria-hidden>
        <Image src={studio.d.src} alt="" fill sizes="50vw" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
      </div>
      <div className="container footer__grid">
        <div className="footer__news">
          <h2 className="h-section">Stay close</h2>
          <p>New paintings, sketches and studio moments are shared first on Instagram. Follow along, or send a message about commissions and available works.</p>
          <div className="footer__actions">
            <a className="btn btn--light" href={site.instagram.href} target="_blank" rel="noreferrer">
              Follow {site.instagram.handle}
            </a>
            <Link className="link-line link-line--light" href="/contact">
              Enquire
            </Link>
          </div>
          <div className="footer__brand">
            <span className="footer__logo">{site.name}</span>
            <span>{site.role}</span>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            <span className="footer__city">{site.city}</span>
          </div>
        </div>
        <div className="footer__cols">
          <div>
            <h3>Works</h3>
            <ul>
              {works.slice(0, 4).map((w) => (
                <li key={w.slug}>
                  <Link href={`/works/${w.slug}`}>{w.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Follow</h3>
            <ul>
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Quick links</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Series</h3>
            <ul>
              <li>
                <Link href="/works?filter=iwa">Iwa series</Link>
              </li>
              <li>
                <Link href="/works?filter=painting">Paintings</Link>
              </li>
              <li>
                <Link href="/works?filter=charcoal">Charcoal</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} {site.name}. All artworks © the artist.</span>
        <span>{site.city}</span>
      </div>
    </footer>
  );
}
