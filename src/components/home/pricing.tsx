import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";
import { Button } from "../ui/button";
import { Check } from "lucide-react";
import { cn } from "cn";

export const PRICING_DATA = [
  {
    id: "free",
    name: "Free",
    description:
      "Everything you need to get your business set up and start booking jobs.",
    price: 0,
    priceLabel: "£0",
    period: "forever",
    cta: "Start for free",
    featured: false,
    features: [
      "1 business profile",
      "Up to 3 active services",
      "Shareable business shopfront",
      "Custom service descriptions",
      "Fixed and starting prices",
      "Optional service extras",
      "Up to 10 quote requests per month",
      "Basic booking management",
      "Share quotes via direct links",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description:
      "Everything you need to manage more services, handle more bookings and grow your business.",
    price: 19,
    priceLabel: "£19",
    period: "per month",
    cta: "Start 7-day free trial",
    featured: true,
    features: [
      "Everything in Free",
      "Unlimited services",
      "Unlimited quote requests",
      "All pricing models and custom units",
      "Advanced service extras",
      "Custom quote adjustments and discounts",
      "Customer photos and additional details",
      "Booking availability and calendar management",
      "Custom business branding",
      "WhatsApp, email and QR code sharing",
      "Complete job tracking and management",
      "Priority support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 bg-sidebar">
      <Container>
        <SiteHeading
          title="Simple pricing. No hidden fees."
          description="Everything you need to manage your services, send professional quotes and get more jobs booked. Choose a plan that works for your business."
        />

        <div className="grid sm:grid-cols-2 w-full gap-8 sm:gap-4 mb-8">
          {PRICING_DATA.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col h-full p-4 sm:p-8 rounded-2xl border bg-card shadow",
                plan.featured && "border-primary/80",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  Most popular
                </span>
              )}

              <div className="mb-4">
                <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>

                <p className="text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <div className="mb-4">
                <span className="text-4xl font-bold tracking-tight">
                  {plan.priceLabel}
                </span>

                <span className="text-sm text-muted-foreground ml-2">
                  {plan.period}
                </span>
              </div>

              <div className="border-t pt-4 mb-4">
                <p className="text-sm font-medium mb-4">What&apos;s included</p>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={cn(
                        "flex items-start gap-2 text-sm",
                        plan.featured
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      <Check
                        className={cn(
                          "size-4 shrink-0 mt-0.5",
                          plan.featured
                            ? "text-primary"
                            : "text-muted-foreground",
                        )}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                className="w-full mt-auto"
                size="lg"
                variant={plan.featured ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          No commission on bookings. No hidden fees.
        </p>
      </Container>
    </section>
  );
}
