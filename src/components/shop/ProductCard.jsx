import React from "react";
import { AlertTriangle, Star } from "lucide-react";

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

export default function ProductCard({ product, addToCart, formatPrice, convertPrice }) {
  const renderRating = (rating) => (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} key={i} />
      ))}
      <span className="ml-1 text-sm text-gray-600">{rating}</span>
    </div>
  );

  return (
    <Card className="flex flex-col">
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-t-lg" />
        {product.stock < 5 && (
          <Badge className="absolute top-2 right-2 bg-red-500 text-white">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Low Stock
          </Badge>
        )}
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <div className="flex justify-between items-center">
          <span className="font-bold text-lg text-black">{formatPrice(convertPrice(product.price))}</span>
          {renderRating(product.rating)}
        </div>
      </CardHeader>

      <CardContent className="pb-2 flex-grow">
        <p className="text-gray-600 text-sm">{product.description}</p>
        <div className="mt-2 flex items-center justify-between">
          <Badge variant="secondary">{product.category}</Badge>
          <span className="text-sm text-gray-500">{product.stock} in stock</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full" disabled={product.stock === 0} onClick={() => addToCart(product)}>
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  );
}
