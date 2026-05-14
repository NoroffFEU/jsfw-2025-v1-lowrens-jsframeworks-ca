"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CartItem } from "@/features/cart/types/cart";
import { formatCurrency } from "@/lib/formatCurrency";

interface CartItemRowProps {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItemRow({ item, onIncrease, onDecrease, onRemove }: CartItemRowProps) {
  return (
    <div className="surface-card grid gap-4 p-4 sm:grid-cols-[96px_1fr]">
      <div className="relative aspect-square overflow-hidden rounded-[5px]">
        <Image src={item.imageUrl} alt={item.imageAlt} fill className="object-cover" sizes="96px" />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl">{item.title}</h2>
          <p className="mt-2 text-sm text-muted">{formatCurrency(item.price)} each</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-[5px] border border-borderSoft bg-[#fffdfa] p-1">
            <button
              type="button"
              onClick={onDecrease}
              aria-label={`Decrease quantity for ${item.title}`}
              className="min-h-9 min-w-9 rounded-[4px] text-fg hover:bg-surface"
            >
              -
            </button>
            <span className="min-w-10 text-center text-sm">{item.quantity}</span>
            <button
              type="button"
              onClick={onIncrease}
              aria-label={`Increase quantity for ${item.title}`}
              className="min-h-9 min-w-9 rounded-[4px] text-fg hover:bg-surface"
            >
              +
            </button>
          </div>
          <Button variant="ghost" onClick={onRemove}>
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
