"use client";

import { Container } from "@/components/layout/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { CartItemRow } from "@/features/cart/components/CartItemRow";
import { CartSummary } from "@/features/cart/components/CartSummary";
import { useCart } from "@/features/cart/hooks/useCart";

export default function CartPage() {
  const { items, totalItems, totalPrice, increaseQuantity, decreaseQuantity, removeItem } = useCart();

  return (
    <Container className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Your cart</h1>
        <p className="text-muted">Review your items, adjust quantities and continue to checkout.</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Browse the shop and add a few products to see them here."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onIncrease={() => increaseQuantity(item.id)}
                onDecrease={() => decreaseQuantity(item.id)}
                onRemove={() => removeItem(item.id)}
              />
            ))}
          </div>
          <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
        </div>
      )}
    </Container>
  );
}
