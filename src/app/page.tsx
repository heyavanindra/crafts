import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GrainTexture from "@/components/GrainTexture";
import { AnimatedCard } from "@/crafts/AnimatedCard";
import HoverCard from "@/crafts/HoverCard";
import { DesktopSpiral } from "@/crafts/Spiral";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Crafts — A library of interface experiments",
  description:
    "Explore React components and interface experiments in motion, texture, and layout.",
};

const repository = "https://github.com/heyavanindra/crafts";

const catalog = [
  {
    title: "3D Animated Card",
    category: "Motion",
    description: "Looping glass renders in a reusable React card.",
    href: "/animated-card",
    preview: (
      <Image
        src="/animated-card/fibers-poster.webp"
        alt=""
        width={720}
        height={540}
        unoptimized
        className="size-full object-cover"
      />
    ),
  },
  {
    title: "Hover Card",
    category: "Interface",
    description: "A compact panel for performance metrics.",
    href: "/hover-card",
    preview: (
      <div className={styles.metricsPreview}>
        <HoverCard />
      </div>
    ),
  },
  {
    title: "Grain Texture",
    category: "Effects",
    description: "A fine-grain overlay for adding depth to flat surfaces.",
    href: "/textured-pattern",
    preview: (
      <div className={styles.texturePreview}>
        <GrainTexture
          opacity={0.42}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            zIndex: 1,
          }}
        />
        <span className={styles.textureSwatch} />
      </div>
    ),
  },
  {
    title: "Golden Spiral",
    category: "Layout",
    description: "A responsive layout based on the golden ratio.",
    href: "/spiral",
    preview: (
      <div className={styles.spiralPreview}>
        <div className="absolute inset-6">
          <DesktopSpiral />
        </div>
      </div>
    ),
  },
];

export default function Home() {
  return (
    <div className={styles.home}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/" aria-current="page">
            <span className={styles.brandMark} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            Crafts
          </Link>
          <nav className={styles.nav} aria-label="Main">
            <a href="#components">Components</a>
            <a href={repository}>
              GitHub <span aria-hidden="true">↗︎</span>
            </a>
          </nav>
        </div>
      </header>

      <main className={styles.container}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div>
            <div className={styles.eyebrow}>React component library</div>
            <h1 id="home-title" className={styles.title}>
              Interface crafts<span>.</span>
            </h1>
            <p className={styles.intro}>
              A small collection of React components for motion, texture, and
              layout. Try a demo and explore the code.
            </p>
            <div className={styles.actions}>
              <a href="#components" className={styles.primary}>
                Browse components <span aria-hidden="true">↓</span>
              </a>
              <Link
                href="/animated-card#animated-card-usage"
                className={styles.secondary}
              >
                View usage <span aria-hidden="true">↗︎</span>
              </Link>
            </div>
          </div>

          <Link
            href="/animated-card"
            className={styles.feature}
            aria-label="View featured component: 3D Animated Card"
          >
            <div className={styles.stage} aria-hidden="true">
              <div className={styles.stageLabel}>Featured component</div>
              <div className={styles.backCard}>
                <Image
                  src="/animated-card/fibers-poster.webp"
                  alt=""
                  width={720}
                  height={540}
                  unoptimized
                />
              </div>
              <div className={styles.frontCard}>
                <AnimatedCard
                  title="AI Browser Content"
                  description="Summaries and visuals on demand."
                  theme="dark"
                  mediaBackground="#FBE6CF"
                  video={{
                    webm: "/animated-card/coin.webm",
                    mp4: "/animated-card/coin.mp4",
                    poster: "/animated-card/coin-poster.webp",
                  }}
                />
              </div>
            </div>
            <div className={styles.featureCaption}>
              <span>3D Animated Card</span>
              <span className={styles.arrow} aria-hidden="true">
                ↗︎
              </span>
            </div>
          </Link>
        </section>

        <section
          id="components"
          className={styles.library}
          aria-labelledby="components-title"
        >
          <div className={styles.sectionHeader}>
            <h2 id="components-title">Components</h2>
            <span>{catalog.length} in the library</span>
          </div>

          <ul className={styles.catalog}>
            {catalog.map(({ title, category, description, href, preview }) => (
              <li key={href}>
                <Link href={href} className={styles.entry} prefetch={false}>
                  <div className={styles.preview} aria-hidden="true">
                    {preview}
                  </div>
                  <div className={styles.entryBody}>
                    <span className={styles.eyebrow}>{category}</span>
                    <div className={styles.entryTitle}>
                      <h3>{title}</h3>
                      <span className={styles.arrow} aria-hidden="true">
                        ↗︎
                      </span>
                    </div>
                    <p>{description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.headerInner}>
          <span>Crafts</span>
          <a href={repository}>
            Source on GitHub <span aria-hidden="true">↗︎</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
