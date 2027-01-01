import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, MessagesSquare, UserCheck } from "lucide-react";

import heroAsset from "@/assets/ai-hero.jpg.asset.json";
import { Simulator, type SimulatorHandle } from "@/components/ai/simulator";
import { ProjectJourney, SolutionFinder, WorkloadEstimator } from "@/components/ai/tools";
import { useBrief } from "@/components/brief-dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { AI_FAQS, INDUSTRIES } from "@/lib/ai-data";

const description =
  "ChipSoft AI helps Zimbabwean businesses handle routine enquiries with approved answers, clear records and staff handoff. Try sample conversations and request a free assessment.";

export const Route = createFileRoute("/ai")({
  head: () => ({
    meta: [
      { title: "ChipSoft AI | More time for customers, less time on admin" },
      { name: "description", content: description },
      {
        property: "og:title",
        content: "ChipSoft AI | More time for customers, less time on admin",
      },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AiPage,
});

const BENEFITS = [
  {
    icon: MessagesSquare,
    title: "Routine replies",
    text: "Common questions get answers you have approved, in your words.",
  },
  {
    icon: ClipboardList,
    title: "Enquiry records",
    text: "Each request is summarised so staff can see what the customer needs.",
  },
  {
    icon: UserCheck,
    title: "Human control",
    text: "Prices, bookings, exceptions and sensitive issues go to a person.",
  },
];

function AiPage() {
  const { openBrief } = useBrief();
  const simulator = useRef<SimulatorHandle>(null);
  const requestAssessment = () => openBrief({ variant: "ai" });

  return (
    <>
      <section className="editorial-surface border-y bg-secondary text-foreground">
        <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div className="animate-rise">
            <p className="eyebrow">ChipSoft AI / Intelligence at work</p>
            <h1 className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.55rem)] leading-[1.02]">
              More time for customers. <span className="text-primary">Less time on admin.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Practical AI for the routine part of your enquiries: approved answers, a clear record,
              and a person in charge of every decision.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="xl" onClick={requestAssessment}>
                Book a free assessment <ArrowRight />
              </Button>
              <Button asChild variant="quiet" size="xl">
                <a href="#simulator">See how it works</a>
              </Button>
            </div>
          </div>
          <figure>
            <div className="relative">
              <img
                src={heroAsset.url}
                alt="Two colleagues reviewing work together on a laptop in a bright office"
                width={1280}
                height={960}
                fetchPriority="high"
                className="aspect-4/3 w-full rounded-2xl object-cover shadow-(--shadow-soft)"
              />
              <p className="absolute -bottom-4 left-4 rounded-lg bg-foreground px-5 py-3 font-semibold text-background shadow-(--shadow-soft) md:left-8">
                AI assists. People decide.
              </p>
            </div>
            <figcaption className="mt-7 text-xs text-muted-foreground">
              Illustrative image. Not ChipSoft staff or a client.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="What you get" className="border-b py-12 md:py-16">
        <div className="wrap grid gap-8 md:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="flex gap-4">
              <benefit.icon className="mt-1 size-7 shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <h2 className="font-serif text-2xl">{benefit.title}</h2>
                <p className="mt-1 text-muted-foreground">{benefit.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="simulator" className="bg-secondary py-16 md:py-24">
        <div className="wrap">
          <Simulator ref={simulator} />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <SolutionFinder />
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="wrap">
          <WorkloadEstimator />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow">Made for Zimbabwe</p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
            Examples from the kinds of business we talk to.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.id}
                type="button"
                onClick={() => simulator.current?.showIndustry(industry.id)}
                className="group flex cursor-pointer flex-col rounded-xl border bg-background p-6 text-left transition-all hover:-translate-y-1 hover:border-primary hover:shadow-(--shadow-soft)"
              >
                <industry.icon className="size-8 text-primary" strokeWidth={1.5} />
                <span className="mt-4 font-serif text-2xl">{industry.label}</span>
                <span className="mt-1 text-sm text-muted-foreground">{industry.blurb}</span>
                <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold text-primary">
                  Show {industry.label} example <ArrowRight className="size-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="wrap">
          <ProjectJourney />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              Before you get in touch
            </h2>
          </div>
          <Accordion type="single" collapsible>
            {AI_FAQS.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="text-left font-serif text-xl">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="editorial-surface border-y bg-secondary text-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 py-16">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Request a free 20-minute assessment
            </h2>
            <p className="mt-3 text-muted-foreground">
              A conversation about one workflow. We reply to arrange a time; nothing is booked
              automatically.
            </p>
          </div>
          <Button size="xl" onClick={requestAssessment}>
            Request now <ArrowRight />
          </Button>
        </div>
      </section>
    </>
  );
}
