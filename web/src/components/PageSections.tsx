import React from "react";
import type { FeatureSection, PageShot, WorkProject } from "@content/productPages";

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

/** Client projects: a 16:9 picture, who it is for, and what it does. */
export function ProjectSection({
  heading,
  intro,
  items,
  className = "mt-16",
}: {
  heading: string;
  intro: string;
  items: WorkProject[];
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="font-display text-title font-semibold text-primary">{heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.name} className="surface-card relative overflow-hidden rounded-2xl">
            {/* Static export ships images unoptimized; next/image is not used on this site. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              width={1200}
              height={675}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] h-auto w-full border-b border-hairline object-cover object-top"
            />
            <div className="p-5">
              <h3 className="font-display font-semibold text-primary">
                {item.url ? (
                  // The ::after layer stretches this one link over the whole card.
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    className="underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
                  >
                    {item.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  item.name
                )}
              </h3>
              <p className="mt-1 text-xs text-muted">{item.meta}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              {item.points ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              {item.url ? (
                <p className="mt-3 text-sm font-semibold text-accent" aria-hidden="true">
                  {new URL(item.url).hostname} ↗
                </p>
              ) : null}
              {item.note ? <p className="mt-3 text-xs text-muted">{item.note}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
