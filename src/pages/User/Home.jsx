import React from "react";
import Hero from "../../components/Hero";
import ProductCard from "../../components/ProductCard";
import { SAMPLE_PRODUCTS } from "../../utils/constants";
function HomePage() {
  const featuredProducts = SAMPLE_PRODUCTS.slice(0, 6);
  const categories = [
    { name: "Fruits", icon: "🍎" },
    { name: "Vegetables", icon: "🥦" },
    { name: "Dairy", icon: "🥛" },
    { name: "Meat", icon: "🍗" },
    { name: "Bakery", icon: "🍞" },
    { name: "Beverages", icon: "🧃" },
    { name: "Snacks", icon: "🍿" },
    { name: "Frozen", icon: "🧊" }
  ];

  return (
    <div>
      <Hero />
      {/* Featured Products Section */}
      <section
        style={{
          padding: "4rem 2rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "3rem",
            color: "#2c5530",
          }}
        >
          Featured Products
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section
        style={{
          padding: "4rem 2rem",
          backgroundColor: "#f8f9fa",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "3rem",
            color: "#2c5530",
          }}
        >
          Categories
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {categories.map((category, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "2rem",
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                cursor: "pointer",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                {category.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  color: "#2c5530",
                }}
              >
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
