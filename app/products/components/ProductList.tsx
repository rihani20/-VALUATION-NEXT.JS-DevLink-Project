// app/products/components/ProductList.tsx
"use client";

import { Product } from "../../api/products/route";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => Promise<void>;
  page: number;
  setPage: (p: number) => void;
  perPage: number;
}

export default function ProductList({ products, onEdit, onDelete, page, setPage, perPage }: Props) {
  const totalPages = Math.max(1, Math.ceil(products.length / perPage));
  const paginated = products.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <ul className="space-y-4">
        {paginated.length > 0 ? (
          paginated.map((p) => (
            <li
              key={p.id}
              className="flex justify-between items-center border p-4 rounded bg-white text-black"
            >
              <div>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.description}</p>
                <p className="text-blue-700 font-bold">{p.price} €</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(p)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => onDelete(p.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </ul>

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setPage(num)}
            className={`px-3 py-1 border rounded ${page === num ? "bg-blue-600 text-white" : "bg-white text-black"}`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}
