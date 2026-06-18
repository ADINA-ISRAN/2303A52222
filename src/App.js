import React, { useEffect, useState } from "react";
import NotificationCard from "./Components/Notificationcard";
import FilterBar from "./Components/Filterbar";
import { fetchNotifications } from "./services/api";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchNotifications(
        1,
        100,
        ""
      );

      setNotifications(data);
    } catch (err) {
      setError("Failed to fetch notifications");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredNotifications = filter
    ? notifications.filter(
        (notification) =>
          notification.Type === filter
      )
    : notifications;

  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "16px" }}>
        Campus Notifications
      </h1>

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      {loading && (
        <div style={{ textAlign: "center", marginTop: "32px" }}>
          <p>Loading...</p>
        </div>
      )}

      {error && (
        <div style={{ padding: "16px", backgroundColor: "#ffebee", color: "#c62828", borderRadius: "4px", marginTop: "16px" }}>
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        filteredNotifications.map(
          (item, index) => (
            <NotificationCard
              key={index}
              item={item}
            />
          )
        )}

      {!loading &&
        filteredNotifications.length === 0 && (
          <p style={{ textAlign: "center", marginTop: "24px" }}>
            No notifications found.
          </p>
        )}
    </div>
  );
}

export default App;