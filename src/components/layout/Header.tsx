"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import { CartDrawerButton } from "@/features/cart/components/CartDrawerButton";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/cart", label: "Cart" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-borderSoft/80 bg-[rgba(244,241,236,0.8)] backdrop-blur-md">
      <Container className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="font-display text-2xl text-fg">
            Thingify
          </Link>
          <div className="sm:hidden">
            <CartDrawerButton />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <nav className="flex flex-wrap items-center gap-2">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-[5px] px-4 py-2 text-sm text-muted hover:bg-surface hover:text-fg",
                    active && "bg-surface text-fg shadow-soft",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden sm:block">
            <CartDrawerButton />
          </div>
        </div>
      </Container>
    </header>
  );
}
