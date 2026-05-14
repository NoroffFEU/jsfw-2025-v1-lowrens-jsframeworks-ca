import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { ProductCatalog } from "@/features/products/components/ProductCatalog";

export default async function HomePage() {
  return (
    <Container className="space-y-8">
      <section className="surface-card overflow-hidden p-8 sm:p-10">
        <div className="max-w-3xl space-y-5">
          <Badge>Warm everyday shopping</Badge>
          <h1 className="max-w-2xl text-5xl sm:text-6xl">
            Curated everyday finds, gathered in one warm and simple shop.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Thingify is a calm online store with practical products, soft visuals and a clean browsing experience built
            for a modern school assignment.
          </p>
        </div>
      </section>

      <ProductCatalog />
    </Container>
  );
}
