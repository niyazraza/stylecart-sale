import "./ProductList.css";

const ProductList = ({ products, addToCart }) => {
  return (
    <div className="product-list">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <img src={p.image} alt={p.title} className="product-img" />

          <h3 className="product-title">{p.title}</h3>

          <p className="product-desc">
            {p.description.slice(0, 100)}...
          </p>

          <p className="product-price">
            <strong>₹{p.price}</strong>
          </p>

          {/* ✅ Add to cart button working */}
          <button
            className="add-to-cart"
            onClick={() => addToCart(p)}
          >
            🛒 Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
