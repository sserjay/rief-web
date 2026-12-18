import { ArrowRight } from "lucide-react";
import Container from "../../shared/container";
import { Button } from "../../ui/button";
import Link from "next/link";
import BookingPreview from "./booking-preview";

export default function Hero() {
  return (
    <section
      id="overview"
      className="pt-32 pb-16 lg:pt-0 lg:pb-0 relative isolate overflow-hidden"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[25px_25px] text-foreground/25 mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />
      <Container>
        <div className="min-h-screen grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="w-full">
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight mb-4">
              Add a service. Share the quote. Get booked.
            </h1>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              For any business that sells a service — cleaners, tutors,
              photographers, trainers, mechanics, consultants, or dog groomers.
              No categories, no manual quotes, no client accounts.
            </p>

            <Button className="px-6 py-5 group w-full sm:w-fit" asChild>
              <Link href="/register">
                <span>Set up your business</span>
                <ArrowRight className="mt-px group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="flex justify-center lg:justify-end">
            <BookingPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
