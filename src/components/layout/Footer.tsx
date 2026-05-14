import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="border-t border-borderSoft/80 py-8">
      <Container className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Thingify is a school assignment built with Next.js, TypeScript and Tailwind CSS.</p>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-fg">
            About
          </Link>
          <Link href="/contact" className="hover:text-fg">
            Contact
          </Link>
        </div>
      </Container>
    </footer>
  );
}
