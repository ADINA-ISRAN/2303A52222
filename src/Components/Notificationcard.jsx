import React from "react";

export default function NotificationCard({
  item,
}) {
  return (
    <div
      style={{
        marginBottom: "16px",
        padding: "16px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
        {item.Type}
      </h3>

      <p style={{ margin: "0 0 8px 0", fontSize: "14px" }}>
        {item.Message}
      </p>

      <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>
        {item.Timestamp}
      </p>
    </div>
  );
}