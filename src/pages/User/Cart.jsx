import React, { useState } from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Fresh Organic Apples",
      price: 299,
      quantity: 2,
      image: "/api/placeholder/80/80",
      category: "Fruits",
    },
    {
      id: 2,
      name: "Whole Wheat Bread",
      price: 45,
      quantity: 1,
      image: "/api/placeholder/80/80",
      category: "Bakery",
    },
    {
      id: 3,
      name: "Fresh Milk (1L)",
      price: 65,
      quantity: 3,
      image: "/api/placeholder/80/80",
      category: "Dairy",
    },
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 500 ? 0 : 40;
  const total = subtotal + shipping;

  const CartItem = ({ item }) => (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        display: "flex",
        gap: "1rem",
        alignItems: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginBottom: "1rem",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
      }}
    >
      <div
        style={{
          backgroundColor: "#f0f0f0",
          width: "80px",
          height: "80px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid #e9ecef",
        }}
      >
        <ShoppingBag size={32} style={{ color: "#6c757d" }} />
      </div>

      <div style={{ flex: 1 }}>
        <h4
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "1.1rem",
            fontWeight: "bold",
            color: "#2c5530",
          }}
        >
          {item.name}
        </h4>
        <p
          style={{
            margin: "0 0 0.5rem 0",
            fontSize: "0.9rem",
            color: "#6c757d",
          }}
        >
          {item.category}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "1rem",
            fontWeight: "bold",
            color: "#2c5530",
          }}
        >
          ₹{item.price}
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          style={{
            backgroundColor: "#4a7c59",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background-color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#2c5530")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4a7c59")}
        >
          <Minus size={16} />
        </button>

        <span
          style={{
            minWidth: "40px",
            textAlign: "center",
            fontSize: "1.1rem",
            fontWeight: "bold",
            color: "#2c5530",
          }}
        >
          {item.quantity}
        </span>

        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          style={{
            backgroundColor: "#4a7c59",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background-color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#2c5530")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4a7c59")}
        >
          <Plus size={16} />
        </button>

        <button
          onClick={() => removeItem(item.id)}
          style={{
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            cursor: "pointer",
            marginLeft: "0.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background-color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#c82333")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#dc3545")}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );

  if (cartItems.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f8f9fa",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <div
          style={{
            textAlign: "center",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "3rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            maxWidth: "400px",
          }}
        >
          <ShoppingCart
            size={64}
            style={{ color: "#d0d0d0", marginBottom: "1rem" }}
          />
          <h2 style={{ color: "#2c5530", marginBottom: "1rem" }}>
            Your cart is empty
          </h2>
          <p style={{ color: "#6c757d", marginBottom: "2rem" }}>
            Add some products to get started!
          </p>
          <Link
            to="/products"
            style={{
              backgroundColor: "#2c5530",
              color: "white",
              textDecoration: "none",
              padding: "0.75rem 2rem",
              borderRadius: "8px",
              display: "inline-block",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#1e3a21")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#2c5530")}
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <Link
            to="/products"
            style={{
              color: "#2c5530",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem",
              borderRadius: "8px",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#e9ecef")}
            onMouseLeave={(e) =>
              (e.target.style.backgroundColor = "transparent")
            }
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
        </div>

        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#2c5530",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <ShoppingCart size={36} />
          Shopping Cart ({cartItems.length})
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 350px",
            gap: "2rem",
            "@media (max-width: 768px)": {
              gridTemplateColumns: "1fr",
            },
          }}
        >
          <div>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "2rem",
              height: "fit-content",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              position: "sticky",
              top: "2rem",
            }}
          >
            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: "bold",
                marginBottom: "1.5rem",
                color: "#2c5530",
              }}
            >
              Order Summary
            </h3>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
                fontSize: "1rem",
              }}
            >
              <span>Subtotal ({cartItems.length} items):</span>
              <span>₹{subtotal}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
                fontSize: "1rem",
              }}
            >
              <span>Shipping:</span>
              <span style={{ color: shipping === 0 ? "#28a745" : "inherit" }}>
                {shipping === 0 ? "FREE" : `₹${shipping}`}
              </span>
            </div>

            {subtotal < 500 && (
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#6c757d",
                  marginBottom: "1rem",
                  padding: "0.5rem",
                  backgroundColor: "#f8f9fa",
                  borderRadius: "6px",
                }}
              >
                Add ₹{500 - subtotal} more for free shipping!
              </p>
            )}

            <hr
              style={{
                margin: "1rem 0",
                border: "none",
                borderTop: "2px solid #e9ecef",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.2rem",
                fontWeight: "bold",
                marginBottom: "2rem",
                color: "#2c5530",
              }}
            >
              <span>Total:</span>
              <span>₹{total}</span>
            </div>

            <Link
              to="/checkout"
              style={{
                backgroundColor: "#2c5530",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "1rem 0.2rem",
                width: "100%",
                fontSize: "1.1rem",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "background-color 0.3s ease",
                marginBottom: "1rem",
                textDecoration: "none",
                display: "block",
                textAlign: "center",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#1e3a21")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2c5530")}
            >
              Proceed to Checkout
            </Link>

            <p
              style={{
                fontSize: "0.8rem",
                color: "#6c757d",
                textAlign: "center",
                margin: 0,
              }}
            >
              Secure checkout with SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
