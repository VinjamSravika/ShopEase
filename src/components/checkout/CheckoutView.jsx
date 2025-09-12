import React from "react";

import Badge from "../ui/Badge";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../ui/Card";
import Button from "../ui/Button";

export default function CheckoutView({ orders, setView, formatPrice, convertPrice }) {
  if (!orders.length) return null;

  const order = orders[orders.length - 1];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Confirmation</h2>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Order Details</span>
            <Badge className="bg-green-500 text-white">Confirmed</Badge>
          </CardTitle>
          <p className="text-gray-500">Order ID: {order.id}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Items Purchased</h3>
              {order.items.map(item => (
                <div key={item.product.id} className="flex justify-between">
                  <span>{item.product.name} x {item.quantity}</span>
                  <span>{formatPrice(convertPrice(item.product.price * item.quantity))}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(convertPrice(order.subtotal))}</span></div>
              <div className="flex justify-between"><span>Tax (18%)</span><span>{formatPrice(convertPrice(order.tax))}</span></div>
              <div className="flex justify-between font-bold text-lg"><span>Total</span><span>{formatPrice(convertPrice(order.total))}</span></div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-3">
          <Button onClick={() => setView("shop")}>Continue Shopping</Button>
          <Button variant="outline" onClick={() => setView("cart")}>View Cart</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
