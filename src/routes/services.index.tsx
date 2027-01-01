import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useBrief } from "@/components/brief-dialog";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services";

const description =
  "Six services from ChipSoft Africa: web and software, mobile apps, AI and automation, design and branding, digital marketing and NFC solutions.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | ChipSoft Africa" },
      { name: "description", content: description },
      { property: "og:title", content: "Services | ChipSoft Africa" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { openBrief } = useBrief();
  return (
    <>
      <section className="editorial-surface border-b bg-background bg-hero text-foreground">
        <div className="wrap py-16 md:py-24">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-none tracking-tight md:text-7xl">
            Six ways we can <span className="text-primary">help you grow.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Each service page has a small demo you can try. Not sure where to start? Tell us the
            problem and we will suggest a route.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.slug} className="flex flex-col rounded-lg border bg-card p-7">
              <service.icon className="size-9 text-primary" strokeWidth={1.5} />
              <h2 className="mt-5 text-2xl font-bold">{service.name}</h2>
              <p className="mt-2 text-muted-foreground">{service.outcome}</p>
              <ul className="mt-5 grid gap-1.5 text-sm">
                {service.offerings.map((offering) => (
                  <li key={offering.title} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-primary" /> {offering.title}
                  </li>
                ))}
              </ul>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="mt-auto flex items-center gap-1.5 pt-7 font-semibold text-primary hover:underline"
              >
                Explore {service.name} <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-surface border-y bg-secondary text-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-14">
          <div>
            <h2 className="text-3xl font-bold">Not sure which service fits?</h2>
            <p className="mt-2 text-muted-foreground">
              Send a short brief and we will help you choose.
            </p>
          </div>
          <Button variant="glow" size="pill" onClick={() => openBrief()}>
            Start a Project <ArrowRight />
          </Button>
        </div>
      </section>
    </>
  );
}
