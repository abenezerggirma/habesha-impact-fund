import Link from "next/link";

export default function NotFound() {
  return (
    <div className="v2-shell-narrow flex flex-1 flex-col items-center justify-center text-center">
      <span className="hv-eyebrow">404 · Page not found</span>
      <h1 className="hv-display mt-3 text-4xl sm:text-5xl">
        Let&rsquo;s bring you <em>back home.</em>
      </h1>
      <p className="mt-4 max-w-md text-[15.5px] text-[#6b736e]">
        The page you requested doesn&rsquo;t exist or has been simplified.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="hv-btn-primary">
          <span>Return Home</span>
          <span aria-hidden="true" className="hv-arrow">
            →
          </span>
        </Link>
        <Link href="/donate" className="hv-btn-ghost">
          <span>Donate</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
