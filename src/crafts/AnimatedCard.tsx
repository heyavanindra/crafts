import { LoopVideo, type LoopVideoSources } from "../components/LoopVideo";

export type AnimatedCardTheme = "dark" | "light";

export type AnimatedCardProps = {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  theme: AnimatedCardTheme;
  mediaBackground: string;
  video: LoopVideoSources;
};

export function AnimatedCard({
  title,
  description,
  href,
  ctaLabel = "Learn more",
  theme,
  mediaBackground,
  video,
}: AnimatedCardProps) {
  const isDark = theme === "dark";

  return (
    <article
      className={[
        "group flex w-full max-w-[360px] flex-col overflow-hidden rounded-[22px] p-2 transition-shadow duration-300",
        isDark
          ? "bg-black text-white ring-1 ring-white/[0.06] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.42)]"
          : "bg-white text-neutral-950 ring-1 ring-black/[0.05] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.18)]",
      ].join(" ")}
    >
      {/* Fixed 4:3 container prevents CLS while poster & video stream in */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[15px]"
        style={{ backgroundColor: mediaBackground }}
      >
        <LoopVideo
          {...video}
          className="block h-full w-full object-cover select-none"
        />
      </div>

      {/* Card copy & action */}
      <div className="flex flex-1 flex-col justify-between px-4 pt-6 pb-5">
        <div>
          <h2
            className={[
              "text-[22px] font-medium leading-tight tracking-[-0.025em]",
              isDark ? "text-white" : "text-[#141414]",
            ].join(" ")}
          >
            {title}
          </h2>
          <p
            className={[
              "mt-3.5 font-mono text-[11.5px] leading-[1.65] tracking-[-0.01em]",
              isDark ? "text-neutral-400" : "text-neutral-500",
            ].join(" ")}
          >
            {description}
          </p>
        </div>

        {href && (
          <a
            href={href}
            className={[
              "mt-8 inline-flex self-start items-center justify-center rounded-[9px] px-4 py-2 text-[12px] font-medium tracking-[-0.01em] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]",
              isDark
                ? "border border-white/[0.08] bg-[#262626] text-neutral-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-[#323232] hover:text-white"
                : "border border-black/10 bg-[#2e2e2e] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.12)] hover:bg-[#1c1c1c]",
            ].join(" ")}
          >
            {ctaLabel}
          </a>
        )}
      </div>
    </article>
  );
}
