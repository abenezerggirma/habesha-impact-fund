import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-wide max-w-2xl text-center">
        <h1>We couldn’t find that page.</h1>
        <p className="lead mt-4">The link may be old or mistyped.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4 text-gold-light" aria-hidden="true" />
            Go to the homepage
          </Link>
          <Link href="/projects" className="btn-secondary">
            See our projects
          </Link>
        </div>
      </div>
    </section>
  );
}
