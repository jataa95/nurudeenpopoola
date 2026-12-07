"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { site, works } from "@/content/site";

const topics = ["Acquire a painting", "Commission a portrait", "Exhibition / collaboration", "Press", "Something else"];

/**
 * There is no form backend: with an email set in site.ts the enquiry opens in the visitor's mail app,
 * otherwise it is copied to the clipboard and Instagram DMs open so it can be pasted in.
 */
export function EnquiryForm() {
  const params = useSearchParams();
  const preset = works.find((w) => w.slug === params.get("work"));
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hello ${site.short},`,
      "",
      String(f.get("message") || ""),
      "",
      `Topic: ${f.get("topic")}`,
      f.get("work") ? `Work: ${f.get("work")}` : "",
      `From: ${f.get("name")}${f.get("contact") ? ` (${f.get("contact")})` : ""}`,
    ].filter((l, i, a) => l !== "" || (i > 0 && a[i - 1] !== ""));
    const text = lines.join("\n");

    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(f.get("topic")))}&body=${encodeURIComponent(text)}`;
    } else {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        /* clipboard unavailable — the visitor can still type their message in Instagram */
      }
      window.open(`https://ig.me/m/${site.instagram.handle.replace("@", "")}`, "_blank", "noopener");
    }
    setSent(true);
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        <span>Your name</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        <span>Email or phone</span>
        <input name="contact" autoComplete="email" />
      </label>
      <label>
        <span>I would like to</span>
        <select name="topic" defaultValue={preset ? (preset.status === "Not available" ? topics[1] : topics[0]) : topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Artwork (optional)</span>
        <select name="work" defaultValue={preset?.title ?? ""}>
          <option value="">—</option>
          {works.map((w) => (
            <option key={w.slug}>{w.title}</option>
          ))}
        </select>
      </label>
      <label className="form__full">
        <span>Message</span>
        <textarea name="message" rows={5} required placeholder="Tell me a little about what you have in mind — size, timeline, the person or memory you'd like painted…" />
      </label>
      <div className="form__full form__foot">
        <button className="btn" type="submit">
          {site.email ? "Send enquiry" : "Send via Instagram"}
        </button>
        <p className="muted" aria-live="polite">
          {sent
            ? site.email
              ? "Your mail app should now be open with the message ready to send."
              : "Your message has been copied — paste it into the Instagram chat that just opened."
            : site.email
              ? "Opens your mail app with the message filled in."
              : "Your message is copied and Instagram opens, ready for you to paste and send."}
        </p>
      </div>
    </form>
  );
}
