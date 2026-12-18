import SiteHeaderNavbar from "./site-header-navbar";

import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo />

            <nav className="hidden sm:flex">
              <SiteHeaderNavbar />
            </nav>
          </div>

          <Button variant="ghost" size="lg" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
