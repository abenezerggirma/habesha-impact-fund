import { organization } from "@/content/organization";
import { giftPath } from "@/lib/donations";
import type { GiftRequest, Project } from "@/types";

/**
 * Server only. It has its own name so that a Stripe key for another project can never be used here.
 * A practice key never runs on the public site: donors would think they had given.
 */
export function stripeKey(): string | undefined {
  const key = process.env.HABESHA_STRIPE_SECRET_KEY?.trim();
  if (key?.includes("_test_") && process.env.VERCEL_ENV === "production") return undefined;
  return key || undefined;
}

const stripeHeaders = () => ({
  Authorization: `Bearer ${stripeKey()}`,
  "Stripe-Version": "2026-12-16.endive",
});

/** Loans, and two ways to pay that only add clutter for donors in the U.S. */
const NOT_FOR_DONATIONS = ["affirm", "afterpay_clearpay", "crypto", "klarna", "wechat_pay"];

/** Opens a Stripe payment page for one gift and returns its address. */
export async function createCheckout(
  gift: GiftRequest,
  project: Project | undefined,
  origin: string
): Promise<string> {
  const monthly = gift.frequency === "monthly";
  const title = project?.title ?? "General Fund";
  // Shown next to the payment in Stripe, so each project's gifts can be told apart.
  const about = monthly ? "subscription_data" : "payment_intent_data";
  const reportsBy = [gift.email && "email", gift.phone && "phone"].filter(Boolean).join(" and ");

  const params = new URLSearchParams({
    mode: monthly ? "subscription" : "payment",
    submit_type: "donate",
    success_url: `${origin}/thank-you?gift=${gift.frequency}${gift.phone ? "&text=yes" : ""}`,
    cancel_url: `${origin}${giftPath(gift)}`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(Math.round(gift.amount * 100)),
    // Stripe writes "Subscribe to" in front of a monthly gift's name.
    "line_items[0][price_data][product_data][name]": monthly ? `Monthly gift: ${title}` : title,
    // Link's "save my information" box comes ticked and blocks a gift that has no phone number.
    "wallet_options[link][display]": "never",
    "phone_number_collection[enabled]": String(gift.phone),
    ...Object.fromEntries(
      NOT_FOR_DONATIONS.map((type, i) => [`excluded_payment_method_types[${i}]`, type])
    ),
    // Starts with the project's short name, so searching "Sponsor" in Stripe finds only those gifts.
    [`${about}[description]`]: [
      `${project?.shortTitle ?? title}${monthly ? " (monthly)" : ""}`,
      gift.helping && `for ${gift.helping}`,
      gift.name && `from ${gift.name}`,
      gift.dedication && `in honor or memory of ${gift.dedication}`,
    ]
      .filter(Boolean)
      .join(", "),
    // "where-needed-most" was the General Fund's first name. Keeping it holds old and new gifts together.
    [`${about}[metadata][program]`]: project?.slug ?? "where-needed-most",
    [`${about}[metadata][reports_by]`]: reportsBy || "none",
  });
  if (monthly) params.set("line_items[0][price_data][recurring][interval]", "month");
  // Keeps a one-time donor's phone number under Customers. Monthly donors always get a record there.
  if (gift.phone && !monthly) params.set("customer_creation", "always");
  if (gift.helping) params.set(`${about}[metadata][helping]`, gift.helping);
  if (gift.name) params.set(`${about}[metadata][name]`, gift.name);
  if (gift.dedication) params.set(`${about}[metadata][dedication]`, gift.dedication);
  // Stripe always needs an email, so ours fills the box when donors keep theirs.
  if (!gift.email) params.set("customer_email", organization.donationEmail);

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { ...stripeHeaders(), "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
    signal: AbortSignal.timeout(10_000),
  });
  const result = await response.json();
  if (!response.ok || !result.url) {
    throw new Error(`Stripe ${response.status}: ${result.error?.message ?? "no payment page"}`);
  }
  return result.url;
}

export interface DonorGift {
  id: string;
  name: string;
  amount: number;
  monthly: boolean;
}

async function searchGifts(kind: string, status: string, program: string, expand = "") {
  const search = new URLSearchParams({
    query: `status:'${status}' AND metadata['program']:'${program}'`,
    limit: "20",
    ...(expand && { "expand[]": expand }),
  });
  const response = await fetch(`https://api.stripe.com/v1/${kind}/search?${search}`, {
    headers: stripeHeaders(),
    signal: AbortSignal.timeout(10_000),
    next: { revalidate: 300 }, // asks Stripe again after 5 minutes, however many people visit
  });
  if (!response.ok) throw new Error(`Stripe ${response.status}`);
  return (await response.json()).data;
}

/**
 * The newest gifts to one project, shown on its page. To hide a name, change it under Metadata in Stripe.
 * shortcut: a monthly donor leaves the list when they stop; read paid invoices if they should stay.
 */
export async function recentGifts(program: string): Promise<DonorGift[]> {
  if (!stripeKey()) return [];
  try {
    const [once, monthly] = await Promise.all([
      searchGifts("payment_intents", "succeeded", program, "data.latest_charge"),
      searchGifts("subscriptions", "active", program),
    ]);
    return [...once, ...monthly]
      .sort((a, b) => b.created - a.created)
      .map((gift) => ({
        id: gift.id,
        name: gift.metadata.name?.trim() || "Anonymous",
        amount: gift.items
          ? gift.items.data[0].price.unit_amount / 100
          : (gift.amount - (gift.latest_charge?.amount_refunded ?? 0)) / 100,
        monthly: Boolean(gift.items),
      }))
      .filter((gift) => gift.amount > 0)
      .slice(0, 10);
  } catch (error) {
    console.error("Recent gifts did not load:", error instanceof Error ? error.message : error);
    return [];
  }
}
