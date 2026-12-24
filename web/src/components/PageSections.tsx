import React from "react";
import type { FeatureSection, PageShot } from "@content/productPages";

/** Heading, one line, and a grid of short cards. */
export function FeatureGrid({ content, className = "mt-16" }: { content: FeatureSection; className?: string }) {
  return (
    <section className={className}>
      <h2 className="font-display text-title font-semibold text-primary">{content.heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{content.intro}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {content.items.map((item) => (
          <li key={item.title} className="surface-card rounded-2xl p-5">
            <h3 className="font-display font-semibold text-primary">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A product screen with its caption. Always says when the data is a sample. */
export function Shot({ shot, className = "mt-10" }: { shot: PageShot; className?: string }) {
  return (
    <figure className={className}>
      {/* Static export ships images unoptimized; next/image is not used on this site. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-2xl border border-hairline"
      />
      <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>
    </figure>
  );
}
