import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { site, socials, studio } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Enquire about available paintings or commission a portrait from ${site.name}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="container page">
      <div className="page__head">
        <Reveal as="h1" className="h-display">
          Let&rsquo;s
          <br />
          <b className="indent">talk art</b>
        </Reveal>
        <Reveal as="p" className="muted page__intro" delay={120}>
          For acquisitions, portrait commissions, exhibitions and press. Commissioned portraits are painted in acrylic from your chosen photograph — a way to keep
          the presence of a loved one close.
        </Reveal>
      </div>

      <div className="contact">
        <div className="contact__img">
          <Image src={studio.c.src} alt={studio.c.alt} width={studio.c.w} height={studio.c.h} sizes="(max-width: 900px) 100vw, 36vw" />
        </div>
        <div>
          <Suspense>
            <EnquiryForm />
          </Suspense>
          <dl className="specs contact__specs">
            <div>
              <dt>Studio</dt>
              <dd>{site.city}</dd>
            </div>
            {site.email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
            )}
            {socials.map((s) => (
              <div key={s.href}>
                <dt>{s.label}</dt>
                <dd>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label === "Instagram" ? site.instagram.handle : "View profile"}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
