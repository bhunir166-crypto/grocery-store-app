import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../../components/ProductCard";
import { SAMPLE_PRODUCTS } from "../../utils/constants";
import { Search, ShoppingBag } from "lucide-react";

export const ProductsPage = () => {
  const [products] = useState(SAMPLE_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const location = useLocation();

  const categories = [
    "All",
    ...new Set(SAMPLE_PRODUCTS.map((product) => product.category)),
  ];

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const searchQuery = searchParams.get("search");

    if (searchQuery) {
      setIsSearching(true);
      const results = SAMPLE_PRODUCTS.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
      setSelectedCategory("All");
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, [location.search]);

  const filteredProducts = isSearching
    ? searchResults
    : selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const getSearchQuery = () => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get("search") || "";
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          color: "#2c5530",
          marginBottom: "1rem",
          textAlign: "center",
        }}
      >
        {isSearching
          ? `Search Results for "${getSearchQuery()}"`
          : "Our Products"}
      </h1>

      {isSearching && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "2rem",
            color: "#6c757d",
          }}
        >
          {searchResults.length} product{searchResults.length !== 1 ? "s" : ""}{" "}
          found
        </div>
      )}

      {/* Category Filter - Hide when searching */}
      {!isSearching && (
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginBottom: "3rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "20px",
                border: "none",
                backgroundColor:
                  selectedCategory === category ? "#2c5530" : "#f0f0f0",
                color: selectedCategory === category ? "white" : "#333",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category) {
                  e.target.style.backgroundColor = "#4a7c59";
                  e.target.style.color = "white";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category) {
                  e.target.style.backgroundColor = "#f0f0f0";
                  e.target.style.color = "#333";
                }
              }}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Products Grid or No Results */}
      {filteredProducts.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : isSearching ? (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            color: "#6c757d",
          }}
        >
          <Search
            size={64}
            style={{ marginBottom: "1rem", color: "#d0d0d0" }}
          />
          <h3 style={{ color: "#2c5530", marginBottom: "0.5rem" }}>
            No products found
          </h3>
          <p>Try searching with different keywords or browse our categories.</p>
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            color: "#6c757d",
          }}
        >
          <ShoppingBag
            size={64}
            style={{ marginBottom: "1rem", color: "#d0d0d0" }}
          />
          <h3 style={{ color: "#2c5530", marginBottom: "0.5rem" }}>
            No products available
          </h3>
          <p>Check back later for new products.</p>
        </div>
      )}
    </div>
  );
};
