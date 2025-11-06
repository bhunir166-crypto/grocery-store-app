import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search } from "lucide-react";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/order", label: "My Orders" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <nav
      style={{
        backgroundColor: "#2c5530",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: "white",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <ShoppingCart size={20} style={{ marginRight: "0.5rem" }} />
        FreshMart
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "white",
          borderRadius: "25px",
          padding: "0.5rem 1rem",
          minWidth: "300px",
          maxWidth: "400px",
          flex: 1,
          margin: "0 2rem",
        }}
      >
        <Search size={18} style={{ color: "#6c757d", marginRight: "0.5rem" }} />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            border: "none",
            outline: "none",
            flex: 1,
            fontSize: "0.9rem",
            backgroundColor: "transparent",
          }}
        />
      </form>

      <div
        style={{
          display: "flex",
          gap: "0.7rem",
          alignItems: "center",
        }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "0.8rem",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              transition: "all 0.3s ease",
              position: "relative",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#4a7c59";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.transform = "translateY(0)";
            }}
          >
            {link.label}
          </Link>
        ))}

        <Link
          to="/cart"
          style={{
            backgroundColor: "#4a7c59",
            padding: "0.5rem 1rem",
            borderRadius: "20px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            textDecoration: "none",
            display: "inline-block"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#5a8c63";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#4a7c59";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
          }}
        >
          <span
            style={{
              color: "white",
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <ShoppingCart size={16} />
            Cart
          </span>
        </Link>

        <div
          style={{
            backgroundColor: "#4a7c59",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#ffffff";
            e.currentTarget.style.color = "#2c5530";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#4a7c59";
            e.currentTarget.style.color = "white";
          }}
        >
          <User size={20} style={{ color: "inherit" }} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
