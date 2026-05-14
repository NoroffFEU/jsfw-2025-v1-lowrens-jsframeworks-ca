import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartProvider } from "@/features/cart/context/CartContext";
import { useCart } from "@/features/cart/hooks/useCart";
import { CartProduct } from "@/features/cart/types/cart";

const sampleProduct: CartProduct = {
  id: "perfume-1",
  title: "White Perfume",
  imageUrl: "https://static.noroff.dev/api/online-shop/1-perfume-white.jpg",
  imageAlt: "White perfume bottle",
  price: 49,
};

function CartContextHarness() {
  const { items, addItem } = useCart();

  return (
    <div>
      <p data-testid="quantity">{items[0]?.quantity ?? 0}</p>
      <button type="button" onClick={() => addItem(sampleProduct)}>
        Add one
      </button>
      <button type="button" onClick={() => addItem(sampleProduct, 3)}>
        Add three
      </button>
    </div>
  );
}

describe("CartContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("adds the selected quantity and increases existing cart quantity", async () => {
    const user = userEvent.setup();

    render(
      <CartProvider>
        <CartContextHarness />
      </CartProvider>,
    );

    await user.click(screen.getByRole("button", { name: /add one/i }));
    expect(screen.getByTestId("quantity")).toHaveTextContent("1");

    await user.click(screen.getByRole("button", { name: /add three/i }));
    expect(screen.getByTestId("quantity")).toHaveTextContent("4");
  });
});
