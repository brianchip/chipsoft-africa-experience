import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";

import { Wordmark } from "@/components/site-header";
import { CONTACT } from "@/lib/site";
import { SERVICES } from "@/lib/services";

const footerLink = "text-sm text-muted-foreground transition-colors hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="dark navy bg-background text-foreground">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs font-serif text-xl text-foreground">
            Made in Harare. Built for Africa.
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            A digital agency building websites, apps, brands and practical AI for growing
            organisations.
          </p>
        </div>

        <nav aria-label="Services" className="flex flex-col gap-2.5">
          <h2 className="eyebrow mb-1">Services</h2>
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
              className={footerLink}
            >
              {service.name}
            </Link>
          ))}
        </nav>

        <nav aria-label="Company" className="flex flex-col gap-2.5">
          <h2 className="eyebrow mb-1">Company</h2>
          <Link to="/" className={footerLink}>
            Home
          </Link>
          <Link to="/ai" className={footerLink}>
            ChipSoft AI
          </Link>
          <Link to="/" hash="work" className={footerLink}>
            Our Work
          </Link>
          <Link to="/" hash="about" className={footerLink}>
            About Us
          </Link>
        </nav>

        <div className="flex flex-col gap-2.5">
          <h2 className="eyebrow mb-1">Contact</h2>
          <a href={`mailto:${CONTACT.email}`} className={`${footerLink} flex items-center gap-2`}>
            <Mail className="size-4 shrink-0" /> {CONTACT.email}
          </a>
          <a
            href={`https://wa.me/${CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${footerLink} flex items-center gap-2`}
          >
            <MessageCircle className="size-4 shrink-0" /> WhatsApp {CONTACT.phoneDisplay}
          </a>
          <a href={`tel:${CONTACT.phoneHref}`} className={`${footerLink} flex items-center gap-2`}>
            <Phone className="size-4 shrink-0" /> Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t">
        <p className="wrap py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} ChipSoft Africa. Harare, Zimbabwe.
        </p>
      </div>
    </footer>
  );
}
