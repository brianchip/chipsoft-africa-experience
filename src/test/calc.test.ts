import { describe, expect, it } from "vitest";

import { briefSchema, buildBriefText, mailtoUrl, whatsappUrl } from "@/lib/brief";
import { costPerLead, dailyWorkloadHours, formatHours, monthlyWorkloadHours } from "@/lib/calc";

describe("enquiry workload estimate", () => {
  it("gives 36.7 hours a month and 1.7 hours a day for 25 enquiries × 4 minutes × 22 days", () => {
    expect(formatHours(monthlyWorkloadHours(25, 4, 22))).toBe("36.7");
    expect(formatHours(dailyWorkloadHours(25, 4))).toBe("1.7");
  });

  it("gives 0 hours for zero enquiries", () => {
    expect(monthlyWorkloadHours(0, 4, 22)).toBe(0);
    expect(dailyWorkloadHours(0, 4)).toBe(0);
  });
});

describe("cost per lead", () => {
  it("divides ad spend by the number of leads", () => {
    expect(costPerLead(500, 25)).toEqual({ ok: true, value: 20 });
  });

  it("shows guidance instead of infinity for zero or invalid leads", () => {
    for (const leads of [0, -3, Number.NaN]) {
      const result = costPerLead(500, leads);
      expect(result.ok).toBe(false);
    }
  });
});

describe("project brief", () => {
  it("requires a name of at most 80 characters and a challenge of at most 900", () => {
    expect(briefSchema.safeParse({ name: "", message: "Hi" }).success).toBe(false);
    expect(briefSchema.safeParse({ name: "A".repeat(81), message: "Hi" }).success).toBe(false);
    expect(briefSchema.safeParse({ name: "Rudo", message: "" }).success).toBe(false);
    expect(briefSchema.safeParse({ name: "Rudo", message: "A".repeat(901) }).success).toBe(false);
    expect(briefSchema.safeParse({ name: "Rudo", message: "A".repeat(900) }).success).toBe(true);
  });

  it("puts the name, interest, notes and estimate into an encoded email and WhatsApp message", () => {
    const input = {
      variant: "ai" as const,
      name: "Rudo",
      interest: "AI Sales Agent",
      message: "We get too many price questions & calls.",
      context: "25 enquiries/day",
    };
    const text = buildBriefText(input);
    expect(text).toContain("Name: Rudo");
    expect(text).toContain("Interest: AI Sales Agent");
    expect(text).toContain("25 enquiries/day");

    const wa = new URL(whatsappUrl(input));
    expect(wa.origin + wa.pathname).toBe("https://wa.me/263773133833");
    expect(wa.searchParams.get("text")).toBe(text);

    const mail = mailtoUrl(input);
    expect(mail.startsWith("mailto:brianchip@live.com?subject=")).toBe(true);
    expect(mail).not.toContain(" ");
    expect(decodeURIComponent(mail.split("&body=")[1] ?? "")).toBe(text);
  });
});
