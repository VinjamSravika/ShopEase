import React from "react";

import Button from "../ui/Button";
import ProductManagement from "./ProductManagement";
import ProductFormModal from "./ProductFormModal";

export default function AdminDashboard({
  products,
  handleAddProduct,
  handleEditProduct,
  handleDeleteProduct,
  showProductModal,
  setShowProductModal,
  productForm,
  handleProductInputChange,
  handleProductSubmit,
  editingProduct,
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
        <Button onClick={handleAddProduct}>Add Product</Button>
      </div>

      <ProductManagement
        products={products}
        handleEditProduct={handleEditProduct}
        handleDeleteProduct={handleDeleteProduct}
      />

      <ProductFormModal
        showProductModal={showProductModal}
        setShowProductModal={setShowProductModal}
        productForm={productForm}
        handleProductInputChange={handleProductInputChange}
        handleProductSubmit={handleProductSubmit}
        editingProduct={editingProduct}
      />
    </div>
  );
}

/*import React, { useState, useEffect } from "react";
import Button from "../ui/Button";
import ProductManagement from "./ProductManagement";
import ProductFormModal from "./ProductFormModal";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    rating: "",
    image: ""
  });
  const [editingProduct, setEditingProduct] = useState(null);

  // ✅ 1. Fetch products from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // ✅ 2. Handle Add button
  const handleAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      rating: "",
      image: ""
    });
    setShowProductModal(true);
  };

  // ✅ 3. Handle Edit button
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm(product);
    setShowProductModal(true);
  };

  // ✅ 4. Handle Delete button
  const handleDeleteProduct = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // ✅ 5. Handle Add/Edit form submit
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingProduct
        ? `http://localhost:5000/api/products/${editingProduct._id}`
        : "http://localhost:5000/api/products";

      const method = editingProduct ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productForm),
      });

      const savedProduct = await res.json();

      if (editingProduct) {
        setProducts(products.map((p) => (p._id === savedProduct._id ? savedProduct : p)));
      } else {
        setProducts([...products, savedProduct]);
      }

      setShowProductModal(false);
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  // ✅ 6. Handle form input change
  const handleProductInputChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
        <Button onClick={handleAddProduct}>Add Product</Button>
      </div>

      <ProductManagement
        products={products}
        handleEditProduct={handleEditProduct}
        handleDeleteProduct={handleDeleteProduct}
      />

      <ProductFormModal
        showProductModal={showProductModal}
        setShowProductModal={setShowProductModal}
        productForm={productForm}
        handleProductInputChange={handleProductInputChange}
        handleProductSubmit={handleProductSubmit}
        editingProduct={editingProduct}
      />
    </div>
  );
}
*/
