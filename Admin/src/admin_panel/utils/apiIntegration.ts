/// <reference types="vite/client" />

// Stub API functions - Dashboard uses mock data only
// These functions are not used since USE_REAL_API is false

export const API_BASE_URL = import.meta.env.VITE_API_URL;

// Stub functions that do nothing

export const fetchStats = async () => {
  const res = await fetch(`${API_BASE_URL}/api/analytics/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return await res.json();
};


export const fetchBarChartData = async (period: "7days" | "30days" | "60days" = "30days") => {
  const res = await fetch(`${API_BASE_URL}/api/analytics/bar?period=${period}`);
  if (!res.ok) throw new Error("Failed to fetch bar chart data");
  return await res.json();
};


export const fetchHourlyData = async () => {
  const res = await fetch(`${API_BASE_URL}/api/analytics/hourly`);
  if (!res.ok) throw new Error("Failed to fetch hourly data");
  return await res.json();
};


export const fetchWeeklyData = async () => {
  const res = await fetch(`${API_BASE_URL}/api/analytics/weekly`);
  if (!res.ok) throw new Error("Failed to fetch weekly data");
  return await res.json();
};


export const resetAnalyticsData = async () => {
  const res = await fetch(`${API_BASE_URL}/api/analytics/reset`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to reset analytics data");
  return await res.json();
};
