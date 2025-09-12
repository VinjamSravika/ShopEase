import { useState, useEffect } from "react";

// Constants
const USER_ROLES = { ADMIN: "admin", USER: "user" };

const PRODUCT_CATEGORIES = {
  ELECTRONICS: "Electronics",
  FOOTWEAR: "Footwear",
  HOME: "Home",
  ACCESSORIES: "Accessories",
  CLOTHING: "Clothing",
  BOOKS: "Books"
};

// Mock data
const initialUsers = [
  { id: "1", username: "admin", password: "admin123", role: USER_ROLES.ADMIN },
  { id: "2", username: "user", password: "user123", role: USER_ROLES.USER }
];

const initialProducts = [
  // 30 Total Products
  { id: "1", name: "Wireless Headphones", description: "Noise-cancelling Bluetooth headphones", price: 199.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 15, image: "headphones" },
  { id: "2", name: "Running Shoes", description: "Lightweight running shoes", price: 89.99, category: PRODUCT_CATEGORIES.FOOTWEAR, stock: 30, image: "shoes" },
  { id: "3", name: "Coffee Maker", description: "Automatic drip coffee maker", price: 79.99, category: PRODUCT_CATEGORIES.HOME, stock: 8, image: "coffee-maker" },
  { id: "4", name: "Backpack", description: "Water-resistant backpack", price: 49.99, category: PRODUCT_CATEGORIES.ACCESSORIES, stock: 25, image: "backpack" },
  { id: "5", name: "Smart Watch", description: "Fitness tracker", price: 149.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 5, image: "smart-watch" },
  { id: "6", name: "Gaming Laptop", description: "High-performance gaming laptop", price: 1299.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 12, image: "laptop" },
  { id: "7", name: "Leather Jacket", description: "Premium leather motorcycle jacket", price: 249.99, category: PRODUCT_CATEGORIES.CLOTHING, stock: 18, image: "leather-jacket" },
  { id: "8", name: "Cookbook", description: "Professional chef's cookbook", price: 29.99, category: PRODUCT_CATEGORIES.BOOKS, stock: 40, image: "cookbook" },
  { id: "9", name: "Bluetooth Speaker", description: "Portable wireless speaker", price: 69.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 22, image: "speaker" },
  { id: "10", name: "Hiking Boots", description: "Waterproof hiking boots", price: 159.99, category: PRODUCT_CATEGORIES.FOOTWEAR, stock: 14, image: "hiking-boots" },
  { id: "11", name: "Table Lamp", description: "Modern LED table lamp", price: 39.99, category: PRODUCT_CATEGORIES.HOME, stock: 28, image: "table-lamp" },
  { id: "12", name: "Sunglasses", description: "Polarized UV protection sunglasses", price: 79.99, category: PRODUCT_CATEGORIES.ACCESSORIES, stock: 35, image: "sunglasses" },
  { id: "13", name: "Winter Coat", description: "Warm insulated winter coat", price: 189.99, category: PRODUCT_CATEGORIES.CLOTHING, stock: 16, image: "winter-coat" },
  { id: "14", name: "Science Fiction Novel", description: "Bestselling sci-fi adventure", price: 14.99, category: PRODUCT_CATEGORIES.BOOKS, stock: 50, image: "novel" },
  { id: "15", name: "Wireless Mouse", description: "Ergonomic wireless computer mouse", price: 34.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 42, image: "mouse" },
  { id: "16", name: "Tablet", description: "10-inch HD display tablet", price: 329.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 20, image: "tablet" },
  { id: "17", name: "Scented Candle", description: "Lavender and vanilla scented candle", price: 19.99, category: PRODUCT_CATEGORIES.HOME, stock: 60, image: "scented-candle" },
  { id: "18", name: "Leather Wallet", description: "Genuine leather bifold wallet", price: 59.99, category: PRODUCT_CATEGORIES.ACCESSORIES, stock: 45, image: "wallet" },
  { id: "19", name: "Cotton T-Shirt", description: "Soft 100% cotton t-shirt", price: 24.99, category: PRODUCT_CATEGORIES.CLOTHING, stock: 100, image: "t-shirt" },
  { id: "20", name: "Mystery Novel", description: "A thrilling whodunit story", price: 12.99, category: PRODUCT_CATEGORIES.BOOKS, stock: 75, image: "mystery-novel" },
  { id: "21", name: "Kitchen Blender", description: "High-speed blender for smoothies", price: 129.99, category: PRODUCT_CATEGORIES.HOME, stock: 18, image: "blender" },
  { id: "22", name: "Formal Shoes", description: "Classic leather oxford shoes", price: 149.99, category: PRODUCT_CATEGORIES.FOOTWEAR, stock: 22, image: "formal-shoes" },
  { id: "23", name: "VR Headset", description: "Immersive virtual reality headset", price: 399.99, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 10, image: "vr-headset" },
  { id: "24", name: "Denim Jeans", description: "Slim-fit dark wash denim jeans", price: 79.99, category: PRODUCT_CATEGORIES.CLOTHING, stock: 35, image: "jeans" },
  { id: "25", name: "Leather Belt", description: "A stylish and durable leather belt", price: 44.99, category: PRODUCT_CATEGORIES.ACCESSORIES, stock: 50, image: "leather-belt" },
  { id: "26", name: "Air Fryer", description: "5.8-quart large air fryer", price: 99.99, category: PRODUCT_CATEGORIES.HOME, stock: 15, image: "air-fryer" },
  { id: "27", name: "Biography", description: "The life story of an icon", price: 22.50, category: PRODUCT_CATEGORIES.BOOKS, stock: 30, image: "biography" },
  { id: "28", name: "Wool Scarf", description: "A warm and soft wool scarf for winter", price: 39.99, category: PRODUCT_CATEGORIES.ACCESSORIES, stock: 40, image: "scarf" },
  { id: "29", name: "Sandals", description: "Comfortable open-toe sandals", price: 55.00, category: PRODUCT_CATEGORIES.FOOTWEAR, stock: 28, image: "sandals" },
  { id: "30", name: "Camera Drone", description: "4K camera drone for aerial photography", price: 499.00, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 9, image: "drone" }
];

const allCategories = [
  "All",
  ...Object.values(PRODUCT_CATEGORIES)
];

// Product Image logic
const imageMap = {
  headphones: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200",
  shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200",
  "coffee-maker": "https://images.unsplash.com/photo-1580985528352-e6ed0f782c?auto=format&fit=crop&w=200",
  backpack: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=200",
  "smart-watch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200",
  laptop: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=200",
  "leather-jacket": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=200",
  cookbook: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=200",
  speaker: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=200",
  "hiking-boots": "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=200",
  "table-lamp": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200",
  sunglasses: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=200",
  "winter-coat": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=200",
  novel: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=200",
  mouse: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=200",
  tablet: "https://images.unsplash.com/photo-1561152042-7a2d04a69137?auto=format&fit=crop&w=200",
  "scented-candle": "https://images.unsplash.com/photo-1614398188692-74082c3a3504?auto=format&fit=crop&w=200",
  wallet: "https://images.unsplash.com/photo-1613010344405-4356e8f39b0e?auto=format&fit=crop&w=200",
  "t-shirt": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=200",
  "mystery-novel": "https://images.unsplash.com/photo-1588666301387-75ff647451a4?auto=format&fit=crop&w=200",
  blender: "https://images.unsplash.com/photo-1594212699903-ec8a69d5d852?auto=format&fit=crop&w=200",
  "formal-shoes": "https://images.unsplash.com/photo-1587590227214-8be79e959b8a?auto=format&fit=crop&w=200",
  "vr-headset": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=200",
  jeans: "https://images.unsplash.com/photo-1602293589914-95e45a207212?auto=format&fit=crop&w=200",
  "leather-belt": "https://images.unsplash.com/photo-1585951237318-9ea5e175b891?auto=format&fit=crop&w=200",
  "air-fryer": "https://images.unsplash.com/photo-1662991140225-3336428615e9?auto=format&fit=crop&w=200",
  biography: "https://images.unsplash.com/photo-1542878383-92511c1404d0?auto=format&fit=crop&w=200",
  scarf: "https://images.unsplash.com/photo-1575411832049-629aab18daa8?auto=format&fit=crop&w=200",
  sandals: "https://images.unsplash.com/photo-1603487742131-419142953b89?auto=format&fit=crop&w=200",
  drone: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=200"
};

// ===== MODIFICATION START: Updated getImg function =====
// This function now handles both full URLs and the original image keys.
const getImg = (imageIdentifier) => {
  if (typeof imageIdentifier === 'string' && imageIdentifier.startsWith('http')) {
    return imageIdentifier;
  }
  return imageMap[imageIdentifier] || "https://placehold.co/200";
};
// ===== MODIFICATION END =====

// ===== App =====
export default function App() {
  // Style object for black buttons. This is a guaranteed way to apply the style.
  const blackButtonStyle = {
    backgroundColor: 'black',
    color: 'white',
    border: 'none',
    cursor: 'pointer'
  };

  // Auth State
  const [currentUser, setCurrentUser] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [isLogin, setIsLogin] = useState(true);

  // Auth form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState(USER_ROLES.USER);

  // App state
  const [users, setUsers] = useState(initialUsers);
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Cart
  const [cart, setCart] = useState([]);
  const [showInvoice, setShowInvoice] = useState(false);

  // Product Admin
  // ===== MODIFICATION START: Updated emptyProduct for the URL field =====
  const emptyProduct = { name: "", description: "", price: 0, category: PRODUCT_CATEGORIES.ELECTRONICS, stock: 0, image: "" };
  // ===== MODIFICATION END =====
  const [newProduct, setNewProduct] = useState(emptyProduct);
  const [editingProductId, setEditingProductId] = useState(null);

  // Notifications
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });

  // Low stock
  const lowStockProducts = products.filter(p => p.stock < 10);

  // Filtering
  useEffect(() => {
    let result = products;
    if (searchTerm)
      result = result.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description.toLowerCase().includes(searchTerm.toLowerCase()));
    if (selectedCategory !== "All")
      result = result.filter(product => product.category === selectedCategory);
    setFilteredProducts(result);
  }, [products, searchTerm, selectedCategory]);

  // Notifications
  const showNote = (msg, type = "success") => {
    setNotification({ show: true, message: msg, type });
    setTimeout(() => setNotification({ show: false, message: "", type: "" }), 2800);
  };

  // Auth
  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError(null);
    const user = users.find(
      u => u.username === username && u.password === password && u.role === userType
    );
    if (user) { setCurrentUser(user); setUsername(""); setPassword(""); }
    else setAuthError("Invalid credentials.");
  };
  const handleSignup = (e) => {
    e.preventDefault();
    if (users.find(u => u.username === username)) { setAuthError("Username exists."); return }
    if (username.length < 3) { setAuthError("Min 3 char username."); return }
    if (password.length < 6) { setAuthError("Min 6 char password."); return }
    const newUser = { id: Date.now().toString(), username, password, role: userType };
    setUsers([...users, newUser]);
    setIsLogin(true); setAuthError("Account created. Login!");
    setUsername(""); setPassword("");
  };
  const handleLogout = () => { setCurrentUser(null); setCart([]); setShowInvoice(false); };

  // Cart
  const addToCart = (product) => {
    setCart((prev) => {
      const x = prev.find(i => i.product.id === product.id);
      if (x) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      else return [...prev, { product, quantity: 1 }];
    });
    showNote(product.name + " added to cart");
  };
  const removeFromCart = (id) => {
    const prod = cart.find(i => i.product.id === id);
    showNote(prod?.product.name + " removed", "error");
    setCart(prev => prev.filter(i => i.product.id !== id));
  };
  const updateCartQuantity = (id, q) => {
    if (q < 1) return;
    setCart(prev => prev.map(i => i.product.id === id ? { ...i, quantity: q } : i ));
  };
  const cartTotal = cart.reduce((tot, i) => tot + i.product.price * i.quantity, 0);

  // Product Admin
  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (editingProductId) {
      setProducts(products.map(product =>
        product.id === editingProductId ? { ...newProduct, id: editingProductId } : product
      ));
      setEditingProductId(null);
      showNote("Product updated");
    } else {
      setProducts([...products, { ...newProduct, id: "prod-" + Date.now() }]);
      showNote("Product added");
    }
    setNewProduct(emptyProduct);
  };

  // ===== MODIFICATION START: Updated editProduct function for URLs =====
  const editProduct = (product) => {
    // When editing, get the full URL (whether it's a key or already a URL)
    const imageUrl = getImg(product.image);
    setNewProduct({
      ...product,
      image: imageUrl // Make sure the form field gets the full URL
    });
    setEditingProductId(product.id);
    showNote("Editing product...");
  };
  // ===== MODIFICATION END =====

  const deleteProduct = (id) => {
    const prod = products.find(p => p.id === id);
    setProducts(products.filter(p => p.id !== id));
    showNote(prod.name + " deleted", "error");
    if (editingProductId === id) { setEditingProductId(null); setNewProduct(emptyProduct); }
  };

  // Invoice
  const handleCheckout = () => { setShowInvoice(true); showNote("Order placed!"); };
  if (showInvoice) {
    const invoiceId = `INV-${Date.now()}`;
    const date = new Date().toLocaleDateString();
    const total = cartTotal;
    return (
      <>
        <div className="fixed inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-yellow-400/30 to-pink-400/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/30 to-blue-400/30 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-r from-green-400/20 to-cyan-400/20 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
        <div className="min-h-screen py-12">
          <div className="max-w-2xl mx-auto p-6 bg-white/90 backdrop-blur-sm rounded-lg shadow-2xl">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">ShopEase</h1>
                <p className="text-gray-600">Invoice #{invoiceId}</p>
              </div>
              <div className="text-right">
                <h2 className="text-2xl font-bold text-gray-800">Invoice</h2>
                <p className="text-gray-600">{date}</p>
              </div>
            </div>
            <div className="border-t border-b border-gray-200 py-4 my-6">
              <h3 className="text-lg font-semibold mb-2">Items Purchased</h3>
              <table className="w-full">
                <thead>
                  <tr className="border-b"><th className="text-left">Item</th><th>Price</th><th>Qty</th><th>Total</th></tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.product.id} className="border-b">
                      <td className="py-3 flex items-center"><img src={getImg(item.product.image)} className="w-10 h-10" />{item.product.name}</td>
                      <td className="text-right py-3">${item.product.price.toFixed(2)}</td>
                      <td className="text-center py-3">{item.quantity}</td>
                      <td className="text-right py-3">${(item.product.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end">
              <div className="w-64">
                <div className="flex justify-between py-2"><span className="font-semibold">Subtotal:</span><span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between py-2"><span className="font-semibold">Tax (10%):</span><span>${(total * 0.1).toFixed(2)}</span></div>
                <div className="flex justify-between py-2 border-t border-gray-200 mt-2"><span className="font-bold text-lg">Total:</span><span className="font-bold text-lg">${(total * 1.1).toFixed(2)}</span></div>
              </div>
            </div>
            <div className="text-center mt-12">
              <button style={blackButtonStyle} onClick={() => { setShowInvoice(false); setCart([]); }} className="px-4 py-2 rounded mr-2 transition-colors">Back to Shopping</button>
              <button style={blackButtonStyle} className="px-4 py-2 rounded transition-colors" onClick={() => window.print()}>Print Invoice</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Login/Signup page
  if (!currentUser) return (
    <>
      <div className="fixed inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-cyan-600 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-violet-500/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-yellow-400/40 to-orange-400/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-green-400/40 to-blue-400/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md p-6 rounded-lg shadow-xl bg-white">
          <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">
            <h2 className="text-2xl font-bold text-center">{isLogin ? "Login" : "Sign Up"}</h2>
            {authError && (<div className="text-sm bg-red-100 text-red-700 p-2 rounded">{authError}</div>)}
            <div>
              <label className="block mb-1 font-bold">Username</label>
              <input value={username} onChange={e => setUsername(e.target.value)} className="border rounded px-3 py-2 w-full" required />
            </div>
            <div>
              <label className="block mb-1 font-bold">Password</label>
              <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="border rounded px-3 py-2 w-full" required />
            </div>
            <div>
              <label className="block mb-1 font-bold">User Type</label>
              <select value={userType} onChange={e => setUserType(e.target.value)} className="border rounded px-3 py-2 w-full">
                <option value={USER_ROLES.USER}>User</option>
                <option value={USER_ROLES.ADMIN}>Admin</option>
              </select>
            </div>
            <button style={blackButtonStyle} className="w-full py-2 rounded font-bold transition-colors" type="submit">{isLogin ? "Login" : "Sign Up"}</button>
          </form>
          <div className="flex justify-center mt-4">
            <button type="button" className="underline text-sm" onClick={() => { setIsLogin(!isLogin); setAuthError(null); }}>
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>
        </div>
      </div>
    </>
  );

  // Main app page
  return (
    <>
      <div className="fixed inset-0 bg-gradient-to-br from-purple-200 via-pink-100 to-indigo-200 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-300/20 to-fuchsia-300/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-r from-yellow-400/15 to-orange-400/15 rounded-full blur-3xl animate-pulse transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>
      <div className="relative">
        {notification.show && (<div className={`fixed top-4 right-4 px-4 py-2 rounded text-white z-50 font-bold shadow-lg ${notification.type === "error" ? "bg-red-500" : "bg-green-600"}`}>{notification.message}</div>)}
        <header className="bg-white/80 backdrop-blur-sm py-4 px-6 shadow-lg flex justify-between items-center sticky top-0 z-20">
          <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">ShopEase</span>
          <div>
            <span className="mr-4 text-gray-600 font-medium">Signed in as: {currentUser.username} ({currentUser.role})</span>
            <button style={blackButtonStyle} onClick={handleLogout} className="px-3 py-1 rounded transition-colors">Logout</button>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          {currentUser.role === USER_ROLES.ADMIN && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Admin Dashboard</h2>
              <form onSubmit={handleProductSubmit} className="bg-white/80 backdrop-blur-sm rounded shadow-lg p-6 mb-6 space-y-3">
                <div className="flex flex-wrap gap-4 items-center">
                  <input placeholder="Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="border rounded px-3 py-2 flex-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" required />
                  <input placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} className="border rounded px-3 py-2 flex-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" required />
                  {/* ===== MODIFICATION START: New Image URL Field ===== */}
                  <input placeholder="Image URL" type="url" value={newProduct.image} onChange={e => setNewProduct({ ...newProduct, image: e.target.value })} className="border rounded px-3 py-2 flex-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" required />
                  {/* ===== MODIFICATION END ===== */}
                  <input placeholder="Price" type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })} className="border rounded px-3 py-2 w-20 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" required />
                  <input placeholder="Stock" type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) || 0 })} className="border rounded px-3 py-2 w-20 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" required />
                  <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                    {Object.values(PRODUCT_CATEGORIES).map(c => (<option key={c}>{c}</option>))}
                  </select>
                  <button style={blackButtonStyle} className="px-5 py-2 rounded transition-all transform hover:scale-105" type="submit">{editingProductId ? "Update" : "Add"}</button>
                  {editingProductId && (<button style={blackButtonStyle} type="button" onClick={() => { setEditingProductId(null); setNewProduct(emptyProduct); }} className="rounded px-3 py-2 transition-colors">Cancel</button>)}
                </div>
              </form>
              {lowStockProducts.length > 0 && (
                <div className="bg-yellow-50/80 backdrop-blur-sm border-l-4 border-yellow-500 rounded mb-4 p-4">
                  <span className="font-bold mr-2">Low Stock:</span>
                  {lowStockProducts.map(product => (<span key={product.id} className="mr-2">{product.name} ({product.stock} left)</span>))}
                </div>
              )}
            </div>
          )}
          <section>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{currentUser.role === USER_ROLES.ADMIN ? "All Products" : "Our Products"}</h2>
              <div className="flex gap-2">
                <input placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="border rounded px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="border rounded px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                  {allCategories.map(c => (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white/80 backdrop-blur-sm shadow-lg rounded-lg p-4 flex flex-col hover:shadow-2xl hover:bg-white/90 transition-all transform hover:scale-105">
                  <img src={getImg(product.image)} className="w-32 h-32 mx-auto rounded mb-2 object-cover shadow-md" alt={product.name} />
                  <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                  <div className="text-sm text-gray-500 mb-2 flex-grow">{product.description}</div>
                  <div className="text-md font-bold mb-1 text-green-600">${product.price.toFixed(2)}</div>
                  <div className="text-xs mb-2">{product.category} | <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>{product.stock > 0 ? `${product.stock} left` : "Out of stock"}</span></div>
                  {currentUser.role === USER_ROLES.USER && (
                    <button style={blackButtonStyle} className="font-semibold px-3 py-1 rounded transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed" disabled={product.stock === 0} onClick={() => addToCart(product)}>{product.stock === 0 ? "Out of Stock" : "Add to Cart"}</button>
                  )}
                  {currentUser.role === USER_ROLES.ADMIN && (
                    <div className="flex mt-2 gap-2">
                      <button style={blackButtonStyle} className="px-3 py-1 rounded transition-colors text-sm flex-1" onClick={() => editProduct(product)}>Edit</button>
                      <button style={blackButtonStyle} className="px-3 py-1 rounded transition-colors text-sm flex-1" onClick={() => deleteProduct(product.id)}>Delete</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
          {currentUser.role === USER_ROLES.USER && (
            <section className="mt-8">
              <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Cart</h2>
              {cart.length === 0 ? (
                <div className="bg-white/80 backdrop-blur-sm rounded shadow-lg p-6 text-center text-gray-500">Cart is empty</div>
              ) : (
                <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-lg p-4">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex items-center border-b py-2">
                      <img src={getImg(item.product.image)} className="w-10 h-10 rounded mr-3 object-cover" />
                      <div className="flex-1">
                        <span className="font-bold">{item.product.name}</span>
                        <span className="mx-2 text-green-600">${item.product.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button style={blackButtonStyle} className="px-2 py-1 rounded transition-colors" onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}>-</button>
                        <span className="mx-2">{item.quantity}</span>
                        <button style={blackButtonStyle} className="px-2 py-1 rounded transition-colors" onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}>+</button>
                      </div>
                      <button style={blackButtonStyle} className="ml-4 px-2 py-1 rounded transition-colors" onClick={() => removeFromCart(item.product.id)}>Remove</button>
                    </div>
                  ))}
                  <div className="pt-3 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-lg">Total: </span>
                      <span className="font-bold text-lg text-green-600">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button style={blackButtonStyle} className="px-5 py-2 rounded transition-all transform hover:scale-105" onClick={handleCheckout}>Checkout</button>
                  </div>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </>
  );
}