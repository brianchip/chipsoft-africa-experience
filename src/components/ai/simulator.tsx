import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { ClipboardList, RotateCcw, UserCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { INDUSTRIES, type IndustryId, type Situation } from "@/lib/ai-data";
import { cn } from "@/lib/utils";

export type SimulatorHandle = { showIndustry: (id: IndustryId) => void };

const tab =
  "cursor-pointer rounded-lg border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground";

export const Simulator = forwardRef<SimulatorHandle>(function Simulator(_props, ref) {
  const [industryId, setIndustryId] = useState<IndustryId>("aircon");
  const [situation, setSituation] = useState<Situation>("routine");
  const [handoff, setHandoff] = useState(false);
  // How many steps are revealed: each message, then the lead record.
  const [revealed, setRevealed] = useState(Number.POSITIVE_INFINITY);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const industry = INDUSTRIES.find((item) => item.id === industryId) ?? INDUSTRIES[0];
  const scenario = industry?.scenarios[situation];
  const total = (scenario?.messages.length ?? 0) + 1;

  function stop() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setPlaying(false);
  }

  function showAll() {
    stop();
    setRevealed(Number.POSITIVE_INFINITY);
  }

  function chooseIndustry(id: IndustryId) {
    showAll();
    setIndustryId(id);
    setSituation("routine");
    setHandoff(false);
  }

  function chooseSituation(next: Situation) {
    showAll();
    setSituation(next);
    setHandoff(false);
  }

  function replay() {
    stop();
    setHandoff(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(Number.POSITIVE_INFINITY);
      return;
    }
    setRevealed(0);
    setPlaying(true);
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      setRevealed(step);
      if (step >= total) stop();
    }, 750);
  }

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  useImperativeHandle(ref, () => ({
    showIndustry(id) {
      chooseIndustry(id);
      headingRef.current?.scrollIntoView({ block: "start" });
      headingRef.current?.focus({ preventScroll: true });
    },
  }));

  if (!industry || !scenario) return null;

  const leadVisible = revealed >= total;
  const status = handoff
    ? "Handoff previewed"
    : situation === "routine"
      ? "Ready for review"
      : "Needs staff input";

  return (
    <div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-serif text-4xl leading-tight text-foreground outline-hidden md:text-5xl"
      >
        See an AI Sales Agent at work
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Four industries, two situations each. Pick one to see what the assistant says, what it
        records and where a person takes over.
      </p>

      <div role="group" aria-label="Industry" className="mt-8 flex flex-wrap gap-2">
        {INDUSTRIES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === industryId}
            onClick={() => chooseIndustry(item.id)}
            className={cn(tab, "flex items-center gap-2")}
          >
            <item.icon className="size-4" /> {item.label}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Situation" className="mt-3 flex flex-wrap gap-2">
        {(["routine", "exception"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === situation}
            onClick={() => chooseSituation(key)}
            className={tab}
          >
            <span className="mr-2 text-xs uppercase tracking-wider opacity-70">
              {key === "routine" ? "Routine" : "Exception"}
            </span>
            {industry.scenarios[key].label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-lg border bg-background p-5 shadow-(--shadow-soft) md:p-6">
          <div className="flex items-center justify-between gap-3 border-b pb-3">
            <p className="min-w-0 truncate text-sm font-semibold">{industry.business}</p>
            <Button variant="quiet" size="sm" onClick={replay} disabled={playing}>
              <RotateCcw /> Replay
            </Button>
          </div>
          <ol className="mt-4 grid min-h-72 content-start gap-3" aria-live="polite">
            {scenario.messages.map((message, index) =>
              index < revealed ? (
                <li
                  key={`${industryId}-${situation}-${index}`}
                  className={cn(
                    "max-w-[88%] animate-rise rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    message.from === "customer"
                      ? "ml-auto rounded-br-sm bg-muted"
                      : "rounded-bl-sm bg-primary text-primary-foreground",
                  )}
                >
                  <span className="sr-only">
                    {message.from === "customer" ? "Customer: " : "Assistant: "}
                  </span>
                  {message.text}
                </li>
              ) : null,
            )}
          </ol>
        </div>

        <div className="border bg-secondary flex flex-col rounded-lg bg-background p-5 text-foreground shadow-(--shadow-soft) md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <ClipboardList className="size-4 text-primary" /> Sample lead record
            </p>
            <span
              role="status"
              data-testid="lead-status"
              className={cn(
                "rounded-full px-3 py-1 text-xs font-bold",
                handoff
                  ? "bg-foreground text-background"
                  : situation === "routine"
                    ? "bg-primary text-primary-foreground"
                    : "bg-warn text-warn-foreground",
              )}
            >
              {status}
            </span>
          </div>

          {leadVisible ? (
            <div className="mt-4 animate-rise">
              <p className="font-serif text-2xl" data-testid="lead-title">
                {scenario.lead.title}
              </p>
              <dl className="mt-3 grid gap-2 text-sm">
                {scenario.lead.details.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-3 border-t pt-2"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">Preparing the record…</p>
          )}

          {handoff ? (
            <div
              className="mt-4 rounded-lg border border-primary/40 bg-card p-4"
              data-testid="handoff"
            >
              <p className="flex items-center gap-2 text-sm font-semibold">
                <UserCheck className="size-4 text-primary" /> Sample staff action
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{scenario.handoff}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                No message has been sent to anyone.
              </p>
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {handoff ? (
              <Button variant="quiet" onClick={() => setHandoff(false)}>
                <RotateCcw /> Reset example
              </Button>
            ) : (
              <Button disabled={playing || !leadVisible} onClick={() => setHandoff(true)}>
                <UserCheck /> Show staff handoff
              </Button>
            )}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Scripted examples with fictional data. No live AI model, WhatsApp connection, quote, booking
        or payment is involved. A real pilot needs approved data, an agreed workflow and a staff
        owner.
      </p>
    </div>
  );
});
