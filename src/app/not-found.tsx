import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-forest-deep text-ivory flex items-center justify-center px-5 py-20">
      <div className="max-w-md text-center space-y-5">
        <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold-champagne">
          Kedarnath HS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ivory">
          Page Not Found
        </h1>
        <p className="text-sm leading-relaxed text-ivory/75">
          The page you are looking for is unavailable. Return to the homepage to
          explore our cold-pressed oils, dry fruits, and traditional pantry
          collection.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center border border-gold-champagne/60 px-7 py-3 text-xs font-medium tracking-[0.16em] uppercase text-gold-champagne hover:bg-gold-champagne hover:text-forest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
