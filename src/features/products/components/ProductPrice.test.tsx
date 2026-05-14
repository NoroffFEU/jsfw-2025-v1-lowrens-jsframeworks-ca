import { render, screen } from "@testing-library/react";
import { ProductPrice } from "@/features/products/components/ProductPrice";

describe("ProductPrice", () => {
  it("shows discounted and original price when discounted", () => {
    render(<ProductPrice price={100} discountedPrice={70} />);

    expect(screen.getByText("$70.00")).toBeInTheDocument();
    expect(screen.getByText("$100.00")).toBeInTheDocument();
    expect(screen.getByText("30% off")).toBeInTheDocument();
  });

  it("shows only the regular price when not discounted", () => {
    render(<ProductPrice price={50} discountedPrice={50} />);

    expect(screen.getByText("$50.00")).toBeInTheDocument();
    expect(screen.queryByText(/off/i)).not.toBeInTheDocument();
  });
});
