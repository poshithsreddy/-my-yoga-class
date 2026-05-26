// ─────────────────────────────────────────────────────────────────────────────
// PayPal REST API helpers — server-side only
// Never import this file in client components
// ─────────────────────────────────────────────────────────────────────────────

const PAYPAL_BASE =
  process.env.NODE_ENV === "production"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

/** Exchange client credentials for a short-lived access token */
export async function getPayPalAccessToken(): Promise<string> {
  const credentials = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description ?? "PayPal auth failed");
  return data.access_token as string;
}

export const PAYPAL_BASE_URL = PAYPAL_BASE;

// ─────────────────────────────────────────────────────────────────────────────
// Session pack definitions
// ─────────────────────────────────────────────────────────────────────────────
export const PACKS = {
  single: {
    name: "Single Session",
    tagline: "Pay As You Go",
    price: 35,
    sessions: 1,
    perSession: 35,
    saving: null as null,
    validWeeks: null as null,
    includes: [
      "1 × 60-min live Zoom session",
      "Pre-session intake form",
      "Email recap + practice notes",
      "Book any available time slot",
      "Upgrade to a bundle anytime",
    ],
  },
  spark: {
    name: "Spark Pack",
    tagline: "Starter Bundle",
    price: 120,
    sessions: 4,
    perSession: 30,
    saving: 14,
    validWeeks: 6,
    includes: [
      "4 × 60-min live Zoom sessions",
      "Pre-session intake form",
      "Email recaps after every session",
      "Flexible reschedule (48hr notice)",
      "Valid for 6 weeks from purchase",
    ],
  },
  flow: {
    name: "Flow Pack",
    tagline: "Most Popular",
    price: 200,
    sessions: 8,
    perSession: 25,
    saving: 29,
    validWeeks: 10,
    includes: [
      "8 × 60-min live Zoom sessions",
      "Personalised 8-week program",
      "WhatsApp support between sessions",
      "Progress check-in at session 4",
      "Session recording on request",
      "Valid for 10 weeks from purchase",
    ],
  },
  transform: {
    name: "Transform Pack",
    tagline: "Best Value",
    price: 264,
    sessions: 12,
    perSession: 22,
    saving: 37,
    validWeeks: 14,
    includes: [
      "12 × 60-min live Zoom sessions",
      "Full wellness assessment call",
      "Custom PDF pose guide + program",
      "Unlimited messaging support",
      "1 free reschedule included",
      "$20 referral credit per friend",
      "Valid for 14 weeks from purchase",
    ],
  },
} as const;

export type PackKey = keyof typeof PACKS;
