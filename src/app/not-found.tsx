import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container page">
      <h1 className="h-display">
        Lost in
        <br />
        <b className="indent">the blue</b>
      </h1>
      <p className="muted" style={{ margin: "30px 0" }}>
        This page doesn&rsquo;t exist — but the works do.
      </p>
      <Link href="/works" className="link-line">
        See works
      </Link>
    </section>
  );
}
