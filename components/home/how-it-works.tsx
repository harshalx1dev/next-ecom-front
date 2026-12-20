import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";

// Every step below is true of the code: category filters, the persisted Zustand cart,
// Stripe Checkout (billing address and phone required), and the Orders page showing paid/unpaid.
const steps = [
  {
    title: "Find your fit",
    text: "On a category page, filter by size and colour and sort by price.",
  },
  {
    title: "Add to your bag",
    text: "Pick a quantity and add it. Your bag is saved on this device.",
  },
  {
    title: "Pay with Stripe",
    text: "Checkout is hosted by Stripe and asks for a billing address and phone number.",
  },
  {
    title: "Track it in Orders",
    text: "Your order appears in Orders, marked Unpaid until payment is confirmed, then Paid.",
  },
];

// One glowing line with a dot that travels along it, not cards.
export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="h-section">
            <span>How ordering works</span>
            <span>Four steps, no account needed.</span>
          </h2>
        </Reveal>

        <Reveal>
          <ol className="route mt-14 grid gap-10 lg:grid-cols-4 lg:gap-10">
            <span aria-hidden="true" className="route-line" />
            <span aria-hidden="true" className="route-dot z-10" />
            {steps.map((step) => (
              <li key={step.title} className="relative pl-9 lg:pl-0 lg:pt-11">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 size-[11px] rounded-full border border-mint bg-ground lg:top-0"
                />
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-ink-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
};
