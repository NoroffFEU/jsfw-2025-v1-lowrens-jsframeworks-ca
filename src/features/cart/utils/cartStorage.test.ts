import {
  calculateCartItemCount,
  calculateCartTotal,
  readCartFromStorage,
} from "@/features/cart/utils/cartStorage";

describe("cartStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("calculates total price correctly", () => {
    const total = calculateCartTotal([
      { id: "1", title: "Lamp", imageUrl: "", imageAlt: "", price: 40, quantity: 2 },
      { id: "2", title: "Cup", imageUrl: "", imageAlt: "", price: 15, quantity: 1 },
    ]);

    expect(total).toBe(95);
  });

  it("calculates total item count correctly", () => {
    const count = calculateCartItemCount([
      { id: "1", title: "Lamp", imageUrl: "", imageAlt: "", price: 40, quantity: 2 },
      { id: "2", title: "Cup", imageUrl: "", imageAlt: "", price: 15, quantity: 1 },
    ]);

    expect(count).toBe(3);
  });

  it("returns an empty array for invalid stored cart data", () => {
    window.localStorage.setItem("thingify-cart", JSON.stringify({ bad: "data" }));

    expect(readCartFromStorage()).toEqual([]);
  });
});
