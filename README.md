This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Animated Card

Open [`/animated-card`](http://localhost:3000/animated-card) after starting the dev server to preview both loops, copy the component code, and download the starter media.

1. In a React project with TypeScript and Tailwind CSS, copy [`LoopVideo.tsx`](src/components/LoopVideo.tsx) and [`AnimatedCard.tsx`](src/crafts/AnimatedCard.tsx) into `src/components/` and `src/crafts/` respectively. Make sure Tailwind scans both files.
2. Copy the [starter media](public/animated-card/) into `public/animated-card/`, or provide your own video and poster URLs. Each card needs an MP4 and a poster. A WebM is optional and takes priority when supported.
3. Add this example as `src/Example.tsx` and render `<Example />` on your page.

```tsx
import { AnimatedCard } from "./crafts/AnimatedCard";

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
```

Set `theme` to `"light"` or `"dark"`. Set `mediaBackground` to a CSS color that matches the poster. To show a link, pass `href` and optionally `ctaLabel`, which defaults to “Learn more.”

The video plays muted when visible and pauses offscreen. Visitors who prefer reduced motion see the poster.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
