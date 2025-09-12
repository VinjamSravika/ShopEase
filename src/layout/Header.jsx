import React from "react";
import { ShoppingCart, Search, IndianRupee, DollarSign, User } from "lucide-react";

import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";

export default function Header({ cart, searchTerm, setSearchTerm, currency, setCurrency, view, setView }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <ShoppingCart className="text-black" />
          <h1 className="text-2xl font-bold text-gray-800">ShopEase</h1>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button variant={currency === "INR" ? "default" : "outline"} size="sm" onClick={() => setCurrency("INR")}>
              <IndianRupee className="w-4 h-4 mr-1" />
              INR
            </Button>
            <Button variant={currency === "USD" ? "default" : "outline"} size="sm" onClick={() => setCurrency("USD")}>
              <DollarSign className="w-4 h-4 mr-1" />
              USD
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant={view === "shop" ? "default" : "outline"} onClick={() => setView("shop")}>Shop</Button>
          <Button
            variant={view === "cart" ? "default" : "outline"}
            onClick={() => setView("cart")}
            className="relative"
          >
            Cart
            {cart.length > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white">
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </Badge>
            )}
          </Button>
          <Button variant={view === "admin" ? "default" : "outline"} onClick={() => setView("admin")}>Admin</Button>
          <Button variant={view === "profile" ? "default" : "outline"} onClick={() => setView("profile")}>
            <User className="w-4 h-4 mr-2" />
            Profile
          </Button>
        </div>
      </div>
    </header>
  );
}
