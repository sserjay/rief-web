import { cn } from "cn";
import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";

import { X, Check } from "lucide-react";

const COMPARISON_DATA = [
  {
    title: "Without Rief",
    description: "The traditional way of managing service enquiries.",
    icon: X,
    items: [
      "Managing customer enquiries across WhatsApp, calls and messages",
      "Creating every quote manually instead of reusing existing services",
      "Losing track of sent quotes, customer responses and upcoming jobs",
      "Keeping customer details, pricing and bookings scattered across different tools",
    ],
    featured: false,
  },
  {
    title: "With Rief",
    description: "A simpler way to manage your services, quotes and bookings.",
    icon: Check,
    items: [
      "Share your business profile and services with customers through one link",
      "Create personalised, itemised quotes using existing services or custom items",
      "Send professional quotes directly to customers and let them accept online",
      "Keep customers, quotes and confirmed bookings organised in one place",
    ],
    featured: true,
  },
];

export default function Comparison() {
  return (
    <section className="py-16">
      <Container>
        <SiteHeading
          title="Not a directory. Not a bloated CRM."
          description="Rief is built to replace messy admin without turning your business into software configuration."
        />
        <div className="grid md:grid-cols-2 gap-4 mt-8">
          {COMPARISON_DATA.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="bg-card border rounded-xl shadow-xs p-4"
              >
                <h3
                  className={cn(
                    "font-semibold text-lg mb-2",
                    item.featured && "text-primary",
                  )}
                >
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <ul className="space-y-3">
                  {item.items.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Icon
                        className={cn(
                          "size-4 shrink-0 mt-0.5",
                          item.featured ? "text-primary" : "text-destructive",
                        )}
                      />
                      <span
                        className={cn(
                          !item.featured && "text-muted-foreground",
                          "text-sm",
                        )}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
