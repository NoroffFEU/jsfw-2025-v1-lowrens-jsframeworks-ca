"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart/hooks/useCart";
import { CartProduct } from "@/features/cart/types/cart";
import { cn } from "@/lib/cn";

interface AddToCartButtonProps {
  product: CartProduct;
  allowQuantitySelection?: boolean;
}

export function AddToCartButton({ product, allowQuantitySelection = false }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [hasAdded, setHasAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1));
  };

  const increaseQuantity = () => {
    setQuantity((currentQuantity) => currentQuantity + 1);
  };

  const handleClick = () => {
    addItem(product, quantity);
    setHasAdded(true);
    setQuantity(1);
    window.setTimeout(() => setHasAdded(false), 1800);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {allowQuantitySelection ? (
        <div className="inline-flex min-h-11 items-center rounded-[5px] border border-borderSoft bg-[#fffdfa] p-1 shadow-sm">
          <button
            type="button"
            onClick={decreaseQuantity}
            disabled={quantity === 1}
            aria-label={`Decrease quantity for ${product.title}`}
            className={cn(
              "min-h-9 min-w-9 rounded-[4px] text-base text-fg transition-colors",
              quantity === 1 ? "cursor-not-allowed text-muted/60" : "hover:bg-surface",
            )}
          >
            -
          </button>
          <span className="min-w-10 text-center text-sm font-medium">{quantity}</span>
          <button
            type="button"
            onClick={increaseQuantity}
            aria-label={`Increase quantity for ${product.title}`}
            className="min-h-9 min-w-9 rounded-[4px] text-base text-fg hover:bg-surface"
          >
            +
          </button>
        </div>
      ) : null}
      <Button onClick={handleClick} className="w-full sm:w-auto">
        {hasAdded ? "Added to cart" : "Add to Cart"}
      </Button>
    </div>
  );
}
