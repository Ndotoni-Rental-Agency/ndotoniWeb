import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
      <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
        Page not found
      </h1>
      <p className="mt-3 text-base text-ink-700 dark:text-gray-300">
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/search"
          className="inline-flex min-h-12 items-center rounded-xl bg-brand-700 px-6 text-base font-semibold text-white transition-colors hover:bg-brand-800"
        >
          Find a home
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-xl border border-gray-300 px-6 text-base font-semibold text-ink-900 transition-colors hover:border-brand-700 dark:text-white"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
