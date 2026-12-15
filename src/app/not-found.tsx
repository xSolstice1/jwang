import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow">404 oops</p>
        <h1 className="mt-3 text-5xl font-extrabold tracking-tight">This page wandered off.</h1>
        <p className="mt-4 text-muted">Whatever was here moved, or never existed.</p>
        <Link href="/" className="btn mt-8 bg-sun">
          Take me home
        </Link>
      </div>
    </main>
  );
}
