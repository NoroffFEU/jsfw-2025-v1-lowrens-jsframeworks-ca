import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProductPrice } from "@/features/products/components/ProductPrice";
import { ProductRating } from "@/features/products/components/ProductRating";
import { Product } from "@/features/products/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.discountedPrice < product.price;

  return (
    <Card className="group overflow-hidden">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/4.6] overflow-hidden">
          <Image
            src={product.image.url}
            alt={product.image.alt || product.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {hasDiscount ? <Badge className="absolute left-4 top-4 bg-surface/90 text-accent">Sale</Badge> : null}
        </div>
        <div className="space-y-3 p-4">
          <div className="space-y-1">
            <h2 className="text-xl">{product.title}</h2>
            <p className="line-clamp-2 text-sm leading-6 text-muted">{product.description}</p>
          </div>
          <ProductPrice price={product.price} discountedPrice={product.discountedPrice} />
          <ProductRating rating={product.rating} />
        </div>
      </Link>
    </Card>
  );
}
