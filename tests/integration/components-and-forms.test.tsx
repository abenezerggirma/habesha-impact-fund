import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GiftForm } from "@/components/donations/gift-form";
import { ImpactProcessFlow } from "@/components/home/impact-process-flow";
import { DocumentaryPlayer } from "@/components/media/documentary-player";
import { ContactForm } from "@/components/shared/contact-form";
import { projects } from "@/content/projects";

describe("GiftForm", () => {
  it("updates amount, frequency, and program designation on the primary action", async () => {
    const user = userEvent.setup();
    render(<GiftForm projects={projects} />);

    expect(
      screen.getByRole("link", { name: /Arrange \$100 Gift by Email/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "$50" }));
    await user.click(screen.getByRole("radio", { name: /Monthly/i }));
    await user.selectOptions(
      screen.getByLabelText("Program Designation"),
      "shelter-elders-and-poor"
    );

    const link = screen.getByRole("link", { name: /Arrange \$50\/month Gift by Email/i });
    expect(link).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:donation@habeshaimpact.org")
    );
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain(
      "Sheltering Elders & the Poor"
    );
  });

  it("validates custom amounts under $5 and focuses the input", async () => {
    const user = userEvent.setup();
    render(<GiftForm projects={projects} />);

    await user.click(screen.getByRole("radio", { name: "Other" }));
    await user.type(screen.getByLabelText("Your amount"), "3");
    await user.click(screen.getByRole("button", { name: "Donate" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Enter an amount of $5 or more.");
    expect(screen.getByLabelText("Your amount")).toHaveFocus();
  });

  it("shows validation error on Enter key with small custom amount", async () => {
    const user = userEvent.setup();
    render(<GiftForm projects={projects} />);

    await user.click(screen.getByRole("radio", { name: "Other" }));
    await user.type(screen.getByLabelText("Your amount"), "2{Enter}");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter an amount of $5 or more.");
  });

  it("supports locked program designation on dedicated program pages", () => {
    render(
      <GiftForm
        projects={projects}
        initialProject="sponsor-vulnerable-families"
        initialFrequency="monthly"
        lockedProject
      />
    );
    expect(screen.queryByLabelText("Program Designation")).not.toBeInTheDocument();
    expect(
      screen.getByText("Sponsoring Children, Elders & Widowed Mothers")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Arrange \$75\/month Gift by Email/i })
    ).toBeInTheDocument();
  });

  it("links directly to hosted checkout when a project donateUrl is configured", () => {
    const withCheckout = projects.map((p) =>
      p.slug === "feed-the-homeless"
        ? { ...p, donateUrl: "https://pay.example.org/feed" }
        : p
    );
    render(
      <GiftForm
        projects={withCheckout}
        initialProject="feed-the-homeless"
        initialAmount={100}
      />
    );
    expect(screen.getByRole("link", { name: /Donate \$100/i })).toHaveAttribute(
      "href",
      "https://pay.example.org/feed?amount=100&program=feed-the-homeless"
    );
  });
});

describe("ContactForm", () => {
  afterEach(() => vi.unstubAllGlobals());

  const fillAndSubmit = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.type(screen.getByLabelText("Your name"), "Selam Tesfaye");
    await user.type(screen.getByLabelText("Your email"), "selam@example.org");
    await user.type(screen.getByLabelText("Subject"), "Corporate match inquiry");
    await user.type(
      screen.getByLabelText("Message"),
      "Could you please share your IRS determination letter for Benevity?"
    );
    await user.click(screen.getByRole("button", { name: /Send message/i }));
  };

  it("flags all missing required fields and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /Send message/i }));
    expect(screen.getAllByRole("alert")).toHaveLength(4);
    expect(screen.getByLabelText("Your name")).toHaveFocus();
  });

  it("displays confirmation when server delivery succeeds", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ delivered: true }, { status: 200 }))
    );
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillAndSubmit(user);
    expect(await screen.findByRole("status")).toHaveTextContent(/Message sent/i);
  });

  it("offers pre-filled email fallback when automated mail relay is unconfigured", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(Response.json({ code: "PROVIDER_NOT_CONFIGURED" }, { status: 503 }))
    );
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillAndSubmit(user);
    expect(await screen.findByText(/hasn’t been sent yet/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open the email/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:info@habeshaimpact\.org\?subject=Corporate%20match%20inquiry/)
    );
  });
});

describe("DocumentaryPlayer", () => {
  it("renders preview with privacy note and activates full audio video player on click", async () => {
    const user = userEvent.setup();
    const sponsorshipVideo = projects[2]!.video;
    render(<DocumentaryPlayer video={sponsorshipVideo} />);

    expect(screen.getByText(/Privacy & Safety Protection/i)).toBeInTheDocument();
    const watchBtn = screen.getByRole("button", { name: /Play field documentary/i });
    await user.click(watchBtn);

    const activeVideo = document.querySelector("video[controls]");
    expect(activeVideo).not.toBeNull();
    expect(activeVideo?.getAttribute("src")).toBe("/media/videos/sponsorship-full.mp4");
  });
});

describe("ImpactProcessFlow", () => {
  it("switches visual pipeline stages and gift amounts interactively across programs", async () => {
    const user = userEvent.setup();
    render(<ImpactProcessFlow />);

    expect(screen.getByText("Empty Plates Filled Today")).toBeInTheDocument();
    expect(screen.getByText("$100 given = $100 in Ethiopia")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Rebuild Elder Roofs/i }));
    expect(screen.getByText("An Elder Safe From the Rain")).toBeInTheDocument();
    expect(screen.getByText("$250 given = $250 in Ethiopia")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Stop Family Eviction/i }));
    expect(screen.getByText("A Family Kept Off the Street")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "$150/mo" }));
    expect(screen.getByText("$150/mo given = $150/mo in Ethiopia")).toBeInTheDocument();
  });
});
