// Mock data for analytics dashboard
// This data structure is designed to easily swap with real API data

export interface StatData {
  currentHour: number;
  today: number;
  totalVisits: number;
  last7Days: number;
}

export interface BarChartDataPoint {
  date: string;
  views: number;
}

export interface HourlyDataPoint {
  hour: string;
  views: number;
}

export interface WeeklyDataPoint {
  day: string;
  views: number;
}

export interface AnalyticsData {
  stats: StatData;
  barChartData: BarChartDataPoint[];
  hourlyData: HourlyDataPoint[];
  weeklyData: WeeklyDataPoint[];
}

// Generate mock data for bar chart (30 days)
const generateBarChartData = (): BarChartDataPoint[] => {
  const data: BarChartDataPoint[] = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      views: Math.floor(Math.random() * 1000) + 100,
    });
  }
  return data;
};

// Generate mock data for hourly views (24 hours)
const generateHourlyData = (): HourlyDataPoint[] => {
  const data: HourlyDataPoint[] = [];
  for (let i = 0; i < 24; i++) {
    const hour = i === 0 ? "12 AM" : i < 12 ? `${i} AM` : i === 12 ? "12 PM" : `${i - 12} PM`;
    data.push({
      hour,
      views: Math.floor(Math.random() * 500) + 50,
    });
  }
  return data;
};

// Generate mock data for weekly views (7 days)
const generateWeeklyData = (): WeeklyDataPoint[] => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return days.map((day) => ({
    day,
    views: Math.floor(Math.random() * 3000) + 500,
  }));
};

// Calculate derived stats from mock data
const calculateStats = (): StatData => {
  const hourlyData = generateHourlyData();
  const weeklyData = generateWeeklyData();

  const currentHour = hourlyData[new Date().getHours()]?.views || 0;
  const today = hourlyData.reduce((sum, item) => sum + item.views, 0);
  const last7Days = weeklyData.reduce((sum, item) => sum + item.views, 0);
  const totalVisits = Math.floor(Math.random() * 50000) + 10000;

  return {
    currentHour,
    today,
    totalVisits,
    last7Days,
  };
};

// Main mock data object
export const mockAnalyticsData: AnalyticsData = {
  stats: calculateStats(),
  barChartData: generateBarChartData(),
  hourlyData: generateHourlyData(),
  weeklyData: generateWeeklyData(),
};
