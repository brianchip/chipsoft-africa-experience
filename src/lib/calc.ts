/** Current enquiry workload in hours per month: enquiries/day × minutes/enquiry × working days ÷ 60. */
export function monthlyWorkloadHours(
  enquiriesPerDay: number,
  minutesPerEnquiry: number,
  workingDays: number,
): number {
  return (enquiriesPerDay * minutesPerEnquiry * workingDays) / 60;
}

/** Current enquiry workload in hours per working day. */
export function dailyWorkloadHours(enquiriesPerDay: number, minutesPerEnquiry: number): number {
  return (enquiriesPerDay * minutesPerEnquiry) / 60;
}

export type CostPerLead = { ok: true; value: number } | { ok: false; guidance: string };

/** Ad spend ÷ number of leads. Zero or invalid leads return guidance, never infinity. */
export function costPerLead(spend: number, leads: number): CostPerLead {
  if (!Number.isFinite(spend) || spend < 0) {
    return { ok: false, guidance: "Enter your ad spend as a number of zero or more." };
  }
  if (!Number.isFinite(leads) || leads <= 0) {
    return {
      ok: false,
      guidance: "Enter at least 1 lead. With no leads there is no cost per lead to show yet.",
    };
  }
  return { ok: true, value: spend / leads };
}

export function formatHours(hours: number): string {
  return hours.toFixed(1);
}
