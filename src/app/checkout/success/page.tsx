"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { useCart } from "@/features/cart/hooks/useCart";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <Container>
      <Card className="mx-auto max-w-2xl p-8 text-center sm:p-10">
        <h1 className="text-4xl sm:text-5xl">Order confirmed</h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Thanks for shopping with Thingify. Your cart has been cleared and your order is on its way.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-[5px] bg-accent px-5 py-2 text-sm font-medium text-[#fffaf6] shadow-sm hover:bg-[#a34f33]"
        >
          Back to shop
        </Link>
      </Card>
    </Container>
  );
}
