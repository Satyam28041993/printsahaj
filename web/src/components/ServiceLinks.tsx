import React from "react";
import Link from "next/link";
import { servicePath, services, servicesSection } from "@content/services";

/** Cards linking to each service page. Used on /solutions and between the service pages. */
export default function ServiceLinks({
  heading = servicesSection.heading,
  intro,
  exclude,
  className = "",
}: {
  heading?: string;
  intro?: string;
  exclude?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="font-display text-title font-semibold text-primary">{heading}</h2>
      {intro ? <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p> : null}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {services
          .filter((service) => service.slug !== exclude)
          .map((service) => (
            <li key={service.slug}>
              <Link href={servicePath(service.slug)} className="surface-card block h-full rounded-2xl p-5">
                <h3 className="font-display font-semibold text-primary">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.summary}</p>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
