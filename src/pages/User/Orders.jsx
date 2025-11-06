import React, { useState } from "react";
import OrdersCard from "../../components/OrdersCard";

const Orders = () => {
  const sampleOrders = [
    {
      id: "ORD001",
      date: "Jan 15, 2024",
      status: "Delivered",
      total: "1,299",
      items: ["Apples", "Bread", "Milk", "Eggs", "Butter"]
    },
    {
      id: "ORD002",
      date: "Jan 18, 2024",
      status: "In Transit",
      total: "850",
      items: ["Bananas", "Yogurt", "Cheese"]
    },
    {
      id: "ORD003",
      date: "Jan 20, 2024",
      status: "Processing",
      total: "2,150",
      items: ["Chicken", "Rice", "Vegetables", "Olive Oil", "Pasta", "Tomatoes"]
    },
    {
      id: "ORD004",
      date: "Jan 22, 2024",
      status: "Delivered",
      total: "675",
      items: ["Orange Juice", "Cereal"]
    }
  ];

  const [selectedStatus, setSelectedStatus] = useState("All");
  const statuses = ["All", "Processing", "In Transit", "Delivered"];

  const filteredOrders = selectedStatus === "All" 
    ? sampleOrders 
    : sampleOrders.filter(order => order.status === selectedStatus);

  return (
    <div>
      <div style={{
        backgroundColor: "white",
        padding: "2rem",
        borderBottom: "1px solid #e9ecef"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: "25px",
                border: "2px solid #2c5530",
                backgroundColor: selectedStatus === status ? "#2c5530" : "white",
                color: selectedStatus === status ? "white" : "#2c5530",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "0.9rem",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                if (selectedStatus !== status) {
                  e.target.style.backgroundColor = "#2c5530";
                  e.target.style.color = "white";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedStatus !== status) {
                  e.target.style.backgroundColor = "white";
                  e.target.style.color = "#2c5530";
                }
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
      
      <OrdersCard orders={filteredOrders} />
    </div>
  );
};

export default Orders;