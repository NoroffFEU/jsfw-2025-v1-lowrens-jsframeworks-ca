import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";
import { ProductPrice } from "@/features/products/components/ProductPrice";
import { ProductRating } from "@/features/products/components/ProductRating";
import { ProductReviews } from "@/features/products/components/ProductReviews";
import { getProductById } from "@/features/products/services/productService";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  try {
    const product = await getProductById(id);
    const cartProduct = {
      id: product.id,
      title: product.title,
      imageUrl: product.image.url,
      imageAlt: product.image.alt || product.title,
      price: product.discountedPrice < product.price ? product.discountedPrice : product.price,
    };

    return (
      <Container className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="surface-card relative aspect-[4/4.5] overflow-hidden">
            <Image
              src={product.image.url}
              alt={product.image.alt || product.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>

          <section className="surface-card flex flex-col justify-center p-6 sm:p-8">
            <div className="space-y-5">
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl">{product.title}</h1>
                <p className="text-base leading-7 text-muted">{product.description}</p>
              </div>
              <ProductPrice price={product.price} discountedPrice={product.discountedPrice} />
              <ProductRating rating={product.rating} />
              {product.tags && product.tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              ) : null}
              <AddToCartButton product={cartProduct} allowQuantitySelection />
            </div>
          </section>
        </div>

        <ProductReviews reviews={product.reviews} />
      </Container>
    );
  } catch {
    notFound();
  }
}
