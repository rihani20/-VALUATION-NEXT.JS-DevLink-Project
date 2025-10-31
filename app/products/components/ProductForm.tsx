// app/products/components/ProductForm.tsx
"use client";

import { Product } from "../../api/products/route";

interface Props {
  form: Partial<Product>;
  setForm: (form: Partial<Product>) => void;
  submit: () => Promise<void>;
  isEditing: boolean;
}

export default function ProductForm({ form, setForm, submit, isEditing }: Props) {
  return (
    <div className="border p-4 rounded mb-6 bg-white text-black">
      <h2 className="text-xl font-semibold mb-3">{isEditing ? "Edit Product" : "Add Product"}</h2>
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded flex-1"
          value={form.name ?? ""}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded w-28"
          value={String(form.price ?? "")}
          onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value || "0") })}
        />
        <input
          type="text"
          placeholder="Description"
          className="border p-2 rounded flex-1"
          value={form.description ?? ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button
          onClick={submit}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500"
        >
          {isEditing ? "Update" : "Save "}
        </button>
      </div>
    </div>
  );
}
