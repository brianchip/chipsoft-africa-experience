import { Bot, CodeXml, Megaphone, Nfc, Palette, Smartphone, type LucideIcon } from "lucide-react";

export type ServiceSlug =
  | "web-software"
  | "mobile-apps"
  | "ai-automation"
  | "design-branding"
  | "digital-marketing"
  | "nfc-solutions";

export type Service = {
  slug: ServiceSlug;
  name: string;
  short: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  outcome: string;
  offerings: { title: string; text: string }[];
  example: { kind: "ChipSoft project" | "Illustrative example"; title: string; text: string };
  faqs: { q: string; a: string }[];
  related: ServiceSlug[];
};

export const SERVICES: Service[] = [
  {
    slug: "web-software",
    name: "Web & Software",
    short: "Web",
    icon: CodeXml,
    headline: "Websites and software that run the day-to-day.",
    description:
      "From a clear company website to an online store, customer portal or internal business system, we build tools your team can actually use and maintain.",
    outcome:
      "A site or system that takes orders, enquiries and records off paper and chat threads.",
    offerings: [
      {
        title: "Sites and online stores",
        text: "Fast, mobile-first websites and shops with clear product pages and a simple route to enquire or buy.",
      },
      {
        title: "Portals",
        text: "Secure areas where customers, members or suppliers can sign in, check status and send requests.",
      },
      {
        title: "Business systems",
        text: "Stock, orders, bookings and reporting shaped around how your team already works.",
      },
    ],
    example: {
      kind: "ChipSoft project",
      title: "Farmers Market Plus",
      text: "A marketplace project that brings produce listings and buyer orders into one place. Shown here as an illustrative preview.",
    },
    faqs: [
      {
        q: "Do we need a website, a web app or both?",
        a: "It depends on the job. A website explains and sells; a web app lets people sign in and do something. We help you choose after a short conversation about what staff and customers need to do.",
      },
      {
        q: "Can you work with a system we already have?",
        a: "Often, yes. We first look at what the current system can export or connect to, then recommend whether to extend it, connect to it or replace one part.",
      },
      {
        q: "Who looks after it once it is live?",
        a: "We agree support and hosting separately from the build, in writing, so you know who is responsible for updates and fixes.",
      },
    ],
    related: ["mobile-apps", "design-branding", "ai-automation"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    short: "Mobile",
    icon: Smartphone,
    headline: "Apps people can use on the phone in their hand.",
    description:
      "We design and build mobile experiences for Android and iOS, starting with a clickable prototype so you can test the idea before committing to a full build.",
    outcome:
      "A tested app idea your customers or staff can try early, then a build that fits your budget.",
    offerings: [
      {
        title: "Clickable prototypes",
        text: "Tap-through screens that show how the app will feel, ready to share with customers, partners or funders.",
      },
      {
        title: "Android and iOS",
        text: "Apps for both platforms, built to stay usable on mid-range phones and patchy connections.",
      },
      {
        title: "Progressive web apps",
        text: "App-like experiences that open from a link and install to the home screen, without an app store.",
      },
    ],
    example: {
      kind: "ChipSoft project",
      title: "Gather",
      text: "A mobile-first project for bringing people together around events. Shown here as an illustrative preview.",
    },
    faqs: [
      {
        q: "Should we start with a prototype?",
        a: "Usually. A prototype is quicker and cheaper to change than code, and it gives you something real to put in front of users before the build starts.",
      },
      {
        q: "Do we need both Android and iOS?",
        a: "Not always. We look at which phones your audience uses and whether a progressive web app would cover the need first.",
      },
    ],
    related: ["web-software", "design-branding", "nfc-solutions"],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    short: "AI",
    icon: Bot,
    headline: "Routine questions answered. People kept in charge.",
    description:
      "Assistants and automations that handle approved, repeatable work, such as common WhatsApp questions or first-line reception, and hand everything else to your staff.",
    outcome:
      "Fewer repeated messages for your team, with a clear record of every request that needs a person.",
    offerings: [
      {
        title: "WhatsApp assistant",
        text: "Approved answers to routine questions and a tidy summary of what each customer needs.",
      },
      {
        title: "Virtual reception",
        text: "Collects appointment requests and common questions. Staff confirm availability and handle anything sensitive.",
      },
      {
        title: "Workflow automation",
        text: "One repeatable task at a time, connected with explicit approvals so nothing happens unseen.",
      },
    ],
    example: {
      kind: "Illustrative example",
      title: "A shop's after-hours questions",
      text: "A fictional retailer uses approved replies for opening hours and delivery areas, and passes price or stock questions to a named staff member.",
    },
    faqs: [
      {
        q: "Will the assistant make decisions for us?",
        a: "No. It gives answers you have approved and prepares a record. Prices, bookings, exceptions and sensitive issues go to your staff.",
      },
      {
        q: "Where do we start?",
        a: "With one workflow and one staff owner. The ChipSoft AI page has examples, a workload estimator and a free assessment request.",
      },
    ],
    related: ["web-software", "digital-marketing", "mobile-apps"],
  },
  {
    slug: "design-branding",
    name: "Design & Branding",
    short: "Design",
    icon: Palette,
    headline: "A brand that looks like you mean it.",
    description:
      "Identity, interface design and campaign artwork that give your business one recognisable look across your website, social pages, print and products.",
    outcome:
      "A consistent look and a set of files your team can use without redesigning every time.",
    offerings: [
      {
        title: "Identity",
        text: "Logo, colour, type and simple usage rules, delivered in the formats printers and platforms ask for.",
      },
      {
        title: "Interface design",
        text: "Screens for websites and apps that are easy to read, easy to tap and true to your brand.",
      },
      {
        title: "Campaign artwork",
        text: "Launch graphics, social templates and print pieces designed as one family.",
      },
    ],
    example: {
      kind: "Illustrative example",
      title: "One brand, three palettes",
      text: "The sample card on this page shows how a single layout changes character with a different brand colour. The business shown is fictional.",
    },
    faqs: [
      {
        q: "We already have a logo. Can you work with it?",
        a: "Yes. We can tidy and extend an existing identity rather than start again, and tell you honestly if a refresh would serve you better.",
      },
      {
        q: "What do we receive at the end?",
        a: "Editable source files, ready-to-use exports and a short guide showing how to apply them. The exact list is agreed before work starts.",
      },
    ],
    related: ["web-software", "digital-marketing", "nfc-solutions"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "Marketing",
    icon: Megaphone,
    headline: "Marketing you can measure in enquiries.",
    description:
      "Social media, paid campaigns and email, planned around one question: did it bring a real enquiry? We report what happened in plain numbers.",
    outcome: "A clear view of what you spent, what came back and what to try next.",
    offerings: [
      {
        title: "Social media",
        text: "A realistic posting plan, content in your voice and replies that reach the right person.",
      },
      {
        title: "Paid campaigns",
        text: "Small, tested campaigns with agreed budgets and a clear action for the visitor to take.",
      },
      {
        title: "Email and reporting",
        text: "Useful updates to people who asked for them, and a regular report of spend, leads and cost per lead.",
      },
    ],
    example: {
      kind: "Illustrative example",
      title: "USD 300 and 20 leads",
      text: "A fictional campaign that spends USD 300 and brings 20 enquiries costs USD 15 per lead. Try your own numbers in the calculator.",
    },
    faqs: [
      {
        q: "Can you guarantee results?",
        a: "No, and we would be cautious of anyone who does. We agree what to measure, start small and show you the real numbers.",
      },
      {
        q: "Do you need access to our accounts?",
        a: "We work in accounts that you own, with access you can remove at any time. Spending needs your approval.",
      },
    ],
    related: ["design-branding", "web-software", "ai-automation"],
  },
  {
    slug: "nfc-solutions",
    name: "NFC Solutions",
    short: "NFC",
    icon: Nfc,
    headline: "Share who you are with a tap.",
    description:
      "Smart cards, team profiles and interactive displays that open a digital profile when tapped with a phone, with a QR code for phones that cannot tap.",
    outcome:
      "Contact details that stay current, without reprinting cards when someone changes role.",
    offerings: [
      {
        title: "Smart cards",
        text: "Branded cards that open your profile, links and contact details on the other person's phone.",
      },
      {
        title: "Team profiles",
        text: "One consistent profile page per staff member, updated centrally when details change.",
      },
      {
        title: "Interactive displays",
        text: "Tap points for counters, stands and packaging that lead to a menu, catalogue or form.",
      },
    ],
    example: {
      kind: "ChipSoft project",
      title: "Chip Business Cards",
      text: "ChipSoft's own smart business card product. The card on this page is a screen mock-up, not NFC hardware.",
    },
    faqs: [
      {
        q: "Does the other person need an app?",
        a: "No. The card opens a web page in their browser. Phones without NFC can scan the QR code instead.",
      },
      {
        q: "What happens when someone's details change?",
        a: "The profile is updated online, so the same card keeps working.",
      },
    ],
    related: ["design-branding", "web-software", "mobile-apps"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export type Project = {
  id: "farmers-market-plus" | "gather" | "chip-business-cards";
  name: string;
  category: string;
  summary: string;
  detail: string;
  service: ServiceSlug;
  tint: "lagoon" | "iris" | "mango";
};

export const PROJECTS: Project[] = [
  {
    id: "farmers-market-plus",
    name: "Farmers Market Plus",
    category: "Marketplace · Web",
    summary: "Produce listings and buyer orders in one place.",
    detail:
      "A marketplace project that gives farmers a place to list produce and buyers a simple way to browse and order. The preview is illustrative; screenshots and results will be added once approved.",
    service: "web-software",
    tint: "mango",
  },
  {
    id: "gather",
    name: "Gather",
    category: "Events · Mobile",
    summary: "A mobile-first way to bring people together.",
    detail:
      "A mobile project built around events and community: finding what is on, saying you are coming and staying in the loop. The preview is illustrative; screenshots and results will be added once approved.",
    service: "mobile-apps",
    tint: "iris",
  },
  {
    id: "chip-business-cards",
    name: "Chip Business Cards",
    category: "Smart cards · NFC",
    summary: "A business card that opens your profile with a tap.",
    detail:
      "ChipSoft's smart business card product: tap the card on a phone to open a digital profile, with a QR code as a fallback. The preview is illustrative; product photos will be added once approved.",
    service: "nfc-solutions",
    tint: "lagoon",
  },
];
