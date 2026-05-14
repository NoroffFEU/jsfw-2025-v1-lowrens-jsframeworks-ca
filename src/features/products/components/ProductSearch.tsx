"use client";

interface ProductSearchProps {
  query: string;
  onChange: (value: string) => void;
}

export function ProductSearch({ query, onChange }: ProductSearchProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="search" className="text-sm font-medium text-fg">
        Search products
      </label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title, description or tag"
        className="min-h-12 w-full rounded-[5px] border border-borderSoft bg-[#fffdfa] px-4 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
      />
    </div>
  );
}
