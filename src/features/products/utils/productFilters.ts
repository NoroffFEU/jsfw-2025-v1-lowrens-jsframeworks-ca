import { Product } from "@/features/products/types/product";

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "title-asc"
  | "rating-desc"
  | "discounted";

export function hasDiscount(product: Product) {
  return product.discountedPrice < product.price;
}

export function getDisplayPrice(product: Product) {
  return hasDiscount(product) ? product.discountedPrice : product.price;
}

export function searchProducts(products: Product[], query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return products;
  }

  return products.filter((product) => {
    const values = [product.title, product.description, ...(product.tags ?? [])].join(" ").toLowerCase();
    return values.includes(normalizedQuery);
  });
}

export function sortProducts(products: Product[], sortOption: SortOption) {
  const sortedProducts = [...products];

  switch (sortOption) {
    case "price-asc":
      return sortedProducts.sort((a, b) => getDisplayPrice(a) - getDisplayPrice(b));
    case "price-desc":
      return sortedProducts.sort((a, b) => getDisplayPrice(b) - getDisplayPrice(a));
    case "title-asc":
      return sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
    case "rating-desc":
      return sortedProducts.sort((a, b) => b.rating - a.rating);
    case "discounted":
      return sortedProducts.sort((a, b) => Number(hasDiscount(b)) - Number(hasDiscount(a)));
    case "default":
    default:
      return sortedProducts;
  }
}
