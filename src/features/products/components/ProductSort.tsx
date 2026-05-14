"use client";

import { SortOption } from "@/features/products/utils/productFilters";

interface ProductSortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const options: Array<{ value: SortOption; label: string }> = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price low to high" },
  { value: "price-desc", label: "Price high to low" },
  { value: "title-asc", label: "Title A-Z" },
  { value: "rating-desc", label: "Rating high to low" },
  { value: "discounted", label: "Discounted first" },
];

export function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="sort-products" className="text-sm font-medium text-fg">
        Sort products
      </label>
      <select
        id="sort-products"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        className="min-h-12 w-full rounded-[5px] border border-borderSoft bg-[#fffdfa] px-4 text-sm text-fg focus:border-accent focus:outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
