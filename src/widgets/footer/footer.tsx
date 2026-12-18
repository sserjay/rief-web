import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";
import { ModeToggle } from "@/components/shared/mode-toggle";
import { FOOTER_DATA } from "@/config/footer.data";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t bg-sidebar">
      <Container>
        <div className="grid gap-12 py-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:gap-24">
          <div className="max-w-md space-y-4">
            <Logo />

            <p className="max-w-xl leading-6 text-muted-foreground">
              Mobile-first quoting and booking for service businesses. Set up
              your services, share your link, send professional quotes, and get
              booked.
            </p>
          </div>

          <nav className="grid gap-x-10 gap-y-8 sm:grid-cols-3 sm:gap-x-12 lg:gap-x-16">
            {FOOTER_DATA.map((list) => (
              <div key={list.label}>
                <h3 className="mb-4 text-sm font-semibold text-foreground">
                  {list.label}
                </h3>

                <ul className="space-y-3">
                  {list.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground transition-colors font-medium hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-between gap-4 border-t py-4">
          <p className="text-sm font-medium tracking-wide text-muted-foreground">
            © 2027 Rief. All rights reserved.
          </p>

          <ModeToggle />
        </div>
      </Container>

      <div className="w-full overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full select-none"
        >
          <text
            x="600"
            y="155"
            textAnchor="middle"
            dominantBaseline="auto"
            fill="currentColor"
            fillOpacity="0.05"
            fontFamily="Bricolage_Grotesque"
            fontSize="200"
            fontWeight="800"
          >
            Rief.co.uk
          </text>
        </svg>
      </div>
    </footer>
  );
}
