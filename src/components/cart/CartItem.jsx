import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

import { Card, CardContent } from "../ui/Card";
import Button from "../ui/Button";

export default function CartItem({ item, updateQuantity, removeFromCart, formatPrice, convertPrice }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-4">
        <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
        <div className="flex-grow">
          <h3 className="font-medium">{item.product.name}</h3>
          <p className="text-sm text-gray-500">{item.product.category}</p>
          <p className="font-bold text-black">{formatPrice(convertPrice(item.product.price))}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}> <Minus className="w-4 h-4" /> </Button>
          <span className="w-8 text-center">{item.quantity}</span>
          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.product.id, item.quantity + 1)} disabled={item.quantity >= item.product.stock}> <Plus className="w-4 h-4" /> </Button>
        </div>
        <div className="text-right">
          <p className="font-medium">{formatPrice(convertPrice(item.product.price * item.quantity))}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.product.id)}>
          <Trash2 className="w-4 h-4 text-red-500" />
        </Button>
      </CardContent>
    </Card>
  );
}
