import type { Metadata } from "next";
import Link from "next/link";
import HoverCard from "@/crafts/HoverCard";

export const metadata: Metadata = {
  title: "Hover Card — Crafts",
  description: "A compact performance metrics panel.",
};

export default function HoverCardPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-10 sm:px-8">
      <Link
        href="/#components"
        className="self-start text-sm underline underline-offset-4"
      >
        ← Components
      </Link>
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Hover Card</h1>
        <p className="mt-2 text-sm text-neutral-600">
          A compact panel for performance metrics.
        </p>
      </div>
      <div className="flex justify-center rounded-xl border border-neutral-200 bg-neutral-50 px-2 py-8 sm:p-10">
        <div className="w-full max-w-sm rounded-2xl bg-white">
          <HoverCard />
        </div>
      </div>
      <a
        href="https://github.com/heyavanindra/crafts/blob/main/src/crafts/HoverCard.tsx"
        className="self-start text-sm underline underline-offset-4"
      >
        View source on GitHub
      </a>
    </main>
  );
}
