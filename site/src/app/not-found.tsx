import Link from "next/link";

export default function NotFound() {
  return (
    <main className="on-dark flex min-h-[100dvh] flex-col items-center justify-center bg-night px-6 text-center">
      <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-bone">
        This page drifted off.
      </h1>
      <Link
        href="/"
        className="link-tide mt-10 text-[0.8125rem] uppercase tracking-[0.14em] text-amber"
      >
        Back to the shore
      </Link>
    </main>
  );
}
