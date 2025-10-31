// app/products/page.tsx
"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Product } from "../api/products/route";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import ProductSearch from "./components/ProductSearch";
import ThemeToggle from "./components/ThemeToggle";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [form, setForm] = useState<Partial<Product>>({ name: "", price: 0, description: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 4;

  // Load from localStorage or from API if localStorage is empty
  useEffect(() => {
    const load = async () => {
      const local = localStorage.getItem("products");
      if (local) {
        setProducts(JSON.parse(local));
      } else {
        try {
          const res = await fetch("/api/products");
          const data = await res.json();
          setProducts(data);
          localStorage.setItem("products", JSON.stringify(data));
        } catch {
          console.error("Failed to load from API");
        }
      }
    };
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) setTheme(savedTheme);
    load();
  }, []);

  // Persist products locally
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Theme
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  // Create or update via API
  const submit = async () => {
    if (!form.name || !form.price) {
      toast.error("Please fill required fields");
      return;
    }

    if (isEditing && form.id) {
      // Update
      try {
        await fetch("/api/products", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        setProducts((prev) => prev.map((p) => (p.id === form.id ? (form as Product) : p)));
        toast.success("Product updated");
      } catch {
        toast.error("Update failed");
      }
    } else {
      // Create
      try {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        setProducts((prev) => [...prev, data]);
        toast.success("Product added");
      } catch {
        toast.error("Add failed");
      }
    }

    setForm({ name: "", price: 0, description: "" });
    setIsEditing(false);
    setPage(Math.ceil((products.length + 1) / perPage)); // go to last page if added
  };

  const editProduct = (product: Product) => {
    setForm(product);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id: number) => {
    try {
      await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Product deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  // Filtering
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.price.toString().includes(search)
  );

  // if current page is out of range due to delete, clamp it
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (page > totalPages) setPage(totalPages);
  }, [filtered, page]);

  return (
    <div className={`min-h-screen p-8 transition-all ${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      <Toaster position="top-right" />
      <h1 className="text-3xl font-bold mb-6 text-center">🛍️ DevLink Product Manager</h1>

      <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
        <ProductSearch search={search} setSearch={setSearch} />
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      <ProductForm form={form} setForm={setForm} submit={submit} isEditing={isEditing} />

      <ProductList
        products={filtered}
        onEdit={editProduct}
        onDelete={deleteProduct}
        page={page}
        setPage={setPage}
        perPage={perPage}
      />
    </div>
  );
}
