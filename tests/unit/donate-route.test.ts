// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/donate/route";
import { recentGifts, stripeKey } from "@/lib/donations/stripe";

const PAY_PAGE = "https://checkout.stripe.com/c/pay/cs_test_123";
const gift = {
  program: "feed-the-homeless",
  amount: 25,
  frequency: "one-time",
  helping: "",
  name: "",
  email: true,
  phone: false,
};
const stripe = vi.fn();

async function give(changes: object = {}) {
  const body = new FormData();
  body.set("gift", JSON.stringify({ ...gift, ...changes }));
  const response = await POST(
    new NextRequest("http://localhost:3000/api/donate", { method: "POST", body })
  );
  return { status: response.status, to: new URL(response.headers.get("location")!) };
}
const sent = () => new URLSearchParams(stripe.mock.calls.at(-1)![1].body);

describe("POST /api/donate", () => {
  beforeEach(() => {
    vi.stubEnv("HABESHA_STRIPE_SECRET_KEY", "sk_test_example");
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubGlobal("fetch", stripe);
    vi.spyOn(console, "error").mockImplementation(() => {});
    stripe.mockReset().mockImplementation(async () => Response.json({ url: PAY_PAGE }));
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("opens Stripe's page for the exact amount, once", async () => {
    const { status, to } = await give({ amount: 32.55, name: " The Tesfaye family " });
    expect([status, to.href]).toEqual([303, PAY_PAGE]);
    const [url, options] = stripe.mock.calls[0]!;
    expect(url).toBe("https://api.stripe.com/v1/checkout/sessions");
    expect(options.headers.Authorization).toBe("Bearer sk_test_example");
    expect(Object.fromEntries(sent())).toMatchObject({
      mode: "payment",
      submit_type: "donate",
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": "3255",
      "line_items[0][price_data][product_data][name]": "Help someone eat today",
      "wallet_options[link][display]": "never",
      "excluded_payment_method_types[0]": "affirm", // no loans for donations
      "phone_number_collection[enabled]": "false",
      "payment_intent_data[metadata][program]": "feed-the-homeless",
      "payment_intent_data[description]": "Meals, from The Tesfaye family",
      "payment_intent_data[metadata][name]": "The Tesfaye family",
      "payment_intent_data[metadata][reports_by]": "email",
      success_url: "http://localhost:3000/thank-you?gift=one-time",
    });
    expect(sent().has("customer_email")).toBe(false);
    expect(sent().has("line_items[0][price_data][recurring][interval]")).toBe(false);
    // Names never go in a web address.
    expect(sent().get("cancel_url")).not.toContain("Tesfaye");
  });

  it("takes any amount every month, with who the donor wants to help", async () => {
    await give({
      program: "sponsor-vulnerable-families",
      amount: 10,
      frequency: "monthly",
      helping: "an elder",
    });
    expect(Object.fromEntries(sent())).toMatchObject({
      mode: "subscription",
      "line_items[0][price_data][recurring][interval]": "month",
      "line_items[0][price_data][product_data][name]": "Monthly gift: Sponsor a child or an elder",
      "line_items[0][price_data][unit_amount]": "1000",
      "subscription_data[description]": "Sponsor (monthly), for an elder",
      "subscription_data[metadata][program]": "sponsor-vulnerable-families",
      "subscription_data[metadata][helping]": "an elder",
    });
    expect([...sent().keys()].join()).not.toContain("payment_intent_data");
  });

  it("asks for a phone number only by phone, and fills in our email when they keep theirs", async () => {
    await give({ email: false, phone: true });
    expect(sent().get("phone_number_collection[enabled]")).toBe("true");
    expect(sent().get("customer_email")).toBe("donation@habeshaimpact.org");
    expect(sent().get("customer_creation")).toBe("always"); // where the number is kept
    expect(sent().get("success_url")).toBe(
      "http://localhost:3000/thank-you?gift=one-time&text=yes"
    );
    await give({ email: false, phone: false });
    expect(sent().get("phone_number_collection[enabled]")).toBe("false");
    expect(sent().get("payment_intent_data[metadata][reports_by]")).toBe("none");
  });

  it("takes gifts for the General Fund, filed with the older ones", async () => {
    expect((await give({ program: "", amount: 50 })).to.href).toBe(PAY_PAGE);
    expect(sent().get("payment_intent_data[metadata][program]")).toBe("where-needed-most");
    expect(sent().get("line_items[0][price_data][product_data][name]")).toBe("General Fund");
    expect(sent().get("payment_intent_data[description]")).toBe("General Fund");
  });

  it("files a dedication with the gift, and keeps it out of web addresses", async () => {
    await give({ program: "", name: "Hana", dedication: " Emama Almaz " });
    expect(sent().get("payment_intent_data[description]")).toBe(
      "General Fund, from Hana, in honor or memory of Emama Almaz"
    );
    expect(sent().get("payment_intent_data[metadata][dedication]")).toBe("Emama Almaz");
    expect(sent().get("cancel_url")).not.toContain("Almaz");
    await give(); // a form opened before dedications existed still works
    expect(sent().has("payment_intent_data[metadata][dedication]")).toBe(false);
  });

  it("never sends a changed or broken form to Stripe", async () => {
    for (const bad of [
      { amount: 9.99 },
      { amount: 100001 },
      { amount: "25" },
      { program: "something-else" },
      { frequency: "daily" },
      { helping: "a stranger" },
      { name: "x".repeat(81) },
      { dedication: "x".repeat(81) },
    ]) {
      const { status, to } = await give(bad);
      expect([status, to.pathname, to.searchParams.get("problem")]).toEqual([
        303,
        "/donate/give",
        "1",
      ]);
    }
    const empty = await POST(
      new NextRequest("http://localhost:3000/api/donate", { method: "POST", body: new FormData() })
    );
    expect(empty.status).toBe(303);
    expect(stripe).not.toHaveBeenCalled();
  });

  it("brings the donor back to the same gift when Stripe does not answer", async () => {
    for (const failure of [
      async () => Response.json({ error: { message: "No" } }, { status: 401 }),
      async () => Promise.reject(new Error("offline")),
    ]) {
      stripe.mockImplementationOnce(failure);
      const { status, to } = await give({ name: "Tesfaye" });
      expect([status, to.pathname]).toEqual([303, "/donate/give"]);
      expect(Object.fromEntries(to.searchParams)).toEqual({
        project: "feed-the-homeless",
        amount: "25",
        frequency: "one-time",
        problem: "1",
      });
    }
  });

  it("never uses a practice key on the public site", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(stripeKey()).toBeUndefined();
    expect((await give()).to.searchParams.get("problem")).toBe("1");
    expect(stripe).not.toHaveBeenCalled();
    vi.stubEnv("HABESHA_STRIPE_SECRET_KEY", "rk_live_example");
    expect(stripeKey()).toBe("rk_live_example");
  });

  it("lists a project's newest gifts, by name or as Anonymous, without the refunded ones", async () => {
    const once = (id: string, created: number, name?: string, amount_refunded = 0) => ({
      id,
      created,
      amount: 5000,
      metadata: { name },
      latest_charge: { amount_refunded },
    });
    stripe.mockImplementation(async (url: string) =>
      Response.json({
        data: url.includes("/subscriptions/")
          ? [
              {
                id: "monthly",
                created: 2,
                metadata: { name: "Selam" },
                items: { data: [{ price: { unit_amount: 1000 } }] },
              },
            ]
          : [once("new", 3), once("back", 4, "Refunded", 5000), once("old", 1, "Abebe", 2000)],
      })
    );
    expect(await recentGifts("feed-the-homeless")).toEqual([
      { id: "new", name: "Anonymous", amount: 50, monthly: false },
      { id: "monthly", name: "Selam", amount: 10, monthly: true },
      { id: "old", name: "Abebe", amount: 30, monthly: false },
    ]);
    const searches = stripe.mock.calls.map(([url]) => new URL(url).searchParams.get("query"));
    expect(searches).toEqual([
      "status:'succeeded' AND metadata['program']:'feed-the-homeless'",
      "status:'active' AND metadata['program']:'feed-the-homeless'",
    ]);
  });

  it("leaves the list empty when Stripe does not answer, so the page still opens", async () => {
    stripe.mockImplementation(async () => Response.json({}, { status: 500 }));
    expect(await recentGifts("feed-the-homeless")).toEqual([]);
    vi.stubEnv("HABESHA_STRIPE_SECRET_KEY", "");
    stripe.mockClear();
    expect(await recentGifts("feed-the-homeless")).toEqual([]);
    expect(stripe).not.toHaveBeenCalled();
  });
});
