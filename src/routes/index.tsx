import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bot, CalendarDays, Nfc, ShoppingBasket } from "lucide-react";

import { useBrief } from "@/components/brief-dialog";
import { RegionMap } from "@/components/region-map";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROJECTS, SERVICES, getService, type Project } from "@/lib/services";
import { cn } from "@/lib/utils";

const description =
  "ChipSoft Africa is a digital agency in Harare, Zimbabwe, building websites, mobile apps, brands, marketing, NFC products and practical AI.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ChipSoft Africa | Digital agency in Zimbabwe" },
      { name: "description", content: description },
      { property: "og:title", content: "ChipSoft Africa | Digital agency in Zimbabwe" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TINTS: Record<Project["tint"], { panel: string; solid: string }> = {
  mango: { panel: "bg-demo-mango/15", solid: "bg-demo-mango" },
  iris: { panel: "bg-demo-iris/15", solid: "bg-demo-iris" },
  lagoon: { panel: "bg-demo-lagoon/15", solid: "bg-demo-lagoon" },
};

const PROJECT_ICONS = {
  "farmers-market-plus": ShoppingBasket,
  gather: CalendarDays,
  "chip-business-cards": Nfc,
} as const;

function ProjectPreview({ project, large }: { project: Project; large?: boolean }) {
  const tint = TINTS[project.tint];
  const Icon = PROJECT_ICONS[project.id];
  return (
    <div
      aria-hidden
      className={cn("relative overflow-hidden rounded-2xl", tint.panel, large ? "h-52" : "h-56")}
    >
      <div className="absolute inset-x-8 top-8 bottom-0 rounded-t-xl bg-background p-4 shadow-(--shadow-soft) transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex items-center gap-2">
          <span
            className={cn("grid size-8 place-items-center rounded-lg text-background", tint.solid)}
          >
            <Icon className="size-4" />
          </span>
          <span className="h-2.5 w-24 rounded-full bg-foreground/80" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-lg border p-2">
              <div className={cn("h-10 rounded-md", tint.panel)} />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-border" />
              <div className="mt-1 h-1.5 w-1/2 rounded-full bg-border" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Index() {
  const { openBrief } = useBrief();
  const [projectId, setProjectId] = useState<Project["id"] | null>(null);
  const project = PROJECTS.find((item) => item.id === projectId);
  const projectService = project ? getService(project.service) : undefined;

  return (
    <>
      <div className="dark bg-background bg-hero text-foreground">
        <section>
          <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
            <div className="animate-rise">
              <p className="eyebrow">Digital agency in Zimbabwe</p>
              <h1 className="mt-5 text-[clamp(2.9rem,7.2vw,6.15rem)] font-extrabold leading-[0.95] tracking-tight">
                Building Africa's <span className="text-primary">digital future.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
                We design and build websites, apps, brands and practical AI for organisations that
                want to work smarter and reach more people.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button variant="glow" size="pill" onClick={() => openBrief()}>
                  Start a Project <ArrowRight />
                </Button>
                <Button asChild variant="quiet" size="pill">
                  <a href="#work">Explore Our Work</a>
                </Button>
              </div>
            </div>
            <RegionMap />
          </div>
        </section>

        <section aria-labelledby="services-heading" className="pb-16 lg:pb-24">
          <div className="wrap">
            <h2 id="services-heading" className="eyebrow">
              What we do
            </h2>
            <div className="mt-5 grid grid-cols-3 gap-3 lg:grid-cols-6">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  aria-label={service.name}
                  className="group flex flex-col gap-4 rounded-3xl border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary md:p-6"
                >
                  <service.icon className="size-7 text-primary" strokeWidth={1.5} />
                  <span className="flex items-center justify-between gap-2 font-semibold">
                    {service.short}
                    <ArrowUpRight className="hidden size-4 text-muted-foreground transition-colors group-hover:text-primary sm:block" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section id="work" aria-labelledby="work-heading" className="py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow">Selected projects</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 id="work-heading" className="text-4xl font-bold tracking-tight md:text-5xl">
              Our work
            </h2>
            <p className="max-w-md text-muted-foreground">
              Three projects we are proud of. Previews are illustrative; open one to read more.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setProjectId(item.id)}
                className="group cursor-pointer rounded-3xl border bg-card p-3 text-left transition-shadow hover:shadow-(--shadow-soft)"
              >
                <ProjectPreview project={item} />
                <span className="block p-4">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-primary">
                    {item.category}
                  </span>
                  <span className="mt-1 block text-2xl font-bold">{item.name}</span>
                  <span className="mt-1 block text-muted-foreground">{item.summary}</span>
                  <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                    Open project detail <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-20">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
          <span className="grid size-16 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Bot className="size-8" strokeWidth={1.5} />
          </span>
          <div>
            <p className="eyebrow">ChipSoft AI</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              More time for customers. Less time on admin.
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Try eight sample conversations, estimate your enquiry workload and request a free
              assessment.
            </p>
          </div>
          <Button asChild size="xl">
            <Link to="/ai">
              Explore ChipSoft AI <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">About us</p>
            <h2 id="about-heading" className="mt-3 font-serif text-5xl leading-[1.05] md:text-6xl">
              Made in Harare. Built for Africa.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              ChipSoft Africa is a digital agency based in Zimbabwe. We combine design, software and
              AI under one roof, so the people who plan your project are the people who build it.
            </p>
            <Button className="mt-8" variant="glow" size="pill" onClick={() => openBrief()}>
              Start a Project <ArrowRight />
            </Button>
          </div>
          <ul className="grid content-start gap-4">
            {[
              {
                title: "Plain language",
                text: "We explain options, costs and trade-offs in words you can take to your team.",
              },
              {
                title: "Built for local conditions",
                text: "Fast on mobile data, usable on everyday phones and ready for WhatsApp-first customers.",
              },
              {
                title: "Honest about results",
                text: "We show real work and real numbers, and say clearly when something is an example.",
              },
            ].map((item, index) => (
              <li key={item.title} className="flex gap-5 rounded-2xl border p-6">
                <span className="font-serif text-3xl text-primary">0{index + 1}</span>
                <div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Dialog open={project !== undefined} onOpenChange={(open) => !open && setProjectId(null)}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-xl">
          {project ? (
            <>
              <ProjectPreview project={project} large />
              <DialogHeader>
                <p className="eyebrow text-left">{project.category} · Illustrative preview</p>
                <DialogTitle className="text-3xl">{project.name}</DialogTitle>
                <DialogDescription className="text-base">{project.detail}</DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="xl"
                  onClick={() => {
                    setProjectId(null);
                    openBrief(projectService ? { interest: projectService.name } : {});
                  }}
                >
                  Discuss a similar project <ArrowRight />
                </Button>
                {projectService ? (
                  <Button asChild variant="quiet" size="xl">
                    <Link to="/services/$slug" params={{ slug: projectService.slug }}>
                      About {projectService.name}
                    </Link>
                  </Button>
                ) : null}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
