import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Not found — Abhinav Nagar";
  }, []);
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 pt-28 md:px-8">
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">❯</span> SELECT * FROM pages WHERE path = '{location.pathname}';
      </p>
      <p className="mt-2 font-mono text-sm text-dim">(0 rows)</p>
      <h1 className="display mt-10 text-6xl text-ink">Page not found</h1>
      <Link to="/" className="mt-6 font-medium text-accent">
        <span className="link-u">Return to the homepage</span>
      </Link>
    </section>
  );
}
