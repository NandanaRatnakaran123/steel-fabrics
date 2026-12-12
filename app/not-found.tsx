import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Page not found</h1>
        <Link className="btn" href="/">Back to home</Link>
      </div>
    </section>
  );
}
