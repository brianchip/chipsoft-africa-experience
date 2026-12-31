import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, Nfc, Phone, QrCode, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { costPerLead } from "@/lib/calc";
import type { ServiceSlug } from "@/lib/services";
import { cn } from "@/lib/utils";

function DemoShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border bg-card p-6 text-card-foreground shadow-(--shadow-soft) md:p-8">
      <p className="eyebrow">Try it</p>
      <h2 className="mt-1 text-xl font-bold">{title}</h2>
      <div className="mt-5">{children}</div>
      <p className="mt-5 border-t pt-4 text-xs text-muted-foreground">
        Sample only. Nothing is ordered, booked, paid for or sent.
      </p>
    </div>
  );
}

const chip =
  "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground";

function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="quiet" onClick={onClick}>
      <RotateCcw /> Reset
    </Button>
  );
}

const STOCK_START = 120;
const ORDER_SIZE = 20;

function InventoryDemo() {
  const [stock, setStock] = useState(STOCK_START);
  return (
    <DemoShell title="Fulfil a sample stock order">
      <div className="rounded-2xl bg-muted p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Maize meal in stock</p>
            <p className="text-4xl font-bold tabular-nums" role="status" data-testid="stock">
              {stock} kg
            </p>
          </div>
          <p className="text-sm text-muted-foreground">Order: {ORDER_SIZE} kg</p>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-background">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500"
            style={{ width: `${(stock / STOCK_START) * 100}%` }}
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          disabled={stock < ORDER_SIZE}
          onClick={() => setStock((value) => value - ORDER_SIZE)}
        >
          Fulfil {ORDER_SIZE} kg order
        </Button>
        <ResetButton onClick={() => setStock(STOCK_START)} />
      </div>
      {stock < ORDER_SIZE ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Not enough stock for another order. Reset to start again.
        </p>
      ) : null}
    </DemoShell>
  );
}

const SLOTS = ["09:30", "11:00", "14:30"];

function BookingDemo() {
  const [slot, setSlot] = useState<string | null>(null);
  const [reserved, setReserved] = useState(false);
  return (
    <DemoShell title="Reserve a sample time slot">
      <div className="mx-auto max-w-xs rounded-[2rem] border-4 border-foreground/80 bg-background p-5">
        <p className="text-sm font-semibold">Pick a time</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {SLOTS.map((time) => (
            <button
              key={time}
              type="button"
              aria-pressed={slot === time}
              disabled={reserved}
              onClick={() => setSlot(time)}
              className={cn(
                chip,
                "px-2 tabular-nums disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              {time}
            </button>
          ))}
        </div>
        <Button
          className="mt-4 w-full"
          disabled={!slot || reserved}
          onClick={() => setReserved(true)}
        >
          Reserve slot
        </Button>
        <p role="status" className="mt-3 min-h-10 text-sm text-muted-foreground">
          {reserved ? (
            <span className="flex items-start gap-2 font-medium text-primary">
              <Check className="mt-0.5 size-4 shrink-0" /> Sample confirmation: {slot} reserved.
            </span>
          ) : slot ? (
            `Selected: ${slot}`
          ) : (
            "Choose a time to enable the button."
          )}
        </p>
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setSlot(null);
            setReserved(false);
          }}
        />
      </div>
    </DemoShell>
  );
}

const TOPICS = [
  {
    id: "hours",
    label: "Store hours",
    question: "What time do you open?",
    answer: "We're open Monday to Friday 8 am to 5 pm, and Saturday 8 am to 1 pm.",
  },
  {
    id: "delivery",
    label: "Delivery",
    question: "Do you deliver?",
    answer:
      "Yes, we deliver within Harare. Tell me your suburb and a team member will confirm the cost and day.",
  },
  {
    id: "staff",
    label: "Talk to staff",
    question: "Can I speak to someone?",
    answer:
      "Of course. I've passed your message to our team and a staff member will reply to you directly.",
  },
] as const;

function AssistantDemo() {
  const [topicId, setTopicId] = useState<(typeof TOPICS)[number]["id"]>("hours");
  const topic = TOPICS.find((item) => item.id === topicId) ?? TOPICS[0];
  return (
    <DemoShell title="Ask a sample assistant">
      <div className="flex flex-wrap gap-2">
        {TOPICS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === topicId}
            onClick={() => setTopicId(item.id)}
            className={chip}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 rounded-2xl bg-muted p-4" aria-live="polite">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-background px-4 py-2.5 text-sm">
          {topic.question}
        </p>
        <p
          className="max-w-[85%] rounded-2xl rounded-bl-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground"
          data-testid="assistant-answer"
        >
          {topic.answer}
        </p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Approved sample response for a fictional shop.
      </p>
      <Button asChild variant="link" className="mt-2 h-auto p-0">
        <Link to="/ai">
          See full conversations on ChipSoft AI <ArrowRight />
        </Link>
      </Button>
    </DemoShell>
  );
}

const PALETTES = [
  { id: "Lagoon", bg: "bg-demo-lagoon", text: "text-demo-lagoon" },
  { id: "Mango", bg: "bg-demo-mango", text: "text-demo-mango" },
  { id: "Iris", bg: "bg-demo-iris", text: "text-demo-iris" },
] as const;

function BrandDemo() {
  const [paletteId, setPaletteId] = useState<(typeof PALETTES)[number]["id"]>("Lagoon");
  const palette = PALETTES.find((item) => item.id === paletteId) ?? PALETTES[0];
  return (
    <DemoShell title="Change a sample brand colour">
      <div className="flex flex-wrap gap-2">
        {PALETTES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === paletteId}
            onClick={() => setPaletteId(item.id)}
            className={cn(chip, "flex items-center gap-2")}
          >
            <span className={cn("size-4 rounded-full border border-background", item.bg)} />
            {item.id}
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-2xl border">
        <div className={cn("h-24 transition-colors duration-500", palette.bg)} />
        <div className="bg-background p-5">
          <p className={cn("text-2xl font-bold transition-colors duration-500", palette.text)}>
            Baobab Bakery
          </p>
          <p className="text-sm text-muted-foreground">Fresh every morning · fictional brand</p>
          <span
            className={cn(
              "mt-4 inline-block rounded-full px-4 py-2 text-sm font-semibold text-background transition-colors duration-500",
              palette.bg,
            )}
          >
            Order bread
          </span>
        </div>
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        Selected palette: <span className="font-semibold text-foreground">{paletteId}</span>
      </p>
    </DemoShell>
  );
}

function LeadCostDemo() {
  const [spend, setSpend] = useState("300");
  const [leads, setLeads] = useState("20");
  const result = costPerLead(
    spend.trim() === "" ? Number.NaN : Number(spend),
    leads.trim() === "" ? Number.NaN : Number(leads),
  );
  return (
    <DemoShell title="Work out cost per lead">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="demo-spend">Ad spend (USD)</Label>
          <Input
            id="demo-spend"
            inputMode="decimal"
            value={spend}
            onChange={(event) => setSpend(event.target.value)}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="demo-leads">Number of leads</Label>
          <Input
            id="demo-leads"
            inputMode="numeric"
            value={leads}
            onChange={(event) => setLeads(event.target.value)}
          />
        </div>
      </div>
      <div className="mt-4 rounded-2xl bg-muted p-5" role="status" data-testid="lead-cost">
        {result.ok ? (
          <>
            <p className="text-sm text-muted-foreground">Cost per lead</p>
            <p className="text-4xl font-bold tabular-nums">USD {result.value.toFixed(2)}</p>
          </>
        ) : (
          <p className="text-sm font-medium">{result.guidance}</p>
        )}
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setSpend("300");
            setLeads("20");
          }}
        />
      </div>
    </DemoShell>
  );
}

// Decorative pattern only: not a scannable code.
const QR_CELLS = Array.from({ length: 81 }, (_, index) => (index * 7 + (index % 9) * 3) % 5 < 2);

function NfcDemo() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [showQr, setShowQr] = useState(false);
  return (
    <DemoShell title="Tap a sample smart card">
      <button
        type="button"
        aria-expanded={profileOpen}
        aria-controls="nfc-profile"
        onClick={() => setProfileOpen((value) => !value)}
        className="dark flex aspect-[1.7] w-full max-w-sm cursor-pointer flex-col justify-between rounded-2xl bg-background bg-hero p-5 text-left text-foreground shadow-(--shadow-soft) transition-transform hover:-translate-y-1"
      >
        <span className="flex items-center justify-between">
          <span className="text-lg font-bold">ChipSoft</span>
          <Nfc className="size-6 text-primary" />
        </span>
        <span>
          <span className="block text-sm text-muted-foreground">Example card</span>
          <span className="block font-semibold">
            {profileOpen ? "Tap to close the profile" : "Tap the card"}
          </span>
        </span>
      </button>

      <div id="nfc-profile" hidden={!profileOpen} className="mt-4 rounded-2xl border bg-muted p-5">
        <p className="eyebrow">Example profile</p>
        <p className="mt-1 text-lg font-bold">ChipSoft Africa</p>
        <p className="text-sm text-muted-foreground">Digital agency · Harare</p>
        <ul className="mt-3 grid gap-2 text-sm">
          <li className="flex items-center gap-2">
            <Phone className="size-4 text-primary" /> Save contact
          </li>
          <li className="flex items-center gap-2">
            <Mail className="size-4 text-primary" /> Send an email
          </li>
        </ul>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="quiet" aria-pressed={showQr} onClick={() => setShowQr((value) => !value)}>
          <QrCode /> {showQr ? "Hide QR fallback" : "No NFC? Show QR fallback"}
        </Button>
        <ResetButton
          onClick={() => {
            setProfileOpen(false);
            setShowQr(false);
          }}
        />
      </div>
      {showQr ? (
        <div className="mt-4 flex items-center gap-4">
          <div
            aria-hidden
            className="grid size-24 shrink-0 grid-cols-9 gap-px rounded-lg border bg-background p-2"
          >
            {QR_CELLS.map((filled, index) => (
              <span key={index} className={filled ? "bg-foreground" : "bg-transparent"} />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Phones that cannot tap scan a QR code that opens the same profile. This pattern is a
            concept picture, not a working code.
          </p>
        </div>
      ) : null}
    </DemoShell>
  );
}

export function ServiceDemo({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "web-software":
      return <InventoryDemo />;
    case "mobile-apps":
      return <BookingDemo />;
    case "ai-automation":
      return <AssistantDemo />;
    case "design-branding":
      return <BrandDemo />;
    case "digital-marketing":
      return <LeadCostDemo />;
    case "nfc-solutions":
      return <NfcDemo />;
  }
}
