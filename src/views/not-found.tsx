import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-foreground">Page not found</h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        This page is not available. Return to the Casper home page or browse facial tissue,
        kitchen rolls, and other products delivered across Pakistan.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground transition-transform duration-200 hover:-translate-y-0.5"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
