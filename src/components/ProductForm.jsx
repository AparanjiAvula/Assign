import React, { useState } from "react";

export default function ProductForm({ addProduct }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    isActive: true,
    tags: "",
  });

  const [errors, setErrors] = useState({});

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // Remove error when user types
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.price) newErrors.price = "Price is required";
    else if (isNaN(Number(form.price))) newErrors.price = "Price must be a number";

    if (!form.category.trim()) newErrors.category = "Category is required";

    if (form.stock && isNaN(Number(form.stock))) {
      newErrors.stock = "Stock must be a number";
    }

    return newErrors;
  };

  const submit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Add product to memory (no backend)
    addProduct({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      tags: form.tags.split(",").map((t) => t.trim()),
    });

    // Reset form
    setForm({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: "",
      isActive: true,
      tags: "",
    });

    setErrors({});
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white p-4 rounded shadow border mt-6"
    >
      <h2 className="text-xl font-semibold mb-3">Add Product</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Name */}
        <div>
          <input
            name="name"
            placeholder="Name *"
            className="p-2 border rounded w-full"
            value={form.name}
            onChange={handle}
          />
          {errors.name && (
            <p className="text-red-600 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <input
            name="price"
            placeholder="Price *"
            className="p-2 border rounded w-full"
            value={form.price}
            onChange={handle}
          />
          {errors.price && (
            <p className="text-red-600 text-sm mt-1">{errors.price}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <input
            name="category"
            placeholder="Category *"
            className="p-2 border rounded w-full"
            value={form.category}
            onChange={handle}
          />
          {errors.category && (
            <p className="text-red-600 text-sm mt-1">{errors.category}</p>
          )}
        </div>

        {/* Stock */}
        <div>
          <input
            name="stock"
            placeholder="Stock (optional)"
            className="p-2 border rounded w-full"
            value={form.stock}
            onChange={handle}
          />
          {errors.stock && (
            <p className="text-red-600 text-sm mt-1">{errors.stock}</p>
          )}
        </div>

      </div>

      {/* Description */}
      <textarea
        name="description"
        placeholder="Description (optional)"
        className="w-full p-2 border rounded mt-3"
        value={form.description}
        onChange={handle}
      />

      {/* Tags */}
      <input
        name="tags"
        placeholder="Tags (comma separated)"
        className="w-full p-2 border rounded mt-3"
        value={form.tags}
        onChange={handle}
      />

      {/* Submit */}
      <button
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Product
      </button>
    </form>
  );
}
