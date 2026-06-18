import React from "react";

export default function FilterBar({ filter, setFilter }) {
  return (
    <div style={{ marginBottom: "24px" }}>
      <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
        Notification Type
      </label>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "14px",
        }}
      >
        <option value="">All</option>
        <option value="Event">Event</option>
        <option value="Result">Result</option>
        <option value="Placement">Placement</option>
      </select>
    </div>
  );
}