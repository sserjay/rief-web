import { cn } from "cn";
import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";

import { Store, FileText, CalendarCheck, Share2 } from "lucide-react";

const FEATURES_DATA = [
  {
    title: "Your business, your space.",
    description:
      "Create your own professional business page with your services, working areas and business information. Give customers one place to discover what you offer.",
    icon: Store,
    number: "01",
    label: "Business profile",
    size: "lg:col-span-2",
  },
  {
    title: "Bookings made simple.",
    description:
      "Let customers choose their preferred date and send booking requests directly to you.",
    icon: CalendarCheck,
    number: "02",
    label: "Booking requests",
    size: "lg:col-span-1",
  },
  {
    title: "Ready to share, anywhere.",
    description:
      "Share your business profile and quotes through WhatsApp, email, text messages or a simple link.",
    icon: Share2,
    number: "03",
    label: "Easy sharing",
    size: "lg:col-span-1",
  },
  {
    title: "Quotes made simple.",
    description:
      "Create professional, itemised quotes using your existing services or custom items. Add pricing, extras and details without starting from scratch.",
    icon: FileText,
    number: "04",
    label: "Smart quoting",
    size: "lg:col-span-2",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16">
      <Container>
        <SiteHeading
          title="Less admin. More jobs booked."
          description="Showcase your services, send professional quotes and manage bookings — all from one platform."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_DATA.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-4 lg:p-8",
                  "transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md",
                  feature.size,
                )}
              >
                {/* Decorative background */}
                <div className="pointer-events-none absolute -right-24 -top-24 size-52 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/10" />

                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-accent/15 border-accent shadow-xs">
                    <Icon className="size-5 shrink-0 text-primary" />
                  </div>

                  <span className="font-mono text-sm text-muted-foreground/60">
                    / {feature.number}
                  </span>
                </div>

                <div className="relative">
                  <span className="text-xs font-medium uppercase tracking-wider text-primary mb-2 block">
                    {feature.label}
                  </span>

                  <h3 className="mb-4 text-2xl font-semibold tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="leading-relaxed text-muted-foreground max-w-xl">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
