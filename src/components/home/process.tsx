import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";

export const PROCESS_STEPS = [
  {
    id: 1,
    title: "Set up your business profile",
    description:
      "Add your business details, services, working areas and availability. Your professional business page is ready to share with customers.",
  },
  {
    id: 2,
    title: "Create your services",
    description:
      "Add your services, set pricing and durations, and include optional extras so customers can choose exactly what they need.",
  },
  {
    id: 3,
    title: "Generate professional quotes",
    description:
      "Turn your services into clear, itemised quotes with pricing, optional extras and your business details included.",
  },
  {
    id: 4,
    title: "Share with your customers",
    description:
      "Send your business page or individual quotes through WhatsApp, email, text message or a direct link.",
  },
  {
    id: 5,
    title: "Customers request a booking",
    description:
      "Customers open your link, review the quote, select any extras and choose their preferred date and time. No account required.",
  },
  {
    id: 6,
    title: "Review and approve requests",
    description:
      "Review incoming booking requests, check your availability and approve, decline or suggest another time.",
  },
  {
    id: 7,
    title: "Confirm the job",
    description:
      "Once approved, the booking is confirmed and the details are available for both you and your customer.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16 bg-sidebar">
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
