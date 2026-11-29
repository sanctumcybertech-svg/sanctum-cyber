"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-cyan">SOMETHING WENT WRONG</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">We hit an unexpected error</h1>
        <p className="mt-3 text-silver/75">Please try again. If the problem continues, contact us.</p>
        <button onClick={reset} className="mt-8 rounded-lg bg-gradient-to-r from-electric to-cyan px-5 py-2.5 text-sm font-semibold text-white">
          Try again
        </button>
      </div>
    </main>
  );
}
