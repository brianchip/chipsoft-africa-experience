import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MAP_CONTEXT, MAP_FOCUS, type MapCountryId } from "@/lib/map-data";
import { cn } from "@/lib/utils";

const ORDER: MapCountryId[] = ["zw", "bw", "za", "na", "mw", "tz"];

const NOTES: Record<MapCountryId, { tag: string; city: string; text: string }> = {
  zw: {
    tag: "Home base",
    city: "Harare",
    text: "ChipSoft is made in Harare. Most of our conversations start here.",
  },
  bw: {
    tag: "Market of interest",
    city: "Gaborone",
    text: "A close neighbour where we would like to support web, mobile and AI projects.",
  },
  za: {
    tag: "Market of interest",
    city: "Pretoria",
    text: "The region's largest digital economy and a natural partner for cross-border work.",
  },
  na: {
    tag: "Market of interest",
    city: "Windhoek",
    text: "Organisations spread across long distances, where good digital tools matter most.",
  },
  mw: {
    tag: "Market of interest",
    city: "Lilongwe",
    text: "A mobile-first audience that suits lightweight sites, apps and WhatsApp workflows.",
  },
  tz: {
    tag: "Market of interest",
    city: "Dodoma",
    text: "East Africa's gateway and a market we are keen to learn from and build for.",
  },
};

export function RegionMap() {
  const [selected, setSelected] = useState<MapCountryId>("zw");
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const id = setInterval(() => {
      setSelected((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length] ?? "zw");
    }, 3500);
    return () => clearInterval(id);
  }, [playing, inView]);

  function choose(id: MapCountryId) {
    setSelected(id);
    setPlaying(false);
  }

  const current = MAP_FOCUS.find((country) => country.id === selected);
  const note = NOTES[selected];

  return (
    <section ref={rootRef} aria-label="Regional map" className="relative">
      <div className="relative mx-auto w-full max-w-[520px]">
        <svg
          viewBox="0 10 340 380"
          role="img"
          aria-label={`Stylised map of southern and eastern Africa. ${current?.name ?? ""} is selected.`}
          className="h-auto w-full"
        >
          <g className="fill-foreground/[0.04] stroke-foreground/10" strokeWidth={0.6}>
            {MAP_CONTEXT.map((country) => (
              <path key={country.name} d={country.d} />
            ))}
          </g>
          {MAP_FOCUS.map((country) => {
            const active = country.id === selected;
            return (
              <g key={country.id} onClick={() => choose(country.id)} className="cursor-pointer">
                <path
                  d={country.d}
                  strokeWidth={active ? 1.4 : 0.9}
                  className={cn(
                    "transition-colors duration-500",
                    active
                      ? "fill-primary/45 stroke-primary"
                      : "fill-primary/10 stroke-primary/50 hover:fill-primary/25",
                  )}
                />
                {active ? (
                  <circle
                    cx={country.x}
                    cy={country.y}
                    r={7}
                    className="origin-center animate-ping fill-primary/50 [transform-box:fill-box]"
                  />
                ) : null}
                <circle
                  cx={country.x}
                  cy={country.y}
                  r={active ? 3 : 2}
                  className={active ? "fill-foreground" : "fill-primary"}
                />
              </g>
            );
          })}
        </svg>

        <div
          aria-live={playing ? "off" : "polite"}
          className="absolute bottom-2 left-0 w-[min(15rem,70%)] rounded-2xl border bg-card/85 p-4 backdrop-blur-md"
        >
          <p className="eyebrow">{note.tag}</p>
          <p className="mt-1 text-lg font-bold text-card-foreground" data-testid="map-country">
            {current?.name}
          </p>
          <p className="text-xs text-muted-foreground">{note.city}</p>
          <p className="mt-2 text-sm text-muted-foreground">{note.text}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button
          variant="quiet"
          size="sm"
          className="rounded-full"
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? <Pause /> : <Play />}
          {playing ? "Pause tour" : "Resume tour"}
        </Button>
        {ORDER.map((id) => {
          const country = MAP_FOCUS.find((item) => item.id === id);
          if (!country) return null;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={id === selected}
              onClick={() => choose(id)}
              className="cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {country.name}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Stylised map. Highlighted countries are markets of interest, not a list of offices.
      </p>
    </section>
  );
}
