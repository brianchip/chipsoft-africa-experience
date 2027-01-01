import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bot, Nfc, ShoppingBasket, type LucideIcon } from "lucide-react";

import landscapeAsset from "@/assets/african-landscape.jpg.asset.json";
import { useBrief } from "@/components/brief-dialog";
import { Button } from "@/components/ui/button";
import type { ServiceSlug } from "@/lib/services";
import { cn } from "@/lib/utils";

type CapabilityId = "web-apps" | "brand-marketing" | "practical-ai";

type Capability = {
  id: CapabilityId;
  label: string;
  icon: LucideIcon;
  headlineStart: string;
  headlineAccent: string;
  description: string;
  ctaLabel: string;
  interest: string;
  route: { to: "/services/$slug"; slug: ServiceSlug } | { to: "/ai" };
  wordmarkY: number;
  scenePos: string;
};

const CAPABILITIES: Capability[] = [
  {
    id: "web-apps",
    label: "Web & apps",
    icon: ShoppingBasket,
    headlineStart: "Websites and apps",
    headlineAccent: "built to work.",
    description:
      "Online stores, customer portals and mobile apps designed for everyday phones and fast mobile data.",
    ctaLabel: "Explore Web & Software",
    interest: "Web & Software",
    route: { to: "/services/$slug", slug: "web-software" },
    wordmarkY: -108,
    scenePos: "50% 42%",
  },
  {
    id: "brand-marketing",
    label: "Brand & marketing",
    icon: Nfc,
    headlineStart: "Brands and tap-to-share",
    headlineAccent: "that stand out.",
    description:
      "Clear visual identities, social campaigns and NFC business cards that turn introductions into enquiries.",
    ctaLabel: "Explore Design & Branding",
    interest: "Design & Branding",
    route: { to: "/services/$slug", slug: "design-branding" },
    wordmarkY: -145,
    scenePos: "56% 54%",
  },
  {
    id: "practical-ai",
    label: "Practical AI",
    icon: Bot,
    headlineStart: "Human-first AI",
    headlineAccent: "for busy teams.",
    description:
      "WhatsApp and web assistants that answer routine questions and hand over cleanly to your staff.",
    ctaLabel: "Explore ChipSoft AI",
    interest: "AI Automation",
    route: { to: "/ai" },
    wordmarkY: -172,
    scenePos: "46% 62%",
  },
];

const HERO_CLOUDS = [
  { id: "cloud-1", className: "hero-cloud hero-cloud-1" },
  { id: "cloud-2", className: "hero-cloud hero-cloud-2" },
  { id: "cloud-3", className: "hero-cloud hero-cloud-3" },
  { id: "cloud-4", className: "hero-cloud hero-cloud-4" },
  { id: "cloud-5", className: "hero-cloud hero-cloud-5" },
];

function formatHarareTime() {
  return new Intl.DateTimeFormat("en-ZW", {
    timeZone: "Africa/Harare",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function EditorialHero() {
  const { openBrief } = useBrief();
  const [activeId, setActiveId] = useState<CapabilityId | null>(null);
  const [harareTime, setHarareTime] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  const active = CAPABILITIES.find((item) => item.id === activeId);

  useEffect(() => {
    const update = () => setHarareTime(formatHarareTime());
    update();
    const timer = window.setInterval(update, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const setParallax = (mx: number, my: number) => {
    const node = sectionRef.current;
    if (!node) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      node.style.setProperty("--mx", mx.toFixed(3));
      node.style.setProperty("--my", my.toFixed(3));
    });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const my = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax(mx, my);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax(0, 0)}
      className="editorial-hero wrap"
    >
      <p className="eyebrow hero-eyebrow">
        Ideas without borders <span className="hero-rule" /> Harare, Zimbabwe
        {harareTime ? (
          <span className="hero-live">
            <span className="hero-live-dot" aria-hidden="true" />
            {harareTime} CAT
          </span>
        ) : null}
      </p>
      <svg viewBox="0 0 1200 230" className="hero-wordmark" role="img" aria-label="ChipSoft">
        <defs>
          <clipPath id="chipsoft-type">
            <text
              x="600"
              y="207"
              textAnchor="middle"
              textLength="1200"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="Inter, sans-serif"
              fontSize="241"
              fontWeight="800"
              letterSpacing="-14"
            >
              CHIPSOFT
            </text>
          </clipPath>
        </defs>
        <image
          href={landscapeAsset.url}
          width="1200"
          height="675"
          y={active ? active.wordmarkY : -130}
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#chipsoft-type)"
          className="hero-wordmark-image"
        />
      </svg>
      <div className="hero-scene" aria-hidden="true">
        <img
          src={landscapeAsset.url}
          alt=""
          width={1792}
          height={1008}
          fetchPriority="high"
          style={{ objectPosition: active ? active.scenePos : "50% 50%" }}
          className="hero-scene-img size-full object-cover"
        />
      </div>
      <div className="hero-clouds" aria-hidden="true">
        {HERO_CLOUDS.map((cloud) => (
          <svg
            key={cloud.id}
            viewBox="0 0 420 120"
            className={cloud.className}
            fill="none"
          >
            <g className="hero-cloud-shadow">
              <ellipse cx="210" cy="84" rx="164" ry="14" />
              <ellipse cx="140" cy="78" rx="92" ry="16" />
              <ellipse cx="282" cy="79" rx="96" ry="15" />
            </g>
            <g className="hero-cloud-body">
              <ellipse cx="118" cy="70" rx="88" ry="19" />
              <ellipse cx="204" cy="54" rx="86" ry="27" />
              <ellipse cx="294" cy="68" rx="96" ry="20" />
              <ellipse cx="172" cy="74" rx="116" ry="17" />
              <ellipse cx="256" cy="75" rx="108" ry="16" />
            </g>
          </svg>
        ))}
      </div>
      <div key={active?.id ?? "overview"} className="hero-content animate-rise">
        <h1 className="text-[clamp(2.6rem,4.6vw,4.5rem)] font-extrabold leading-[0.98] tracking-tight">
          {active ? active.headlineStart : "Building Africa's"}{" "}
          <span className="text-primary">
            {active ? active.headlineAccent : "digital future."}
          </span>
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
          {active
            ? active.description
            : "We design and build websites, apps, brands and practical AI for organisations that want to work smarter and reach more people."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button
            variant="glow"
            size="pill"
            onClick={() => openBrief(active ? { interest: active.interest } : {})}
          >
            Start a Project <ArrowRight />
          </Button>
          {active ? (
            active.route.to === "/ai" ? (
              <Button asChild variant="quiet" size="pill">
                <Link to="/ai">
                  {active.ctaLabel} <ArrowUpRight />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="quiet" size="pill">
                <Link to="/services/$slug" params={{ slug: active.route.slug }}>
                  {active.ctaLabel} <ArrowUpRight />
                </Link>
              </Button>
            )
          ) : (
            <Button asChild variant="quiet" size="pill">
              <a href="#work">Explore Our Work</a>
            </Button>
          )}
        </div>
      </div>
      <aside className="hero-rail" aria-label="Our capabilities">
        <button
          type="button"
          onClick={() => setActiveId(null)}
          aria-label="Show ChipSoft overview"
          title="Show overview"
          className="hero-rail-mark cursor-pointer"
        >
          <span className="hero-star text-4xl" aria-hidden="true">
            ✳
          </span>
          <span className="eyebrow mt-2 block">
            Design.
            <br />
            Build.
            <br />
            Connect.
          </span>
        </button>
        {CAPABILITIES.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(isActive ? null : item.id)}
              className={cn("hero-rail-item", isActive && "is-active")}
            >
              <item.icon className="mx-auto size-6" strokeWidth={isActive ? 1.6 : 1.1} />
              <span className="mt-2 block text-[10px] leading-tight">{item.label}</span>
            </button>
          );
        })}
      </aside>
      <div className="hero-bottom">
        <div className="flex flex-wrap gap-6 text-xs">
          <p>
            <strong className="block text-lg">06</strong>Core services
          </p>
          <p className="border-l pl-6">
            <strong className="block text-lg">Harare</strong>Made in Zimbabwe
          </p>
          <p className="border-l pl-6">
            <strong className="block text-lg">Human-first</strong>Practical AI
          </p>
        </div>
        <Link to="/ai" className="flex items-center gap-4 text-xs uppercase tracking-[0.2em]">
          Explore ChipSoft AI <ArrowRight className="size-4" />
        </Link>
      </div>
      <p className="hero-caption">AI-generated landscape · Illustrative, not a real location</p>
    </section>
  );
}