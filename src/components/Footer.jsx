import React from "react";
import {
  ShoppingCart,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const linkStyle = {
    color: "#b8d4be",
    textDecoration: "none",
    transition: "color 0.3s ease",
    cursor: "pointer",
  };

  const linkHoverStyle = {
    color: "#ffffff",
  };

  return (
    <footer
      style={{
        backgroundColor: "#2c5530",
        color: "#b8d4be",
        padding: "3rem 2rem 1rem",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem",
          marginBottom: "2rem",
        }}
      >
        <div>
          <h3
            style={{
              color: "white",
              marginBottom: "1rem",
              fontSize: "1.2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <ShoppingCart size={20} /> FreshMart
          </h3>
          <p style={{ lineHeight: "1.6", fontSize: "0.9rem" }}>
            Your trusted grocery store delivering fresh, quality products to
            your doorstep.
          </p>
        </div>

        <div>
          <h4
            style={{ color: "white", marginBottom: "1rem", fontSize: "1rem" }}
          >
            Quick Links
          </h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <a
              href="/"
              style={linkStyle}
              onMouseEnter={(e) =>
                (e.target.style.color = linkHoverStyle.color)
              }
              onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
            >
              Home
            </a>
            <a
              href="/products"
              style={linkStyle}
              onMouseEnter={(e) =>
                (e.target.style.color = linkHoverStyle.color)
              }
              onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
            >
              Products
            </a>
            <a
              href="/categories"
              style={linkStyle}
              onMouseEnter={(e) =>
                (e.target.style.color = linkHoverStyle.color)
              }
              onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
            >
              Categories
            </a>
          </div>
        </div>

        <div>
          <h4
            style={{ color: "white", marginBottom: "1rem", fontSize: "1rem" }}
          >
            Contact Info
          </h4>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              fontSize: "0.9rem",
            }}
          >
            <span
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Phone size={16} /> +1 (555) 123-4567
            </span>
            <span
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Mail size={16} /> info@freshmart.com
            </span>
            <span
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <MapPin size={16} /> 123 Market Street, City
            </span>
          </div>
        </div>

        <div>
          <h4
            style={{ color: "white", marginBottom: "1rem", fontSize: "1rem" }}
          >
            Follow Us
          </h4>
          <div style={{ display: "flex", gap: "1rem" }}>
            {[Facebook, Instagram, Twitter].map((Icon, index) => (
              <div
                key={index}
                style={{
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                  display: "inline-block",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.2)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <Icon size={24} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid #4a7c59",
          paddingTop: "1rem",
          textAlign: "center",
          fontSize: "0.8rem",
        }}
      >
        <p>&copy; 2024 FreshMart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
