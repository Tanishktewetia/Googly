// Stub API functions - Dashboard uses mock data only
// These functions are not used since USE_REAL_API is false

export const API_BASE_URL = "http://localhost:5002";

// Stub functions that do nothing
export const fetchStats = async () => {
  return { currentHour: 0, today: 0, totalVisits: 0, last7Days: 0 };
};

export const fetchBarChartData = async (period: "7days" | "30days" | "60days" = "30days") => {
  return [];
};

export const fetchHourlyData = async () => {
  return [];
};

export const fetchWeeklyData = async () => {
  return [];
};

export const resetAnalyticsData = async () => {
  return { success: true };
};
