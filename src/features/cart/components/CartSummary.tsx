"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/formatCurrency";

interface CartSummaryProps {
  totalItems: number;
  totalPrice: number;
}

export function CartSummary({ totalItems, totalPrice }: CartSummaryProps) {
  return (
    <Card className="h-fit p-5">
      <h2 className="text-2xl">Order summary</h2>
      <div className="mt-5 space-y-3 text-sm text-muted">
        <div className="flex items-center justify-between">
          <span>Items</span>
          <span>{totalItems}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Total</span>
          <span className="text-base font-semibold text-fg">{formatCurrency(totalPrice)}</span>
        </div>
      </div>
      <Link
        href="/checkout/success"
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-[5px] bg-accent px-5 py-2 text-sm font-medium text-[#fffaf6] shadow-sm hover:bg-[#a34f33]"
      >
        Checkout
      </Link>
    </Card>
  );
}
