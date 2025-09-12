import React from "react";

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../ui/Card";
import Button from "../ui/Button";

export default function CartSummary({ cartTotal, tax, grandTotal, formatPrice, convertPrice, handleCheckout }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(convertPrice(cartTotal))}</span></div>
        <div className="flex justify-between"><span>Tax (18%)</span><span>{formatPrice(convertPrice(tax))}</span></div>
        <div className="border-t pt-2 flex justify-between font-bold"><span>Total</span><span>{formatPrice(convertPrice(grandTotal))}</span></div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleCheckout}>Proceed to Checkout</Button>
      </CardFooter>
    </Card>
  );
}
