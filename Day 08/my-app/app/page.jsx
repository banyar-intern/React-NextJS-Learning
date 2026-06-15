"use client";
import { useState, useEffect } from "react";

import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";

export default function CrudDashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", price: "" });
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isEdit = !!form.id;
    const url = isEdit ? `/api/products/${form.id}` : "/api/products";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, price: form.price }),
    });

    if (res.ok) {
      setForm({ id: "", name: "", price: "" });
      refresh();
    } else {
      alert("Failed to save product");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this item?")) return;

    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (form.id === id) setForm({ id: "", name: "", price: "" });
      refresh();
    } else {
      alert("Failed to delete product");
    }
  };

  const startEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      price: product.price.toString(),
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 text-slate-800 font-sans">
      <header className="border-b pb-3">
        <h1 className="text-2xl font-bold text-white">Inventory Dashboard</h1>
        <p className="text-md text-blue-400 mt-0.5">
          Products List
        </p>
      </header>

      <ProductForm form={form} setForm={setForm} onSubmit={handleSubmit} />

      <ProductList
        products={products}
        loading={loading}
        onEdit={startEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
