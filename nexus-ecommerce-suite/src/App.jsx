import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import productsData from "./data/data";


function App() {
  const [products, setProducts] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const applyPromoCode = () => {
  const code = promoCode.trim().toUpperCase();

  if (code === "OAKLAND20") {
    setDiscount(0.2);
    setPromoMessage("Promo code applied: 20% off");
  } else if (code === "") {
    setDiscount(0);
    setPromoMessage("Please enter a promo code");
  } else {
    setDiscount(0);
    setPromoMessage("Invalid promo code");
  }
};

  const addToCart = (product) => {
    if (product.stock === 0) return;

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });

    setProducts((prevProducts) =>
      prevProducts.map((item) =>
        item.id === product.id
          ? { ...item, stock: item.stock - 1 }
          : item
      )
    );
  };

  const openModal = (product) => {
    setSelectedProduct(product);
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id);

    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discountAmount = subtotal * discount;
  const finalTotal = subtotal - discountAmount;
  const displayedProducts = [...products]
    .filter((product) =>
      selectedCategory === "All"
        ? true
        : product.category === selectedCategory
    )
    .sort((a, b) => {
      if (sortOrder === "lowToHigh") return a.price - b.price;
      if (sortOrder === "highToLow") return b.price - a.price;
      return 0;
    });

  return (
    <div className="app">
      <Navbar
        totalItems={totalItems}
        finalTotal={finalTotal}
        wishlistCount={wishlist.length}
      />

      <main>
        <h2>Products</h2>

        <div style={{ marginBottom: "1.5rem", display: "flex", gap: "1rem" }}>
          <select onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Audio">Audio</option>
            <option value="Accessories">Accessories</option>
            <option value="Displays">Displays</option>
          </select>

          <select onChange={(e) => setSortOrder(e.target.value)}>
            <option value="">Sort by Price</option>
            <option value="lowToHigh">Low to High</option>
            <option value="highToLow">High to Low</option>
          </select>
        </div>

        <div className="promo-section">
          <input
            type="text"
            placeholder="Enter promo code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
          />
          <button onClick={applyPromoCode}>Apply Code</button>

          {promoMessage && <p className="promo-message">{promoMessage}</p>}

          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Discount: -${discountAmount.toFixed(2)}</p>
          <p>
            <strong>Final Total: ${finalTotal.toFixed(2)}</strong>
          </p>
        </div>

        <div className="product-grid">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              openModal={openModal}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          ))}
        </div>
      </main>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          addToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;
