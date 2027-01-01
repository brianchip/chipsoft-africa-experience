import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useBrief } from "@/components/brief-dialog";
import { ServiceDemo } from "@/components/service-demos";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getService } from "@/lib/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { name: service.name, description: service.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Service not found | ChipSoft Africa" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.name} | ChipSoft Africa`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

function ServiceNotFound() {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-4xl font-bold">We couldn't find that service</h1>
      <p className="mt-3 text-muted-foreground">
        It may have moved. All six services are listed here.
      </p>
      <Button asChild className="mt-6" size="xl">
        <Link to="/services">See all services</Link>
      </Button>
    </div>
  );
}

function ServiceError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-4xl font-bold">This page didn't load</h1>
      <Button asChild className="mt-6" size="xl">
        <Link to="/services">See all services</Link>
      </Button>
    </div>
  );
}

function ServicePage() {
  const { slug } = Route.useParams();
  const { openBrief } = useBrief();
  const service = getService(slug);
  if (!service) return <ServiceNotFound />;

  const related = service.related.map(getService).filter((item) => item !== undefined);
  const discuss = () => openBrief({ interest: service.name });

  return (
    <>
      <section className="editorial-surface border-b bg-background bg-hero text-foreground">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="animate-rise">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="size-4" /> Back to services
            </Link>
            <p className="eyebrow mt-8">{service.name}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">
              {service.headline}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{service.description}</p>
            <Button className="mt-8" variant="glow" size="pill" onClick={discuss}>
              Discuss this service <ArrowRight />
            </Button>
          </div>
          <div className="light-surface text-foreground">
            <ServiceDemo key={service.slug} slug={service.slug} />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow">What's included</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
            {service.outcome}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.offerings.map((offering, index) => (
              <article key={offering.title} className="rounded-lg border p-7">
                <p className="font-serif text-3xl text-primary">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-bold">{offering.title}</h3>
                <p className="mt-2 text-muted-foreground">{offering.text}</p>
              </article>
            ))}
          </div>

          <aside className="mt-8 rounded-3xl bg-secondary p-7 md:p-9">
            <p className="eyebrow">{service.example.kind}</p>
            <h3 className="mt-2 font-serif text-3xl">{service.example.title}</h3>
            <p className="mt-2 max-w-3xl text-muted-foreground">{service.example.text}</p>
            {service.slug === "ai-automation" ? (
              <Button asChild className="mt-5" size="xl">
                <Link to="/ai">
                  Visit ChipSoft AI <ArrowRight />
                </Link>
              </Button>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="border-t py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Good to know</h2>
            <Accordion type="single" collapsible className="mt-6">
              {service.faqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="text-left text-lg">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div>
            <p className="eyebrow">Related services</p>
            <div className="mt-5 grid gap-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to="/services/$slug"
                  params={{ slug: item.slug }}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-lg border p-5 transition-colors hover:border-primary"
                >
                  <item.icon className="size-7 text-primary" strokeWidth={1.5} />
                  <span>
                    <span className="block text-lg font-bold">{item.name}</span>
                    <span className="block text-sm text-muted-foreground">{item.outcome}</span>
                  </span>
                  <ArrowRight className="size-5 text-muted-foreground group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-surface border-y bg-secondary text-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-14">
          <div>
            <h2 className="text-3xl font-bold">Ready to talk about {service.name}?</h2>
            <p className="mt-2 text-muted-foreground">
              Send a short brief and we will reply to arrange a conversation.
            </p>
          </div>
          <Button variant="glow" size="pill" onClick={discuss}>
            Discuss this service <ArrowRight />
          </Button>
        </div>
      </section>
    </>
  );
}
