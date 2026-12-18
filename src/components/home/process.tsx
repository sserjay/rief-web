import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";

export const PROCESS_STEPS = [
  {
    id: 1,
    title: "Set up your profile",
    description:
      "Add your business name, what you do in your own words, where you work, and your hours. Your public shopfront is ready right away.",
  },
  {
    id: 2,
    title: "Create a service",
    description:
      "Name the service, set the price and duration, pick where it happens, and add any optional extras clients can tick.",
  },
  {
    id: 3,
    title: "Rief builds the quote",
    description:
      "Every service automatically becomes a clean, tear-off quote ticket with your branding and a clear total.",
  },
  {
    id: 4,
    title: "Share it anywhere",
    description:
      "Send the quote by link, WhatsApp, text message, email, or a printed QR code—from your phone between jobs.",
  },
  {
    id: 5,
    title: "Client requests a time",
    description:
      "Your client opens the link, ticks any extras, picks a preferred date and time, and sends the request — no sign-up required.",
  },
  {
    id: 6,
    title: "You approve in one tap",
    description:
      "Rief checks your calendar for clashes. Tap Approve, suggest another time, or decline.",
  },
  {
    id: 7,
    title: "Both sides are booked",
    description:
      "The Job Thread completes with a tick, and both you and your client receive confirmation and an Add to calendar link.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16">
      <Container>
        <SiteHeading
          title="From first enquiry to confirmed booking"
          description="You never write a quote by hand. Clients never create an account."
        />
        <div className="divide-y border-t border-b">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.id}
              className="flex flex-col md:grid grid-cols-[1fr_1fr] gap-2 py-4"
            >
              <h3 className="text-xl font-medium">
                {index + 1}. {step.title}
              </h3>
              <p className="text-start text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
