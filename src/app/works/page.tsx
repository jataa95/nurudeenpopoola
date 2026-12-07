import type { Metadata } from "next";
import { Suspense } from "react";
import { works } from "@/content/site";
import { WorksGrid } from "@/components/WorksGrid";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Works",
  description: "Paintings and charcoal studies by Popoola Nurudeen — including the Iwa series, An Ode to Forever and The Blue of Yesterday.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <section className="container page">
      <div className="page__head">
        <Reveal as="h1" className="h-display">
          All
          <br />
          <b className="indent">works</b>
        </Reveal>
        <Reveal as="p" className="muted page__intro" delay={120}>
          Acrylic and mixed-media paintings alongside charcoal studies from the studio in Lagos. Select a work for its full story, details and availability.
        </Reveal>
      </div>
      <Suspense fallback={<div className="grid" />}>
        <WorksGrid works={works} />
      </Suspense>
    </section>
  );
}
