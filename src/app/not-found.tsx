import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-wide max-w-2xl text-center">
        <p className="eyebrow justify-center">404 · Page Not Found</p>
        <h1 className="mt-4">We couldn’t find that page.</h1>
        <p className="lead mt-4">
          The link may have moved as we updated our humanitarian program pages. Explore our active
          initiatives or return home below.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4 text-gold-light" aria-hidden="true" />
            Return Home
          </Link>
          <Link href="/projects" className="btn-secondary">
            View Our 3 Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
