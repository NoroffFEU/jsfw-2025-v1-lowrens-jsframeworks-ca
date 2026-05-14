import { Card } from "@/components/ui/Card";
import { ProductReview } from "@/features/products/types/product";

interface ProductReviewsProps {
  reviews?: ProductReview[];
}

export function ProductReviews({ reviews }: ProductReviewsProps) {
  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4">
      <h2 className="text-2xl">Reviews</h2>
      <div className="space-y-3">
        {reviews.map((review) => (
          <Card key={review.id} className="p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">{review.username}</p>
              <p className="text-sm text-muted">{review.rating} / 5</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">{review.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
