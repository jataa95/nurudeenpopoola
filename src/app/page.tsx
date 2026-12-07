import Image from "next/image";
import Link from "next/link";
import { bio, getWork, reels, site, stats, studio, works } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { LoopVideo } from "@/components/Media";
import { ExhibitionTable } from "@/components/ExhibitionTable";

export default function Home() {
  const left = getWork("the-blue-of-yesterday")!;
  const centre = getWork("an-ode-to-forever")!;
  const right = getWork("iwalewa")!;
  const feature = getWork("the-colour-of-character")!;

  return (
    <>
      {/* HERO */}
      <section className="hero container">
        <Reveal className="hero__kicker">
          <span>The blue</span>
          <i className="rule" />
          <span>of being</span>
        </Reveal>
        <h1 className="hero__title">
          <Reveal as="span" className="hero__l1" delay={80}>
            Art as a <b>mirror,</b>
          </Reveal>
          <Reveal as="span" className="hero__l2" delay={180}>
            colour as a voice<sup>©</sup>
          </Reveal>
        </h1>
        <Reveal as="p" className="hero__aside" delay={260}>
          Paintings and charcoal studies by {site.name}, {site.city}.
        </Reveal>

        <div className="hero__stack">
          <Link href={`/works/${left.slug}`} className="hero__card hero__card--l" aria-label={left.title}>
            <Image src={left.image.src} alt={left.image.alt} fill priority sizes="(max-width: 700px) 50vw, 32vw" style={{ objectFit: "cover" }} />
          </Link>
          <Link href={`/works/${right.slug}`} className="hero__card hero__card--r" aria-label={right.title}>
            <Image src={right.image.src} alt={right.image.alt} fill priority sizes="(max-width: 700px) 50vw, 32vw" style={{ objectFit: "cover" }} />
          </Link>
          <Link href={`/works/${centre.slug}`} className="hero__card hero__card--c" aria-label={centre.title}>
            <Image src={centre.image.src} alt={centre.image.alt} fill priority sizes="(max-width: 700px) 60vw, 30vw" style={{ objectFit: "cover" }} />
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section className="container about">
        <div className="about__label">
          <span>Lagos, NG</span>
          <span>
            About
            <br />
            the artist
          </span>
        </div>
        <div className="about__body">
          <Reveal as="p" className="lede">
            {bio.short}
          </Reveal>
          <ul className="stats">
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 80}>
                <span>{s.value}</span>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </ul>
          <Link href="/about" className="link-line">
            Read biography
          </Link>
        </div>
      </section>

      {/* STUDIO COLLAGE */}
      <section className="container collage">
        <Reveal className="collage__big">
          <Image src={studio.hero.src} alt={studio.hero.alt} fill sizes="(max-width: 700px) 100vw, 48vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </Reveal>
        <Reveal className="collage__sm" delay={100}>
          <Image src={studio.c.src} alt={studio.c.alt} fill sizes="(max-width: 700px) 100vw, 48vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </Reveal>
        <Reveal className="collage__sm" delay={180}>
          <Image src={studio.b.src} alt={studio.b.alt} fill sizes="(max-width: 700px) 100vw, 48vw" style={{ objectFit: "cover", objectPosition: "50% 28%" }} />
        </Reveal>
      </section>

      {/* CURRENT */}
      <section className="container current">
        <p className="eyebrow">Latest solo exhibition</p>
        <h2 className="h-display">
          The quiet
          <br />
          <b>between us</b>
        </h2>
        <div className="current__row">
          <Link href="/about#exhibitions" className="link-line">
            All exhibitions
          </Link>
          <div className="current__meta">
            <p className="eyebrow">TR Art Gallery, Lagos — 2026</p>
            <p className="muted">{site.name}&rsquo;s third solo exhibition, presented at TR Art Gallery in Lagos.</p>
          </div>
        </div>
      </section>

      {/* DARK — FEATURE + EXHIBITIONS */}
      <section className="dark exh">
        <div className="container">
          <Reveal className="exh__feature">
            <Link href={`/works/${feature.slug}`} aria-label={feature.title}>
              <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(max-width: 1200px) 100vw, 1200px" style={{ objectFit: "cover", objectPosition: "50% 38%" }} />
              <span className="exh__tag">
                {feature.title} — {feature.series}
              </span>
            </Link>
          </Reveal>
          <h2 className="exh__head">
            <span>Selected</span>
            <b>exhibitions</b>
          </h2>
          <ExhibitionTable />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="works-strip">
        <Marquee items={works} />
        <div className="container sel">
          <h2 className="h-display sel__h">
            Selected
            <br />
            <b>works</b>
          </h2>
          <div>
            <p className="muted">
              Figures rendered in blue, crowned with thin gold halos and set against fields of colour — each painting holds a small, quiet story about love, memory,
              character and where we come from.
            </p>
            <Link href="/works" className="link-line">
              View all works
            </Link>
          </div>
        </div>
      </section>

      {/* DARK — STUDIO REELS */}
      <section className="dark reels">
        <div className="container">
          <div className="reels__top">
            <h2 className="h-display">
              From the
              <br />
              <b className="indent">studio</b>
            </h2>
            <a href={site.instagram.href} target="_blank" rel="noreferrer" className="link-line link-line--light">
              More on Instagram
            </a>
          </div>
          <div className="reels__grid">
            {reels.map((r, i) => (
              <Reveal key={r.src} delay={i * 80}>
                <Link href={r.href} className="reel">
                  <span className="reel__media">
                    <LoopVideo src={r.src} poster={r.poster} label={`${r.title} — studio video`} />
                  </span>
                  <b>{r.title}</b>
                  <span>{r.label}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMISSION CTA */}
      <section className="cta">
        <div className="cta__img cta__img--l">
          <Image src={studio.e.src} alt={studio.e.alt} fill sizes="(max-width: 700px) 40vw, 22vw" style={{ objectFit: "cover" }} />
        </div>
        <div className="cta__img cta__img--r">
          <Image src={centre.gallery[0].src} alt={centre.gallery[0].alt} fill sizes="(max-width: 700px) 40vw, 22vw" style={{ objectFit: "cover" }} />
        </div>
        <div className="cta__body">
          <Reveal as="h2" className="cta__h">
            Own a <b>painting</b> or
            <br />
            commission a <b>portrait</b>
          </Reveal>
          <p className="muted">
            &ldquo;Art goes beyond capturing a face; it preserves memories and keeps the presence of our loved ones alive, even in their absence.&rdquo;
          </p>
          <Link href="/contact" className="btn">
            Start an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
