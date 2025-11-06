import React from "react";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
      }}
    >
      <div
        style={{
          width: "100%",
          height: "200px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          marginBottom: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "3rem",
        }}
      >
        <ShoppingCart />
      </div>

      <h3
        style={{
          fontSize: "1.2rem",
          fontWeight: "bold",
          color: "#2c5530",
          marginBottom: "0.5rem",
        }}
      >
        {product.name}
      </h3>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "0.5rem",
        }}
      >
        <Star size={16} style={{ color: "#ffc107", fill: "#ffc107" }} />
        <span style={{ fontSize: "0.9rem", color: "#666" }}>
          {product.rating}
        </span>
        <span
          style={{
            fontSize: "0.8rem",
            color: "#999",
            marginLeft: "auto",
          }}
        >
          {product.category}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "1rem",
        }}
      >
        <span
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#2c5530",
          }}
        >
          ₹{product.price}
        </span>

        <button
          onClick={handleAddToCart}
          style={{
            backgroundColor: "#4a7c59",
            color: "white",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#5a8c63")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4a7c59")}
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
