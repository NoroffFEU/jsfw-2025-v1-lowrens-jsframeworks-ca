"use client";

import Link from "next/link";
import { useCart } from "@/features/cart/hooks/useCart";

export function CartDrawerButton() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="inline-flex min-h-11 items-center gap-2 rounded-[5px] border border-borderSoft bg-surface px-4 py-2 text-sm text-fg shadow-sm hover:bg-[#f1ece4]"
    >
      <span>Cart</span>
      <span className="rounded-[4px] bg-[rgba(184,93,61,0.12)] px-2 py-1 text-xs font-medium text-accent">
        {totalItems}
      </span>
    </Link>
  );
}
