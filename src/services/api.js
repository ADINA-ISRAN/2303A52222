import axios from "axios";

const BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

const TOKEN = "2303a52222";

const getAuthHeaders = () => {
  const token =
    process.env.REACT_APP_API_TOKEN ||
    window.localStorage.getItem("authToken") ||
    TOKEN;

  if (!token) {
    return {};
  }

  return {
    Authorization: token.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`,
  };
};

export const fetchNotifications = async (
  page,
  limit,
  type
) => {
  let url = `${BASE_URL}?page=${page}&limit=${limit}`;

  if (type) {
    url += `&notification_type=${type}`;
  }

  const response = await axios.get(url, {
    headers: getAuthHeaders(),
  });

  return response.data.notifications;
};