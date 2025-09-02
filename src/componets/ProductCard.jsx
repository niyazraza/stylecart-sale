import React from "react";

const ProductCard = ({ product, addToCart }) => {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating); // ⭐ full stars
    const halfStar = rating % 1 >= 0.5;   // ⭐ half star
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0); // ⭐ empty stars

    let stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fas fa-star text-yellow-500"></i>);
    }
    if (halfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-yellow-500"></i>);
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-yellow-500"></i>);
    }

    return stars;
  };

  return (
    <div className="product-card p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition">
      {/* Product Image */}
      <div className="product-image flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="product-info mt-3">
        <div className="text-sm text-gray-500">{product.category}</div>
        <h3 className="product-title text-lg font-semibold line-clamp-2">
          {product.title}
        </h3>
        <p className="product-description text-gray-600 text-sm line-clamp-2">
          {product.description.substring(0, 80)}...
        </p>

        {/* Rating */}
        <div className="product-rating flex items-center mt-2">
          <div className="stars flex">{renderStars(product.rating.rate)}</div>
          <div className="count text-gray-500 text-sm ml-2">
            ({product.rating.count})
          </div>
        </div>

        {/* Price + Add to Cart */}
        <div className="flex items-center justify-between mt-3">
          <div className="product-price text-xl font-bold text-green-600">
            ₹{product.price}
          </div>
          <button
            className="add-to-cart-btn bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            onClick={() => addToCart(product)} // ✅ fix: full product bhejna hai
          >
            <i className="fas fa-shopping-cart"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
