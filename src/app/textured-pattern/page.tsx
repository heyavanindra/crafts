"use client";

import Link from "next/link";
import GrainTexture from "@/components/GrainTexture";

export default function TexturedPatternPage() {
  return (
    <div className="relative min-h-screen w-full bg-black text-neutral-100 selection:bg-neutral-800 selection:text-white">
      {/* Sitewide Grain Texture Overlay */}
      <GrainTexture />

      {/* Navigation */}
      <header className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 pt-10">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-neutral-200 transition hover:text-white"
        >
          crafts<span className="text-neutral-500">.design</span>
        </Link>

        <nav className="flex items-center gap-6 text-xs text-neutral-400">
          <Link href="#" className="text-white transition">
            Home
          </Link>
          <Link href="#" className="transition hover:text-neutral-200">
            Writing
          </Link>
          <Link href="#" className="transition hover:text-neutral-200">
            Speaking
          </Link>
          <Link href="#" className="transition hover:text-neutral-200">
            Crafts
          </Link>
        </nav>

        <div className="hidden items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-[11px] text-neutral-300 backdrop-blur-md sm:flex">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Available for Q1
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto flex max-w-5xl flex-col items-start px-6 pt-24 pb-20 sm:pt-32">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800/80 bg-neutral-900/40 px-3 py-1 text-xs text-neutral-400 backdrop-blur-sm">
          <span className="font-medium text-neutral-300">01</span>
          <span className="text-neutral-600">/</span>
          <span>Tactile Interfaces</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="mt-8 max-w-3xl text-4xl font-normal tracking-tight text-neutral-100 sm:text-6xl sm:leading-[1.15]">
          Crafting digital spaces with physical, film-like depth.
        </h1>

        {/* Supporting description */}
        <p className="mt-6 max-w-2xl text-base text-neutral-400 leading-relaxed sm:text-lg">
          Brain dumps, interface explorations, and interaction experiments.
          Bridging the tactile presence of editorial print with modern web
          performance.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-neutral-100 px-5 py-2.5 text-xs font-semibold text-neutral-950 transition hover:bg-white active:scale-95"
          >
            Explore recent crafts
            <svg
              className="size-3.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                d="M3.33 8h9.34M8.67 4l4 4-4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/50 px-5 py-2.5 text-xs font-medium text-neutral-300 transition hover:border-neutral-700 hover:text-white active:scale-95"
          >
            Read the essay
          </button>
        </div>

        {/* Featured Showcase Card */}
        <div className="mt-20 w-full overflow-hidden rounded-2xl border border-neutral-800/80 bg-neutral-950/70 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Latest Experiment
              </span>
              <h3 className="mt-1 text-lg font-semibold text-neutral-200">
                Micro-turbulent noise without performance penalty
              </h3>
              <p className="mt-1 text-xs text-neutral-400">
                Procedurally generated 35mm grain using zero image assets.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 py-2 text-center">
                <span className="block text-xs text-neutral-500">
                  Asset Size
                </span>
                <span className="font-mono text-sm font-semibold text-neutral-200">
                  0 KB
                </span>
              </div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 py-2 text-center">
                <span className="block text-xs text-neutral-500">
                  Frame Budget
                </span>
                <span className="font-mono text-sm font-semibold text-emerald-400">
                  60 FPS
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
