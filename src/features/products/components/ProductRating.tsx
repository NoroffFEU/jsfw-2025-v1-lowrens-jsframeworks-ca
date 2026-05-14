interface ProductRatingProps {
  rating: number;
}

export function ProductRating({ rating }: ProductRatingProps) {
  return <p className="text-sm text-muted">Rating {rating.toFixed(1)} / 5</p>;
}
