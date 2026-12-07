import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { awards, bio, site, studio } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { ExhibitionTable } from "@/components/ExhibitionTable";

export const metadata: Metadata = {
  title: "About",
  description: bio.short,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="container page">
        <div className="page__head">
          <Reveal as="h1" className="h-display">
            About
            <br />
            <b className="indent">the artist</b>
          </Reveal>
          <Reveal as="p" className="muted page__intro" delay={120}>
            {site.tagline}
          </Reveal>
        </div>

        <div className="bio">
          <Reveal className="bio__img">
            <Image src={studio.portrait.src} alt={studio.portrait.alt} width={studio.portrait.w} height={studio.portrait.h} priority sizes="(max-width: 900px) 100vw, 40vw" />
          </Reveal>
          <div className="bio__text">
            <p className="lede">{bio.short}</p>
            {bio.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <blockquote>
              {bio.practice.map((q) => (
                <p key={q}>&ldquo;{q}&rdquo;</p>
              ))}
            </blockquote>
          </div>
        </div>
      </section>

      <section className="container strip3">
        {[studio.a, studio.c, studio.b].map((s, i) => (
          <Reveal key={s.src} delay={i * 80} className="strip3__item">
            <Image src={s.src} alt={s.alt} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
          </Reveal>
        ))}
      </section>

      <section className="dark exh" id="exhibitions">
        <div className="container">
          <h2 className="exh__head">
            <span>Exhibitions</span>
            <b>&amp; shows</b>
          </h2>
          <ExhibitionTable />

          <h2 className="exh__head exh__head--sm">
            <span>Awards</span>
            <b>&amp; education</b>
          </h2>
          <div className="table">
            {awards.map((a) => (
              <div className="table__row table__row--2" key={a.title}>
                <span>{a.year}</span>
                <span>{a.title}</span>
              </div>
            ))}
            <div className="table__row table__row--2">
              <span>HND</span>
              <span>Fine Art (Painting), Yaba College of Technology, Lagos</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container press">
        <p className="eyebrow">Featured</p>
        <a href={site.vascan} target="_blank" rel="noreferrer" className="press__item">
          <span>Vascan — Cre8ive of the Week</span>
          <span className="link-line">Read profile</span>
        </a>
        <Link href="/contact" className="press__item">
          <span>Commissions &amp; acquisitions</span>
          <span className="link-line">Get in touch</span>
        </Link>
      </section>
    </>
  );
}
