import { Container } from "@/components/layout/Container";
import { ProductCatalog } from "@/features/products/components/ProductCatalog";

export default async function ProductsPage() {
  return (
    <Container className="space-y-6">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-4xl sm:text-5xl">Shop</h1>
        <p className="text-base leading-7 text-muted">
          Browse the full Thingify collection and sort products to find something that fits your day.
        </p>
      </div>
      <ProductCatalog />
    </Container>
  );
}
