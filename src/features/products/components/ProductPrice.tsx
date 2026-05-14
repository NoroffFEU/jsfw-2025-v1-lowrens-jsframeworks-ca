import { formatCurrency } from "@/lib/formatCurrency";

interface ProductPriceProps {
  price: number;
  discountedPrice: number;
}

export function getDiscountPercentage(price: number, discountedPrice: number) {
  if (discountedPrice >= price || price <= 0) {
    return null;
  }

  return Math.round(((price - discountedPrice) / price) * 100);
}

export function ProductPrice({ price, discountedPrice }: ProductPriceProps) {
  const hasDiscount = discountedPrice < price;
  const discountPercentage = getDiscountPercentage(price, discountedPrice);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="text-lg font-semibold text-fg">{formatCurrency(hasDiscount ? discountedPrice : price)}</p>
      {hasDiscount ? (
        <>
          <p className="text-sm text-muted line-through">{formatCurrency(price)}</p>
          {discountPercentage ? (
            <span className="rounded-[4px] bg-[rgba(184,93,61,0.12)] px-2 py-1 text-xs font-medium text-accent">
              {discountPercentage}% off
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
