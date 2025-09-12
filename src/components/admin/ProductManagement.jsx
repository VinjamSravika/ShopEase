import React from "react";
import { Trash2, Edit } from "lucide-react";

import Button from "../ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";

export default function ProductManagement({ products, handleEditProduct, handleDeleteProduct }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map(product => (
            <div key={product._id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-md" />
                <div>
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.category} • {product.stock} in stock</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleEditProduct(product)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleDeleteProduct(product._id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
