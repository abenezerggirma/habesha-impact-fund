import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GiftForm } from "@/components/donations/gift-form";
import { ImpactProcessFlow } from "@/components/home/impact-process-flow";
import { DocumentaryPlayer } from "@/components/media/documentary-player";
import { ProgramCard } from "@/components/projects/program-card";
import { ContactForm } from "@/components/shared/contact-form";
import { getProject, projects } from "@/content/projects";

describe("GiftForm", () => {
  it("gives to the General Fund when no project is named", () => {
    render(<GiftForm />);
    expect(screen.getByRole("group", { name: "Give once, or every month?" })).toBeVisible();
    for (const name of ["$25", "$100", "$500", "$1,000", "Other"]) {
      expect(screen.getByRole("radio", { name })).toBeInTheDocument();
    }
    expect(screen.getByRole("radio", { name: "$100" })).toBeChecked();
    expect(gift()).toMatchObject({ program: "", amount: 100, frequency: "one-time" });
    const link = screen.getByRole("link", { name: "Email us to give $100" });
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain("for: General Fund.");
  });

  it("lets a General Fund donor name a cause, and never changes the amount they picked", async () => {
    const user = userEvent.setup();
    render(<GiftForm causes={projects} canPayOnline inSteps />);
    const cause = screen.getByLabelText("How should we use your gift?");
    expect(cause).toHaveDisplayValue("General Fund");
    await user.click(screen.getByRole("radio", { name: "$500" }));

    for (const { slug } of projects) {
      await user.selectOptions(cause, slug);
      expect(gift()).toMatchObject({ program: slug, amount: 500, frequency: "one-time" });
      expect(screen.getByRole("radio", { name: "$500" })).toBeChecked();
    }
    await user.selectOptions(cause, "feed-the-homeless");
    expect(screen.getByText("Feeds 400 people a hot meal.")).toBeInTheDocument();
    // Sponsor's plans don't fit $500, so the note must not promise one of them.
    await user.selectOptions(cause, "sponsor-vulnerable-families");
    expect(screen.queryByText(/for a whole year/)).not.toBeInTheDocument();

    expect(screen.getByText("Step 2: pay $500 once on Stripe’s secure page.")).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Every month" }));
    expect(
      screen.getByText("Step 2: pay $500 every month on Stripe’s secure page.")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue to checkout" })).toBeInTheDocument();
    await user.selectOptions(cause, "");
    expect(gift()).toMatchObject({ program: "", amount: 500, frequency: "monthly" });
  });

  it("keeps a sponsor's own amount when they come back from Stripe", () => {
    for (const [amount, frequency] of [
      [500, "one-time"],
      [10, "one-time"], // the $10 plan is monthly, so this one is not it
      [25, "monthly"],
    ] as const) {
      render(
        <GiftForm
          project={getProject("sponsor-vulnerable-families")}
          initialAmount={amount}
          initialFrequency={frequency}
        />
      );
      expect(gift()).toMatchObject({ amount, frequency });
      cleanup();
    }
  });

  it("takes a dedication", async () => {
    const user = userEvent.setup();
    render(<GiftForm />);
    const box = screen.getByLabelText("In honor or in memory of");
    expect(box).not.toBeVisible();
    await user.click(screen.getByText("Dedicate this gift"));
    await user.type(box, "Emama Almaz");
    expect(gift()).toMatchObject({ dedication: "Emama Almaz" });
    const link = screen.getByRole("link", { name: /Email us to give/ });
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain(
      "In honor or in memory of: Emama Almaz."
    );
  });

  it("asks each project's own question, and suggests a smaller amount for every month", async () => {
    const user = userEvent.setup();
    for (const [slug, question, once, monthly, note] of [
      [undefined, "Give once, or every month?", "$100", "$25", /^Can help a child or an elder/],
      ["feed-the-homeless", "Give meals once, or every month?", "$50", "$25", /240 meals a year\./],
      [
        "shelter-elders-and-poor",
        "Help fix one home, or one every month?",
        "$250",
        "$150",
        /Helps with a mobile home\./,
      ],
      [
        "help-mothers-start-a-business",
        "Back one mother, or one every month?",
        "$200",
        "$150",
        /Helps a mother start tailoring or street selling\./,
      ],
    ] as const) {
      render(<GiftForm project={slug && getProject(slug)} />);
      expect(screen.getByRole("group", { name: question })).toBeVisible();
      expect(screen.getByRole("radio", { name: "Just once" })).toBeChecked();
      expect(screen.getByRole("radio", { name: once })).toBeChecked();
      await user.click(screen.getByRole("radio", { name: "Every month" }));
      expect(screen.getByRole("radio", { name: monthly })).toBeChecked();
      expect(screen.getByText(note)).toBeInTheDocument();
      cleanup();
    }
  });

  it("never overrides the amount a donor picks", async () => {
    const user = userEvent.setup();
    render(<GiftForm project={getProject("shelter-elders-and-poor")} />);
    await user.click(screen.getByRole("radio", { name: "$500" }));
    await user.click(screen.getByRole("radio", { name: "Every month" }));
    const link = screen.getByRole("link", { name: "Email us to give $500/month" });
    expect(link).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:donation@habeshaimpact.org")
    );
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain(
      "Shelter a mother, an elder or a family"
    );
  });

  it("validates custom amounts under $10 and focuses the input", async () => {
    const user = userEvent.setup();
    render(<GiftForm project={getProject("feed-the-homeless")} />);

    await user.click(screen.getByRole("radio", { name: "Other" }));
    await user.type(screen.getByLabelText("Your amount"), "3");
    await user.click(screen.getByRole("button", { name: "Donate" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Enter an amount of $10 or more.");
    expect(screen.getByLabelText("Your amount")).toHaveFocus();
  });

  it("shows validation error on Enter key with small custom amount", async () => {
    const user = userEvent.setup();
    render(<GiftForm project={getProject("feed-the-homeless")} />);

    await user.click(screen.getByRole("radio", { name: "Other" }));
    await user.type(screen.getByLabelText("Your amount"), "2{Enter}");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter an amount of $10 or more.");
  });

  it("offers a sponsor two choices only: $10 every month, or $120 once", async () => {
    const user = userEvent.setup();
    render(
      <GiftForm project={getProject("sponsor-vulnerable-families")} initialFrequency="monthly" />
    );
    const amounts = within(screen.getByRole("group", { name: "Every month, or a year at once?" }));
    expect(amounts.getAllByRole("radio")).toHaveLength(2);
    expect(screen.getByRole("radio", { name: "$10 every month" })).toBeChecked();

    await user.click(screen.getByRole("radio", { name: "$120 once, for a year" }));
    const link = screen.getByRole("link", { name: "Email us to give $120" });
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain("one-time tax-deductible");
    expect(screen.getByText(/Helps one person for a whole year/)).toBeInTheDocument();
  });

  it("asks every donor for a name, which they can leave out or make anonymous", async () => {
    const user = userEvent.setup();
    render(<GiftForm project={getProject("feed-the-homeless")} />);
    const email = () =>
      decodeURIComponent(screen.getByRole("link", { name: /Email us/ }).getAttribute("href")!);
    const name = screen.getByLabelText("Your name");
    expect(email()).not.toContain("Name on this gift");
    await user.type(name, "The Tesfaye family");
    expect(email()).toContain("Name on this gift: The Tesfaye family.");

    const anonymous = screen.getByRole("checkbox", { name: "Give anonymously" });
    await user.click(anonymous);
    expect(name).toBeDisabled();
    expect(name).toHaveValue("");
    expect(email()).toContain("Name on this gift: Anonymous.");
    expect(email()).not.toContain("Tesfaye");
    await user.click(anonymous); // changed their mind
    expect(name).toHaveValue("The Tesfaye family");
  });

  it("says what the exact amount does, including amounts between the presets", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<GiftForm project={getProject("feed-the-homeless")} />);
    expect(screen.getByText("Feeds 40 people a hot meal.")).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Other" }));
    await user.type(screen.getByLabelText("Your amount"), "250");
    expect(screen.getByText("Feeds 200 people a hot meal.")).toBeInTheDocument();
    unmount();

    // Below the lowest tier, never promise what that tier does.
    render(<GiftForm project={getProject("shelter-elders-and-poor")} initialAmount={25} />);
    expect(screen.getByText("Every gift goes toward a safe home.")).toBeInTheDocument();
  });

  it("tells email donors when they will hear back", () => {
    render(<GiftForm project={getProject("feed-the-homeless")} />);
    expect(screen.getByText(/reply\s+within 2 days/i)).toBeInTheDocument();
  });

  it("keeps the choice of who to sponsor tucked away, and only for Sponsor", async () => {
    const user = userEvent.setup();
    render(<GiftForm project={getProject("sponsor-vulnerable-families")} />);
    const email = () =>
      decodeURIComponent(
        screen.getByRole("link", { name: /Email us to give/ }).getAttribute("href")!
      );
    expect(screen.getByText("An elder")).not.toBeVisible();
    expect(email()).not.toContain("I would like to help");

    await user.click(screen.getByText("Choose who you help"));
    expect(screen.getByRole("radio", { name: "Whoever needs it most" })).toBeChecked();
    await user.click(screen.getByRole("radio", { name: "An elder" }));
    expect(screen.getByText("Helps an elder every month.")).toBeInTheDocument();
    expect(email()).toContain("I would like to help an elder.");

    cleanup();
    render(<GiftForm project={getProject("feed-the-homeless")} />);
    expect(screen.queryByText("Choose who you help")).not.toBeInTheDocument();
  });

  /** What the form would send to /api/donate. */
  const gift = () =>
    JSON.parse(document.querySelector<HTMLInputElement>('input[name="gift"]')!.value);

  it("lets online donors choose how they get their receipt and reports", async () => {
    const user = userEvent.setup();
    render(<GiftForm project={getProject("sponsor-vulnerable-families")} canPayOnline />);
    const choices = { name: "Send my receipt and show me how my gift helped" };
    const howToStop = /To stop any time, write to donation@habeshaimpact.org/;
    expect(screen.getByRole("group", choices)).toBeInTheDocument(); // opens on monthly
    expect(screen.queryByText(howToStop)).not.toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "No thanks" }));
    expect(screen.getByText(howToStop)).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "By email" }));

    await user.click(screen.getByRole("radio", { name: /\$120/ }));
    const byEmail = screen.getByRole("checkbox", { name: "By email" });
    const byPhone = screen.getByRole("checkbox", { name: "By phone" });
    expect(gift()).toMatchObject({ email: true, phone: false });

    await user.click(byPhone); // both
    expect(screen.getByText("Add your number on the next page.")).toBeInTheDocument();
    expect(gift()).toMatchObject({ email: true, phone: true });

    await user.click(byEmail); // phone only
    expect(gift()).toMatchObject({ email: false, phone: true });

    const noThanks = screen.getByRole("checkbox", { name: "No thanks" });
    expect(noThanks).not.toBeChecked();
    await user.click(byPhone); // neither is the same as "No thanks"
    expect(noThanks).toBeChecked();

    await user.click(byEmail);
    expect(noThanks).not.toBeChecked();
    await user.click(noThanks); // clears the others
    expect(screen.queryByText(howToStop)).not.toBeInTheDocument();
    expect(gift()).toMatchObject({ email: false, phone: false });
  });

  it("takes any gift online, with no email box, once the site can take payments", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/donate/give?project=feed-the-homeless");
    const { container } = render(
      <GiftForm project={getProject("feed-the-homeless")} canPayOnline />
    );
    const form = container.querySelector("form")!;
    expect(form).toHaveAttribute("action", "/api/donate");
    expect(form.method).toBe("post");

    await user.type(screen.getByLabelText("Your name"), "The Tesfaye family");
    await user.click(screen.getByRole("radio", { name: "Every month" }));
    await user.click(screen.getByRole("radio", { name: "Other" }));
    await user.type(screen.getByLabelText("Your amount"), "37.5");
    expect(screen.getByRole("button", { name: "Donate $37.50/month" })).toHaveAttribute(
      "type",
      "submit"
    );
    expect(gift()).toEqual({
      program: "feed-the-homeless",
      amount: 37.5,
      frequency: "monthly",
      helping: "",
      name: "The Tesfaye family",
      dedication: "",
      email: true,
      phone: false,
    });

    // Going back from Stripe finds this gift still filled in, with no name in the address.
    fireEvent.submit(form);
    expect(window.location.pathname + window.location.search).toBe(
      "/donate/give?project=feed-the-homeless&amount=37.5&frequency=monthly"
    );

    // Donors know before they give that their name will be public.
    expect(screen.getByText(/show your name and gift on the project’s page/)).toBeInTheDocument();
    cleanup();
    render(<GiftForm canPayOnline />);
    expect(screen.queryByText(/on the project’s page/)).not.toBeInTheDocument(); // it has no page
    await user.click(screen.getByRole("checkbox", { name: "Give anonymously" }));
    expect(screen.getByText(/Your card will still ask for a name/)).toBeInTheDocument();
    expect(gift()).toMatchObject({ program: "", name: "Anonymous" });
    expect(screen.queryByText(/Email us to give/)).not.toBeInTheDocument();
    expect(screen.queryByText(/This opens an email/)).not.toBeInTheDocument();
  });
});

describe("ContactForm", () => {
  afterEach(() => vi.unstubAllGlobals());

  const fillAndSubmit = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.type(screen.getByLabelText("Your name"), "Selam Tesfaye");
    await user.type(screen.getByLabelText("Your email"), "selam@example.org");
    await user.selectOptions(
      screen.getByLabelText("What is it about?"),
      "Employer matching or bank transfer"
    );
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
    expect(screen.getAllByRole("alert")).toHaveLength(3);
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
      vi.fn().mockResolvedValue(Response.json({ code: "PROVIDER_NOT_CONFIGURED" }, { status: 503 }))
    );
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillAndSubmit(user);
    expect(await screen.findByText(/hasn’t been sent yet/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open the email/i })).toHaveAttribute(
      "href",
      expect.stringMatching(
        /^mailto:donation@habeshaimpact\.org\?subject=Employer%20matching%20or%20bank%20transfer%20%E2%80%94%20Selam%20Tesfaye&/
      )
    );
  });
});

describe("DocumentaryPlayer", () => {
  it("shows a preview and plays the full film on click", async () => {
    const user = userEvent.setup();
    const sponsorshipVideo = getProject("sponsor-vulnerable-families")!.video!;
    render(<DocumentaryPlayer video={sponsorshipVideo} />);

    const watchBtn = screen.getByRole("button", { name: /^Watch: / });
    await user.click(watchBtn);

    const activeVideo = document.querySelector("video[controls]");
    expect(activeVideo).not.toBeNull();
    expect(activeVideo?.getAttribute("src")).toBe("/media/videos/sponsorship-full.mp4");
  });
});

describe("ImpactProcessFlow", () => {
  it("shows what each program and amount does, with one plate per person", async () => {
    const user = userEvent.setup();
    const { container } = render(<ImpactProcessFlow />);
    const drawn = (what: string) => container.querySelectorAll(`[data-gift="${what}"]`).length;

    expect(screen.getByText("Feeds 40 people")).toBeInTheDocument();
    expect(drawn("plate")).toBe(40);
    await user.click(screen.getByRole("button", { name: "$100" }));
    expect(screen.getByText("Feeds 80 people")).toBeInTheDocument();
    expect(drawn("plate")).toBe(80);
    expect(
      screen.getByRole("heading", { name: "You see the lives you touched" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("group", { name: "Choose the cause you want to donate to" })
    ).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "How much?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Business" }));
    expect(screen.getByRole("button", { name: "Business" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "Meals" })).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText("Helps a mother start tailoring or street selling")
    ).toBeInTheDocument();
    expect(drawn("shop")).toBe(1);
    await user.click(screen.getByRole("button", { name: "$200" }));
    expect(screen.getByText("Helps a mother start a candle-making business")).toBeInTheDocument();
    expect(drawn("candles")).toBe(1);
    await user.click(screen.getByRole("button", { name: "$500" }));
    expect(drawn("shop")).toBe(3);

    await user.click(screen.getByRole("button", { name: "Shelter" }));
    expect(screen.getByText("Helps with a mobile home")).toBeInTheDocument();
    expect(drawn("home")).toBe(1);
    await user.click(screen.getByRole("button", { name: "$500" }));
    expect(screen.getByText("Helps repair two homes")).toBeInTheDocument();
    expect(drawn("home")).toBe(2);

    await user.click(screen.getByRole("button", { name: "Sponsor" }));
    expect(screen.getByText("Helps one person every month")).toBeInTheDocument();
    expect(drawn("person")).toBe(1);
    expect(screen.getByRole("link", { name: "Give $10 a month" })).toHaveAttribute(
      "href",
      "/donate/give?project=sponsor-vulnerable-families&amount=10&frequency=monthly"
    );
    await user.click(screen.getByRole("button", { name: "$120 for a year" }));
    expect(screen.getByText("Helps one person for a whole year")).toBeInTheDocument();
    expect(drawn("person")).toBe(1);
    expect(screen.getByRole("link", { name: "Give $120 for a year" })).toHaveAttribute(
      "href",
      "/donate/give?project=sponsor-vulnerable-families&amount=120&frequency=one-time"
    );
  });
});

describe("ProgramCard", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  /** Renders a card whose clip the test can scroll on and off the screen. */
  const showCard = (lessMotion = false) => {
    let scroll: (isIntersecting: boolean) => void = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          scroll = (isIntersecting) => act(() => callback([{ isIntersecting }]));
        }
        observe() {}
        disconnect() {
          scroll = () => {};
        }
      }
    );
    vi.stubGlobal("matchMedia", () => ({ matches: lessMotion }));
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
    render(<ProgramCard project={projects[0]!} />);
    return { play, pause, scroll: (onScreen: boolean) => scroll(onScreen) };
  };

  it("sends donors to the donation page and readers to the story", () => {
    showCard();
    expect(screen.getByRole("link", { name: /^Donate: / })).toHaveAttribute(
      "href",
      "/donate/give?project=sponsor-vulnerable-families&frequency=monthly"
    );
    expect(screen.getByRole("link", { name: /^View story: / })).toHaveAttribute(
      "href",
      "/projects/sponsor-vulnerable-families"
    );
  });

  it("shows only the film and the title on the homepage", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      }
    );
    render(<ProgramCard project={projects[0]!} titleOnly="Sponsor a Child or an Elder Program" />);
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/projects/sponsor-vulnerable-families#film",
      "/projects/sponsor-vulnerable-families",
    ]);
    expect(screen.getByRole("heading")).toHaveTextContent("Sponsor a Child or an Elder Program");
    expect(screen.queryByText(projects[0]!.summary)).not.toBeInTheDocument();
  });

  it("plays its silent clip by itself, only while it is on the screen", () => {
    const { play, pause, scroll } = showCard();
    expect(document.querySelector("video")).toHaveAttribute("src", projects[0]!.video!.loopSrc);
    expect(document.querySelector("video")).toHaveProperty("muted", true);
    expect(play).not.toHaveBeenCalled();
    scroll(true);
    expect(play).toHaveBeenCalledTimes(1);
    scroll(false);
    expect(pause).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: /^Watch: / })).toHaveAttribute(
      "href",
      `/projects/${projects[0]!.slug}#film`
    );
  });

  it("stays paused once a visitor pauses it, and waits when they prefer less motion", async () => {
    const user = userEvent.setup();
    const { play, scroll } = showCard();
    scroll(true);
    await user.click(screen.getByRole("button", { name: "Pause background motion" }));
    scroll(true);
    expect(play).toHaveBeenCalledTimes(1);
    cleanup();

    const calm = showCard(true);
    calm.scroll(true);
    expect(screen.getByRole("button", { name: "Play background motion" })).toBeInTheDocument();
  });

  it("shows the play button when the phone does not let it start", async () => {
    const { play, scroll } = showCard();
    play.mockRejectedValueOnce(new DOMException("Low Power Mode", "NotAllowedError"));
    scroll(true);
    expect(
      await screen.findByRole("button", { name: "Play background motion" })
    ).toBeInTheDocument();
  });
});
