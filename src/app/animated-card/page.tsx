import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { AnimatedCard, type AnimatedCardProps } from "@/crafts/AnimatedCard";
import { CopyCode } from "./CopyCode";

export const metadata: Metadata = {
  title: "3D Animated Cards",
  description:
    "Pre-rendered seamless 3D glass loop video cards with zero WebGL runtime overhead, reduced-motion fallback, and offscreen pausing.",
};

const CARDS: AnimatedCardProps[] = [
  {
    title: "AI Browser Content",
    description:
      "AI tools can analyze user behavior, suggest relevant information, generate summaries, and even create articles or visuals directly in the browser.",
    ctaLabel: "Use this card",
    theme: "dark",
    mediaBackground: "#FBE6CF",
    video: {
      webm: "/animated-card/coin.webm",
      mp4: "/animated-card/coin.mp4",
      poster: "/animated-card/coin-poster.webp",
    },
  },
  {
    title: "Optical Fibers",
    description:
      "The initial installation costs of optical fiber networks can be high, they offer long-term financial benefits due to their durability, low maintenance needs, and high data capacity.",
    ctaLabel: "Use this card",
    theme: "light",
    mediaBackground: "#FDE2C8",
    video: {
      webm: "/animated-card/fibers.webm",
      mp4: "/animated-card/fibers.mp4",
      poster: "/animated-card/fibers-poster.webp",
    },
  },
];

const usage = `import { AnimatedCard } from "./crafts/AnimatedCard";

export default function Example() {
  return (
    <AnimatedCard
      title="AI Browser Content"
      description="Generate summaries and create visuals in your browser."
      theme="dark"
      mediaBackground="#FBE6CF"
      video={{
        webm: "/animated-card/coin.webm",
        mp4: "/animated-card/coin.mp4",
        poster: "/animated-card/coin-poster.webp",
      }}
    />
  );
}
`;

export default function AnimatedCardPage() {
  return (
    <main>
      <div className="flex min-h-screen items-center justify-center bg-[#C1C1C1] px-6 py-16">
        <div className="grid w-full max-w-[792px] grid-cols-1 place-items-center gap-10 md:grid-cols-2 md:place-items-stretch md:gap-12">
          {CARDS.map((card) => (
            <AnimatedCard
              key={card.title}
              {...card}
              href="#animated-card-usage"
            />
          ))}
        </div>
      </div>
      <section
        id="animated-card-usage"
        aria-labelledby="usage-title"
        className="bg-white px-6 py-16 text-neutral-950"
      >
        <div className="mx-auto max-w-[792px] space-y-8 text-sm leading-relaxed">
          <div className="space-y-2">
            <h1
              id="usage-title"
              className="text-3xl font-semibold tracking-tight"
            >
              Animated Card
            </h1>
            <p>
              Copy the card into a React project with TypeScript and Tailwind
              CSS.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Copy the components</h2>
            <p>
              Create these files under <code>src/</code>.
            </p>
            {["components/LoopVideo.tsx", "crafts/AnimatedCard.tsx"].map(
              (path) => (
                <details key={path} className="mt-3">
                  <summary className="cursor-pointer font-medium">
                    <code>{path}</code>
                  </summary>
                  <CopyCode
                    name={path}
                    code={readFileSync(
                      join(process.cwd(), "src", path),
                      "utf8",
                    )}
                  />
                </details>
              ),
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold">Download the media</h2>
            <p>
              Save one set to <code>public/animated-card/</code> or use your own
              looping video and poster. WebM is optional.
            </p>
            <ul className="mt-3 space-y-2">
              {CARDS.map(({ title, video }) => (
                <li key={title} className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="font-medium">{title}</span>
                  {video.webm && (
                    <a
                      className="underline"
                      href={video.webm}
                      download
                      aria-label={`Download ${title} WebM`}
                    >
                      WebM
                    </a>
                  )}
                  <a
                    className="underline"
                    href={video.mp4}
                    download
                    aria-label={`Download ${title} MP4`}
                  >
                    MP4
                  </a>
                  <a
                    className="underline"
                    href={video.poster}
                    download
                    aria-label={`Download ${title} poster`}
                  >
                    Poster
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Render the card</h2>
            <p>
              Put this example in <code>src/Example.tsx</code> and render it on
              your page. Pass <code>href</code> and optionally{" "}
              <code>ctaLabel</code> to add a link.
            </p>
            <CopyCode name="Example.tsx" code={usage} />
          </div>
        </div>
      </section>
    </main>
  );
}
