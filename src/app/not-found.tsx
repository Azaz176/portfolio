import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Nav } from "@/components/site-chrome";
import { PageGlow } from "@/components/page-glow";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="relative isolate">
        <PageGlow />
        <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-5 pt-28 text-center">
          <p className="text-gradient text-8xl font-semibold tracking-tighter">404</p>
          <h1 className="text-gradient-soft mt-4 pb-1 text-3xl font-semibold tracking-tight sm:text-4xl">This page doesn&apos;t exist.</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">The link may be mistyped, or the page has moved.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/#projects" className="btn-primary h-12 px-6 text-sm">
              See my projects
            </Link>
            <Link href="/" className="btn-ghost h-12 px-6 text-sm">
              Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
