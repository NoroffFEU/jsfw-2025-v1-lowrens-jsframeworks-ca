"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { ProductSearch } from "@/features/products/components/ProductSearch";
import { ProductSort } from "@/features/products/components/ProductSort";
import { Product } from "@/features/products/types/product";
import { searchProducts, sortProducts, SortOption } from "@/features/products/utils/productFilters";

interface ProductBrowserProps {
  products: Product[];
}

export function ProductBrowser({ products }: ProductBrowserProps) {
  const [query, setQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("default");

  const filteredProducts = useMemo(() => {
    return sortProducts(searchProducts(products, query), sortOption);
  }, [products, query, sortOption]);

  const searchMatches = useMemo(() => {
    if (!query.trim()) {
      return [];
    }

    return searchProducts(products, query).slice(0, 6);
  }, [products, query]);

  return (
    <section id="shop" className="space-y-6">
      <div className="surface-card p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-[1.6fr_0.9fr]">
          <ProductSearch query={query} onChange={setQuery} />
          <ProductSort value={sortOption} onChange={setSortOption} />
        </div>

        {query.trim() ? (
          <div className="mt-4 rounded-[5px] border border-borderSoft bg-[#fffdfa] p-3">
            <p className="mb-3 text-sm text-muted">Matching results</p>
            {searchMatches.length > 0 ? (
              <div className="grid gap-2">
                {searchMatches.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="rounded-[5px] px-3 py-3 text-sm hover:bg-surface"
                  >
                    <span className="block font-medium text-fg">{product.title}</span>
                    <span className="block text-muted">{product.description}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">No products matched your search.</p>
            )}
          </div>
        ) : null}
      </div>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <EmptyState
          title="No products found"
          description="Try a different search or clear the search field to browse the full collection."
        />
      )}
    </section>
  );
}
