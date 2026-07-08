import React from "react";

function ProductCard({ product, addToCart }) {
  console.log("Rendering:", product.title);

  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>{product.category}</p>

      <h2 className="price">
        ${product.price}
      </h2>

      <button
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default React.memo(ProductCard);