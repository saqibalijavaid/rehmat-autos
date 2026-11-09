import Link from "next/link";
import { Container } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="relative overflow-hidden bg-navy-700">
      <div className="rule-grid absolute inset-0" aria-hidden="true" />
      <Container className="relative py-24 sm:py-32">
        <p className="eyebrow-light">404</p>
        <h1 className="fluid-h1 mt-4 max-w-xl text-white">
          That page is not here
        </h1>
        <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-navy-200">
          The part you are after may still be in stock — the catalogue on this site is a sample.
          Ask on WhatsApp and we will check.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/parts"
            className="inline-flex min-h-[2.875rem] items-center rounded-xs border border-teal-600 bg-teal-600 px-5 text-[0.9rem] font-semibold text-white hover:bg-teal-700"
          >
            Parts catalogue
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[2.875rem] items-center rounded-xs border border-white/35 px-5 text-[0.9rem] font-semibold text-white hover:border-white/70 hover:bg-white/8"
          >
            Home
          </Link>
        </div>
      </Container>
    </div>
  );
}
