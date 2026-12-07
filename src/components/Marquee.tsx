import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/site";

/** Endless strip of works; captions alternate above and below like gallery wall labels. */
export function Marquee({ items }: { items: Work[] }) {
  const row = (hidden: boolean) =>
    items.map((w, i) => (
      <Link key={`${w.slug}-${hidden}`} href={`/works/${w.slug}`} className={`mq__item ${i % 2 ? "is-low" : ""}`} tabIndex={hidden ? -1 : 0} aria-hidden={hidden || undefined}>
        <span className="mq__cap">
          <b>{w.title}</b>
          <span>{w.medium}</span>
        </span>
        <span className="mq__img">
          <Image src={w.image.src} alt={hidden ? "" : w.image.alt} fill sizes="(max-width: 700px) 60vw, 24vw" style={{ objectFit: "cover" }} />
        </span>
      </Link>
    ));
  return (
    <div className="mq" role="region" aria-label="Selected works">
      <div className="mq__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
