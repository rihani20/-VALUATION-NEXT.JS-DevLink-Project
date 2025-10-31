// app/products/components/ProductSearch.tsx
"use client";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export default function ProductSearch({ search, setSearch }: Props) {
  return (
    <input
      type="text"
      placeholder="Search products by name or price..."
      className="border p-2 rounded w-full sm:w-1/2 text-black"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
