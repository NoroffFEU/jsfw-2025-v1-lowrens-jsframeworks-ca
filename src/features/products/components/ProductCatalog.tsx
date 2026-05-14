import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { ProductBrowser } from "@/features/products/components/ProductBrowser";
import { getProducts } from "@/features/products/services/productService";

export async function ProductCatalog() {
  try {
    const products = await getProducts();
    return <ProductBrowser products={products} />;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load products right now.";
    return <ErrorMessage message={message} />;
  }
}
