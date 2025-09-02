import { useEffect, useState } from "react";
import ProductList from "./componets/ProductList";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]); // ✅ cart state

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const categories = ["all", "men's clothing", "jewelery", "electronics", "women's clothing"];

  const filteredProducts = products.filter((p) => {
    const matchCategory = category === "all" || p.category === category;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // ✅ Add to cart function
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>StyleCart</h1>
        <p>Shop Smart, Save More – All in One Store</p>
        <div className="cart-info">
          🛒 Cart Items: {cart.length}
        </div>
      </header>

      {/* Filters */}
      <div className="filters">
        <p>Filter by Category:</p>
        <div className="categories">
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Products */}
      <ProductList products={filteredProducts} addToCart={addToCart} /> 
      {/* ✅ pass addToCart here */}
    </div>
  );
}

export default App;
