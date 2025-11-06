import React from "react";
import { Package, Clock, CheckCircle, Truck, ShoppingBag } from "lucide-react";

const OrdersCard = ({ orders }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle size={16} />;
      case "In Transit":
        return <Truck size={16} />;
      case "Processing":
        return <Clock size={16} />;
      default:
        return <Package size={16} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "#28a745";
      case "In Transit":
        return "#007bff";
      case "Processing":
        return "#ffc107";
      case "Pending":
        return "#fd7e14";
      default:
        return "#6c757d";
    }
  };

  if (!orders || orders.length === 0) {
    return (
      <div
        style={{
          padding: "4rem 2rem",
          textAlign: "center",
          backgroundColor: "#f8f9fa",
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ShoppingBag
          size={64}
          style={{ color: "#6c757d", marginBottom: "1rem" }}
        />
        <h2 style={{ color: "#2c5530", marginBottom: "0.5rem" }}>
          No Orders Yet
        </h2>
        <p style={{ color: "#6c757d" }}>
          Start shopping to see your orders here!
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "2rem",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
      }}
    >
      <h2
        style={{
          marginBottom: "2rem",
          textAlign: "center",
          color: "#2c5530",
          fontSize: "2rem",
          fontWeight: "bold",
        }}
      >
        Your Orders
      </h2>
      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "1.5rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
                paddingBottom: "0.5rem",
                borderBottom: "1px solid #e9ecef",
              }}
            >
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  color: "#2c5530",
                }}
              >
                Order #{order.id}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  color: getStatusColor(order.status),
                  fontWeight: "bold",
                  fontSize: "0.9rem",
                }}
              >
                {getStatusIcon(order.status)}
                {order.status}
              </div>
            </div>

            <div
              style={{
                fontSize: "0.9rem",
                color: "#6c757d",
                marginBottom: "1rem",
              }}
            >
              Ordered on {order.date}
            </div>

            {/* Product Images Placeholder */}
            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                marginBottom: "1rem",
                flexWrap: "wrap",
              }}
            >
              {Array(Math.min(order.items?.length || 3, 4))
                .fill()
                .map((_, index) => (
                  <div
                    key={index}
                    style={{
                      width: "60px",
                      height: "60px",
                      backgroundColor: "#f0f0f0",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #e9ecef",
                    }}
                  >
                    <Package size={24} style={{ color: "#6c757d" }} />
                  </div>
                ))}
              {(order.items?.length || 0) > 4 && (
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#2c5530",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                  }}
                >
                  +{(order.items?.length || 0) - 4}
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "1rem",
                paddingTop: "1rem",
                borderTop: "1px solid #e9ecef",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    color: "#2c5530",
                  }}
                >
                  ₹{order.total}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#6c757d" }}>
                  {order.items?.length || 0} item
                  {(order.items?.length || 0) !== 1 ? "s" : ""}
                </div>
              </div>
              <button
                style={{
                  backgroundColor: "#2c5530",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "0.5rem 1rem",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#1e3a21")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor = "#2c5530")
                }
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersCard;
