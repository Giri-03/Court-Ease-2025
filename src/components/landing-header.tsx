import Link from "next/link";
import { Button } from "./ui/button";
import { Logo } from "./logo";

export default function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Home
            </Link>
            <Link href="/login" passHref>
              <Button className="hover:underline hover:decoration-secondary underline-offset-4">
                Login / Register
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
