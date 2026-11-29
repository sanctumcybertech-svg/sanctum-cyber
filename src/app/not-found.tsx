import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex min-h-[70vh] items-center justify-center px-4 pt-24">
        <div className="text-center">
          <p className="font-mono text-sm tracking-[0.3em] text-cyan">ERROR 404</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">Page not found</h1>
          <p className="mt-4 text-silver/75">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
          <Link href="/" className="mt-8 inline-flex rounded-lg bg-gradient-to-r from-electric to-cyan px-5 py-2.5 text-sm font-semibold text-white">
            Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
