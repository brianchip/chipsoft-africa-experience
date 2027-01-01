import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import markAsset from "@/assets/chipsoft-mark.png.asset.json";
import { useBrief } from "@/components/brief-dialog";
import { Button } from "@/components/ui/button";

const linkClass =
  "px-4 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary lg:border-r lg:last:border-r-0";

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={markAsset.url} alt="" width={34} height={35} className="h-9 w-auto" />
      <span className="text-xl font-bold tracking-tight text-foreground">ChipSoft</span>
    </span>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const click = onNavigate ? { onClick: onNavigate } : {};
  return (
    <>
      <Link
        to="/"
        activeOptions={{ exact: true, includeHash: true }}
        className={linkClass}
        {...click}
      >
        Home
      </Link>
      <Link to="/services" className={linkClass} {...click}>
        Services
      </Link>
      <Link to="/ai" className={linkClass} {...click}>
        ChipSoft AI
      </Link>
      <Link
        to="/"
        hash="work"
        activeOptions={{ exact: true, includeHash: true }}
        className={linkClass}
        {...click}
      >
        Our Work
      </Link>
      <Link
        to="/"
        hash="about"
        activeOptions={{ exact: true, includeHash: true }}
        className={linkClass}
        {...click}
      >
        About Us
      </Link>
    </>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBrief } = useBrief();
  const pathname = useLocation({ select: (location) => location.pathname });
  const onAi = pathname.startsWith("/ai");

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 text-foreground backdrop-blur-md">
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="ChipSoft Africa home" className="rounded-md">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="glow"
            className="rounded-full px-5"
            onClick={() => openBrief({ variant: onAi ? "ai" : "corporate" })}
          >
            Let's Talk
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!menuOpen}
        className="wrap flex flex-col gap-1 border-t py-3 lg:hidden [&[hidden]]:hidden"
      >
        <NavLinks onNavigate={() => setMenuOpen(false)} />
      </nav>
    </header>
  );
}
