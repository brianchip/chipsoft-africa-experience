import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { useBrief } from "@/components/brief-dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { JOURNEY, SOLUTIONS } from "@/lib/ai-data";
import { dailyWorkloadHours, formatHours, monthlyWorkloadHours } from "@/lib/calc";

export function SolutionFinder() {
  const { openBrief } = useBrief();
  const [selectedId, setSelectedId] = useState<(typeof SOLUTIONS)[number]["id"]>("enquiries");
  const solution = SOLUTIONS.find((item) => item.id === selectedId) ?? SOLUTIONS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
      <div>
        <p className="eyebrow">Solution finder</p>
        <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
          What is slowing your team down?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Choose the challenge that sounds most like yours to see a sensible place to start.
        </p>
        <div role="group" aria-label="Your challenge" className="mt-6 grid gap-3">
          {SOLUTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === selectedId}
              onClick={() => setSelectedId(item.id)}
              className="flex cursor-pointer items-center justify-between rounded-lg border bg-background px-5 py-4 text-left text-lg font-medium transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-secondary"
            >
              {item.challenge}
              <ArrowRight className="size-5 text-primary" />
            </button>
          ))}
        </div>
      </div>

      <div
        aria-live="polite"
        className="border bg-secondary flex flex-col rounded-lg bg-background p-7 text-foreground shadow-(--shadow-soft) md:p-9"
      >
        <p className="eyebrow">Recommended starting point</p>
        <p className="mt-3 font-serif text-4xl" data-testid="solution-offer">
          {solution.offer}
        </p>
        <p className="mt-4 text-muted-foreground">{solution.start}</p>
        <div className="mt-6 border-t pt-5">
          <p className="text-sm font-semibold">What we would measure in a pilot</p>
          <p className="mt-1 text-muted-foreground">{solution.measure}</p>
        </div>
        <div className="mt-auto pt-7">
          <Button size="xl" onClick={() => openBrief({ variant: "ai", interest: solution.offer })}>
            Discuss this solution <ArrowRight />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Opens an assessment request. No quote is generated.
          </p>
        </div>
      </div>
    </div>
  );
}

function SliderRow({
  id,
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span id={id} className="font-medium">
          {label}
        </span>
        <span className="text-sm tabular-nums text-muted-foreground">
          <span className="text-xl font-bold text-foreground">{value}</span> {unit}
        </span>
      </div>
      <Slider
        aria-labelledby={id}
        className="mt-3 [&_[role=slider]]:size-6"
        min={min}
        max={max}
        step={1}
        value={[value]}
        onValueChange={(next) => onChange(next[0] ?? min)}
      />
    </div>
  );
}

export function WorkloadEstimator() {
  const { openBrief } = useBrief();
  const [enquiries, setEnquiries] = useState(25);
  const [minutes, setMinutes] = useState(4);
  const [days, setDays] = useState(22);

  const monthly = formatHours(monthlyWorkloadHours(enquiries, minutes, days));
  const daily = formatHours(dailyWorkloadHours(enquiries, minutes));

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
      <div>
        <p className="eyebrow">Workload estimator</p>
        <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
          How much time do routine enquiries take today?
        </h2>
        <div className="mt-8 grid gap-7">
          <SliderRow
            id="est-enquiries"
            label="Routine enquiries per day"
            unit="enquiries"
            value={enquiries}
            min={0}
            max={150}
            onChange={setEnquiries}
          />
          <SliderRow
            id="est-minutes"
            label="Minutes per enquiry"
            unit="minutes"
            value={minutes}
            min={1}
            max={15}
            onChange={setMinutes}
          />
          <SliderRow
            id="est-days"
            label="Working days per month"
            unit="days"
            value={days}
            min={1}
            max={31}
            onChange={setDays}
          />
        </div>
      </div>

      <div className="flex flex-col rounded-lg border bg-background p-7 shadow-(--shadow-soft) md:p-9">
        <p className="text-sm font-semibold text-muted-foreground">Your current workload</p>
        <div role="status" className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <p className="font-serif text-5xl tabular-nums md:text-6xl" data-testid="monthly-hours">
              {monthly}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">hours per month</p>
          </div>
          <div>
            <p className="font-serif text-5xl tabular-nums md:text-6xl" data-testid="daily-hours">
              {daily}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">hours per working day</p>
          </div>
        </div>
        <p className="mt-6 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
          {enquiries} × {minutes} × {days} ÷ 60 = {monthly} hours. This estimates the work you
          already do. It is not a saving or a return on investment.
        </p>
        <div className="mt-auto pt-7">
          <Button
            size="xl"
            onClick={() =>
              openBrief({
                variant: "ai",
                context: `Estimated current workload: ${enquiries} routine enquiries a day × ${minutes} minutes × ${days} working days = about ${monthly} hours a month (${daily} hours a day).`,
              })
            }
          >
            Discuss these numbers <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ProjectJourney() {
  const [index, setIndex] = useState(0);
  const stage = JOURNEY[index] ?? JOURNEY[0];
  const progress = ((index + 1) / JOURNEY.length) * 100;

  return (
    <div>
      <p className="eyebrow">Project journey</p>
      <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
        Four steps, with a decision at the end of each.
      </h2>

      <div
        role="group"
        aria-label="Project stage"
        className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-4"
      >
        {JOURNEY.map((item, itemIndex) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={itemIndex === index}
            onClick={() => setIndex(itemIndex)}
            className="cursor-pointer rounded-lg border bg-background px-4 py-3 text-left transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            <span className="block text-xs font-bold tabular-nums opacity-70">
              0{itemIndex + 1}
            </span>
            <span className="block text-lg font-semibold">{item.name}</span>
          </button>
        ))}
      </div>

      <div
        role="progressbar"
        aria-label="Journey progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="mt-5 h-1.5 overflow-hidden rounded-full bg-border"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-6 grid gap-6 rounded-lg border bg-background p-7 md:grid-cols-[1.4fr_1fr_auto] md:items-center md:p-9">
        <div aria-live="polite">
          <p className="text-sm font-semibold text-primary">
            Step {index + 1} of {JOURNEY.length} · {progress}%
          </p>
          <p className="mt-2 font-serif text-3xl" data-testid="journey-stage">
            {stage.name}
          </p>
          <p className="mt-2 text-muted-foreground">{stage.detail}</p>
        </div>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Expected output
          </p>
          <p className="mt-1 font-medium">{stage.output}</p>
        </div>
        <Button
          variant="quiet"
          size="xl"
          onClick={() => setIndex((value) => (value + 1) % JOURNEY.length)}
        >
          {index === JOURNEY.length - 1 ? "Back to start" : "Next"} <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
