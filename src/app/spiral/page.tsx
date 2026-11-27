import type { Metadata } from "next";
import Link from "next/link";
import { DesktopSpiral, MobileSpiral } from "@/crafts/Spiral";

export const metadata: Metadata = {
  title: "Quaric — Design in Golden Proportion",
  description:
    "Interfaces crafted through mathematical harmony and the Golden Ratio.",
};

export default function SpiralPage() {
  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-white">
      {/* 1. Minimal Header */}
      <header className="sticky top-0 z-50 flex h-16 w-full items-center border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-white transition hover:opacity-80"
          >
            <svg
              viewBox="0 0 54 48"
              fill="currentColor"
              className="h-4 w-auto text-zinc-300"
              aria-hidden="true"
            >
              <path d="M54 0L87.2349 11.837C98.9217 15.716 98.9217 32.2842 87.2349 36.1631L54 48V40.0032L84.8708 29.0084C89.683 27.4112 89.683 20.589 84.8708 18.9918L58.8883 9.56191L42 48L8.76505 36.1631C-2.92169 32.2842 -2.92167 15.716 8.76505 11.837L42 0V7.99676L11.1292 18.9918C6.317 20.589 6.317 27.4112 11.1292 29.0084L37.1117 38.4381L54 0Z" />
            </svg>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              Quaric
            </span>
            <span className="font-mono text-[11px] text-zinc-600">/ 1.618</span>
          </Link>

          <nav className="flex items-center gap-8 text-xs text-zinc-400">
            <a href="#principles" className="transition hover:text-zinc-100">
              Principles
            </a>
            <a href="#geometry" className="transition hover:text-zinc-100">
              Geometry
            </a>
            <a href="#crafts" className="transition hover:text-zinc-100">
              Crafts
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3.5 py-1.5 text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      {/* 2. Hero Section Aligned with the Spiral Geometry */}
      <section className="relative w-full overflow-hidden pb-16 pt-8">
        {/* Subtle grid pattern background */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-8 top-2 -z-10 bg-[url('data:image/svg+xml,%3csvg width=%27256%27 height=%27128%27 viewBox=%270 0 256 128%27 fill=%27none%27 xmlns=%27http://www.w3.org/2000/svg%27%3e %3cpath d=%27M0 5.65293V6.89594L3.02983 0H2.4837L0 5.65293Z%27 fill=%27%23ffffff10%27/%3e %3cpath d=%27M27.4866 0H26.9866C26.9867 1.40326 26.1846 2.80652 24.5805 3.33894L4 10.6688V16L26.1566 8.10876C30.0522 6.81578 32 3.40788 32 0H31.5C31.5 3.2085 29.6664 6.41702 25.9991 7.63422L25.994 7.63593L4.5 15.2912V11.0215L24.7433 3.81173C26.5722 3.20222 27.4867 1.6011 27.4866 0Z%27 fill=%27%23ffffff10%27/%3e %3c/svg%3e')] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent)] opacity-15"
          aria-hidden="true"
        />

        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          {/* Top border connector */}
          <div className="h-2 w-full border-x border-zinc-800/80" />

          {/* DESKTOP HERO (matches 1.618:1 aspect ratio) */}
          <div className="relative hidden border-x border-zinc-800/80 md:block before:absolute before:-left-[100vw] before:top-0 before:-z-10 before:h-px before:w-[200vw] before:bg-zinc-800/80 after:absolute after:-left-[100vw] after:bottom-0 after:-z-10 after:h-px after:w-[200vw] after:bg-zinc-800/80">
            {/* The Golden Ratio Spiral Vector */}
            <DesktopSpiral />

            {/* Content grid aligned to golden ratio cells */}
            <div className="relative grid aspect-[1.618/1] grid-cols-[1.618fr_minmax(0,1fr)] grid-rows-[1fr_1.618fr]">
              {/* Primary Content (Left Major Golden Rectangle) */}
              <div className="col-[1] row-[1/span_2] flex flex-col justify-center overflow-hidden p-8 lg:p-14">
                {/* Mathematical tag */}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-zinc-500">
                    Φ = 1.6180339887
                  </span>
                  <span className="size-1 rounded-full bg-zinc-700" />
                  <span className="text-xs uppercase tracking-wider text-zinc-400">
                    Sacred Geometry
                  </span>
                </div>

                <h1 className="mt-6 max-w-lg text-4xl font-normal tracking-tight text-white sm:text-6xl lg:text-7xl">
                  Form shaped by proportion.
                </h1>

                <p className="mt-6 max-w-md text-sm text-zinc-400 leading-relaxed sm:text-base">
                  Interfaces engineered on logarithmic curves and Fibonacci
                  subdivisions. When spatial harmony matches nature, clarity
                  feels effortless.
                </p>

                {/* Refined CTAs */}
                <div className="mt-10 flex items-center gap-4">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-white active:scale-95"
                  >
                    Explore Framework
                    <span className="font-mono text-zinc-500">→</span>
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white active:scale-95"
                  >
                    Read Manifesto
                  </button>
                </div>

                {/* Subdued Fibonacci sequence indicator */}
                <div className="mt-12 flex items-center gap-4 font-mono text-[11px] text-zinc-600">
                  <span>01</span>
                  <span>·</span>
                  <span>01</span>
                  <span>·</span>
                  <span>02</span>
                  <span>·</span>
                  <span>03</span>
                  <span>·</span>
                  <span>05</span>
                  <span>·</span>
                  <span>08</span>
                  <span>·</span>
                  <span>13</span>
                  <span>·</span>
                  <span>21</span>
                  <span>·</span>
                  <span className="text-zinc-400">34</span>
                </div>
              </div>

              {/* Right column top cell: empty spacer matching the golden rectangle */}
              <div className="col-[2] row-[1]" />

              {/* Focal Square: Clean focal card sitting in the eye of the spiral */}
              <div className="col-[2] row-[2] flex items-center justify-center p-6">
                <div className="flex w-full max-w-[260px] flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5 shadow-2xl backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                      Focal Coordinate
                    </span>
                    <span className="size-2 rounded-full bg-emerald-500/80" />
                  </div>

                  <div className="mt-4 font-mono text-2xl font-light text-white">
                    239.89, 60.35
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    Asymptotic center of the logarithmic spiral curve.
                  </p>

                  <div className="mt-5 border-t border-zinc-800/80 pt-3">
                    <div className="flex justify-between font-mono text-[11px] text-zinc-400">
                      <span>Aspect Ratio</span>
                      <span className="text-zinc-200">1.618 : 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE HERO (Vertical orientation) */}
          <div className="relative border-x border-zinc-800/80 md:hidden before:absolute before:-left-[100vw] before:top-0 before:-z-10 before:h-px before:w-[200vw] before:bg-zinc-800/80 after:absolute after:-left-[100vw] after:bottom-0 after:-z-10 after:h-px after:w-[200vw] after:bg-zinc-800/80">
            <MobileSpiral />

            <div className="relative flex flex-col p-6 sm:p-8">
              <span className="font-mono text-xs text-zinc-500">
                Φ = 1.6180339887
              </span>

              <h1 className="mt-4 text-3xl font-normal tracking-tight text-white">
                Form shaped by proportion.
              </h1>

              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Interfaces engineered on logarithmic curves and Fibonacci
                subdivisions.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  className="rounded-lg bg-zinc-100 px-5 py-3 text-xs font-semibold text-zinc-950"
                >
                  Explore Framework
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-zinc-800 px-5 py-3 text-xs font-medium text-zinc-300"
                >
                  Read Manifesto
                </button>
              </div>

              {/* Mobile focal stats */}
              <div className="mt-10 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4">
                <div className="flex justify-between font-mono text-xs text-zinc-400">
                  <span>Golden Ratio</span>
                  <span className="text-zinc-200">1.618 : 1</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom border connector */}
          <div className="h-2 w-full border-x border-zinc-800/80" />
        </div>
      </section>

      {/* 3. Subtle Principles Section */}
      <section
        id="principles"
        className="container mx-auto max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="border-t border-zinc-900 pt-12">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                System Principles
              </span>
              <h2 className="mt-2 text-2xl font-normal tracking-tight text-white sm:text-3xl">
                Geometry without distraction.
              </h2>
            </div>
            <p className="max-w-md text-xs text-zinc-400 leading-relaxed">
              Every element on this canvas is anchored to proportional scales,
              giving layouts natural equilibrium.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Principle 1 */}
            <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-6 transition hover:border-zinc-800">
              <span className="font-mono text-xs text-zinc-500">01</span>
              <h3 className="mt-3 text-sm font-medium text-zinc-200">
                Logarithmic Growth
              </h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Curves that expand by a constant factor every quarter turn,
                mirroring natural biological growth patterns.
              </p>
            </div>

            {/* Principle 2 */}
            <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-6 transition hover:border-zinc-800">
              <span className="font-mono text-xs text-zinc-500">02</span>
              <h3 className="mt-3 text-sm font-medium text-zinc-200">
                Subdivided Balance
              </h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Recursive golden rectangles distribute negative space and visual
                weight with natural optical tension.
              </p>
            </div>

            {/* Principle 3 */}
            <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-6 transition hover:border-zinc-800">
              <span className="font-mono text-xs text-zinc-500">03</span>
              <h3 className="mt-3 text-sm font-medium text-zinc-200">
                Focal Alignment
              </h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Key CTAs and focal objects sit precisely at the spiral’s
                asymptotic center, guiding the user’s gaze intuitively.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
