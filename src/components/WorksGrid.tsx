"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { Work } from "@/content/site";

const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "painting", label: "Paintings", test: (w: Work) => w.category === "Painting" },
  { id: "iwa", label: "Iwa series", test: (w: Work) => w.series === "Iwa series" },
  { id: "charcoal", label: "Charcoal", test: (w: Work) => w.category === "Charcoal" },
];

export function WorksGrid({ works }: { works: Work[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const active = filters.find((f) => f.id === params.get("filter")) ?? filters[0];
  const list = works.filter(active.test);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter works">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={f.id === active.id}
            className={f.id === active.id ? "is-active" : ""}
            onClick={() => router.replace(f.id === "all" ? "/works" : `/works?filter=${f.id}`, { scroll: false })}
          >
            {f.label}
            <sup>{works.filter(f.test).length}</sup>
          </button>
        ))}
      </div>
      <div className="grid">
        {list.map((w, i) => (
          <Link key={w.slug} href={`/works/${w.slug}`} className="card" style={{ animationDelay: `${i * 60}ms` }}>
            <span className="card__top">
              <b>{w.title}</b>
              <span>{w.year}</span>
            </span>
            <span className="card__img">
              <Image src={w.image.src} alt={w.image.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" style={{ objectFit: "cover" }} />
            </span>
            <span className="card__meta">
              <span>{w.medium}</span>
              <span>{w.size}</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
