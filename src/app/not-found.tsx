import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Nothing lives at this path.</h1>
        <p className="mt-4 text-muted">The page you followed doesn&apos;t exist, or it moved.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:opacity-85">
          Back home
        </Link>
      </div>
    </main>
  );
}
