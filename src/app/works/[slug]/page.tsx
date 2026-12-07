import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork, works, site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { LoopVideo } from "@/components/Media";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) return {};
  return {
    title: w.title,
    description: `${w.title} (${w.year}) — ${w.medium}, ${w.size}. ${w.excerpt}`,
    alternates: { canonical: `/works/${w.slug}` },
    openGraph: { images: [{ url: w.image.src, width: w.image.w, height: w.image.h, alt: w.image.alt }] },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();

  const i = works.findIndex((x) => x.slug === w.slug);
  const next = works[(i + 1) % works.length];
  const words = w.title.split(" ");
  const last = words.pop();

  return (
    <article className="work">
      <header className="container work__head">
        <Link href="/works" className="back">
          ← All works
        </Link>
        <Reveal as="h1" className="h-display work__title">
          {words.join(" ")} <b>{last}</b>
        </Reveal>
        <Reveal as="p" className="work__excerpt" delay={120}>
          {w.excerpt}
        </Reveal>
      </header>

      <div className="container work__main">
        <Reveal className="work__img">
          <Image src={w.image.src} alt={w.image.alt} width={w.image.w} height={w.image.h} priority quality={85} sizes="(max-width: 900px) 100vw, 58vw" />
        </Reveal>
        <aside className="work__side">
          <dl className="specs">
            <div>
              <dt>Year</dt>
              <dd>{w.year}</dd>
            </div>
            <div>
              <dt>Medium</dt>
              <dd>{w.medium}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>{w.size}</dd>
            </div>
            {w.series && (
              <div>
                <dt>Series</dt>
                <dd>{w.series}</dd>
              </div>
            )}
            <div>
              <dt>Availability</dt>
              <dd>{w.status === "Not available" ? "Collected / not available" : "Enquire"}</dd>
            </div>
          </dl>
          <div className="story">
            {w.story.map((p, k) => (
              <p key={k}>{p}</p>
            ))}
          </div>
          <Link href={`/contact?work=${w.slug}`} className="btn">
            {w.status === "Not available" ? "Commission a similar work" : "Enquire about this work"}
          </Link>
        </aside>
      </div>

      {(w.gallery.length > 0 || w.video) && (
        <section className="container work__gallery">
          <p className="eyebrow">Details &amp; studio</p>
          <div className="masonry">
            {w.video && (
              <figure className="masonry__item">
                <LoopVideo src={w.video.src} poster={w.video.poster} label={`${w.title} — studio video`} />
              </figure>
            )}
            {w.gallery.map((g) => (
              <Reveal as="figure" className="masonry__item" key={g.src}>
                <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 700px) 100vw, 33vw" />
                <figcaption>{g.alt}</figcaption>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <Link href={`/works/${next.slug}`} className="next dark">
        <span className="container next__inner">
          <span className="eyebrow">Next work</span>
          <span className="next__title">{next.title}</span>
          <span className="next__img">
            <Image src={next.image.src} alt="" fill sizes="240px" style={{ objectFit: "cover" }} />
          </span>
        </span>
      </Link>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VisualArtwork",
            name: w.title,
            image: `${site.url}${w.image.src}`,
            dateCreated: w.year,
            artMedium: w.medium,
            creator: { "@type": "Person", name: site.name },
            description: w.story[0],
          }),
        }}
      />
    </article>
  );
}
