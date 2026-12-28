import { NextRequest, NextResponse } from "next/server";
import { getProject } from "@/content/projects";
import { giftPath } from "@/lib/donations";
import { createCheckout, stripeKey } from "@/lib/donations/stripe";
import { GiftRequestSchema } from "@/lib/validation/schemas";
import type { GiftRequest } from "@/types";

async function readGift(request: NextRequest): Promise<GiftRequest | null> {
  try {
    const form = await request.formData();
    return GiftRequestSchema.parse(JSON.parse(String(form.get("gift"))));
  } catch {
    return null;
  }
}

// shortcut: no limit per visitor, since a whole event can share one wifi; add one if Stripe reports card testing.
export async function POST(request: NextRequest) {
  const { origin } = request.nextUrl;
  const gift = await readGift(request);
  const project = gift ? getProject(gift.program) : undefined;
  if (!gift || (gift.program && !project)) {
    return NextResponse.redirect(`${origin}/donate/give?problem=1#give`, 303);
  }

  try {
    if (!stripeKey()) throw new Error("No Stripe key for this site");
    return NextResponse.redirect(await createCheckout(gift, project, origin), 303);
  } catch (error) {
    console.error("Payment page did not open:", error instanceof Error ? error.message : error);
    return NextResponse.redirect(`${origin}${giftPath(gift, true)}`, 303);
  }
}
