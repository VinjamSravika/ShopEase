import React from "react";
import { ShoppingCart } from "lucide-react";

import Button from "../ui/Button";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartView({ cart, updateQuantity, removeFromCart, formatPrice, convertPrice, cartTotal, tax, grandTotal, handleCheckout, setView }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 mx-auto text-gray-300" />
          <p className="mt-4 text-gray-500">Your cart is empty</p>
          <Button className="mt-4" onClick={() => setView("shop")}>Continue Shopping</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map(item => (
                <CartItem key={item.product.id} item={item} updateQuantity={updateQuantity} removeFromCart={removeFromCart} formatPrice={formatPrice} convertPrice={convertPrice} />
              ))}
            </div>
          </div>
          <div>
            <CartSummary cartTotal={cartTotal} tax={tax} grandTotal={grandTotal} formatPrice={formatPrice} convertPrice={convertPrice} handleCheckout={handleCheckout} />
          </div>
        </div>
      )}
    </div>
  );
}
