import React from "react";
import { X } from "lucide-react";

import Input from "../ui/Input";
import Button from "../ui/Button";

export default function ProductFormModal({ showProductModal, setShowProductModal, productForm, handleProductInputChange, handleProductSubmit, editingProduct }) {
  if (!showProductModal) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30">
      <form onSubmit={handleProductSubmit} className="bg-white p-8 rounded-lg max-w-md w-full shadow-lg space-y-4 relative">
        <h3 className="text-lg font-bold mb-2">{editingProduct ? "Edit Product" : "Add Product"}</h3>

        <label>Name
          <Input name="name" value={productForm.name} onChange={handleProductInputChange} required />
        </label>

        <label>Description
          <Input name="description" value={productForm.description} onChange={handleProductInputChange} required />
        </label>

        <label>Price
          <Input type="number" name="price" value={productForm.price} onChange={handleProductInputChange} required />
        </label>

        <label>Stock
          <Input type="number" name="stock" value={productForm.stock} onChange={handleProductInputChange} required />
        </label>

        <label>Category
          <select className="w-full border rounded px-3 py-2" name="category" value={productForm.category} onChange={handleProductInputChange} required>
            <option value="Electronics">Electronics</option>
            <option value="Footwear">Footwear</option>
            <option value="Clothing">Clothing</option>
            <option value="Home">Home</option>
            <option value="Accessories">Accessories</option>
          </select>
        </label>

        <label>Rating
          <Input type="number" step="0.1" min="0" max="5" name="rating" value={productForm.rating} onChange={handleProductInputChange} required />
        </label>

        <label>Image URL
          <Input name="image" value={productForm.image} onChange={handleProductInputChange} required />
        </label>

        <div className="flex gap-2 justify-end">
          <Button type="submit">{editingProduct ? "Save" : "Add"}</Button>
          <Button type="button" variant="outline" onClick={() => setShowProductModal(false)}>Cancel</Button>
        </div>

        <button type="button" className="absolute top-2 right-2 text-gray-600 hover:text-gray-900" onClick={() => setShowProductModal(false)} aria-label="Close modal">
          <X className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
}
