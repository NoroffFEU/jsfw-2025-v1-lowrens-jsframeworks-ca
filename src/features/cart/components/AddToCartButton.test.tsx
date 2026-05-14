import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";
import { CartProvider } from "@/features/cart/context/CartContext";
import { useCart } from "@/features/cart/hooks/useCart";
import { CartProduct } from "@/features/cart/types/cart";

const product: CartProduct = {
  id: "chair-1",
  title: "Reading Chair",
  imageUrl: "https://static.noroff.dev/api/online-shop/7-chair.jpg",
  imageAlt: "Reading chair",
  price: 120,
};

function QuantityResult() {
  const { items } = useCart();
  return <p data-testid="cart-quantity">{items[0]?.quantity ?? 0}</p>;
}

describe("AddToCartButton", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("adds the selected quantity from the product detail stepper", async () => {
    const user = userEvent.setup();

    render(
      <CartProvider>
        <AddToCartButton product={product} allowQuantitySelection />
        <QuantityResult />
      </CartProvider>,
    );

    await user.click(screen.getByRole("button", { name: /increase quantity for reading chair/i }));
    await user.click(screen.getByRole("button", { name: /increase quantity for reading chair/i }));
    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    expect(screen.getByTestId("cart-quantity")).toHaveTextContent("3");
  });
});
