
import express from 'express';
const router = express.Router();
import supabase from '../config/supabase.js';

// Reset analytics data (delete all page views)
router.post('/reset', async (req, res) => {
  try {
    const { error } = await supabase.from('page_views').delete().neq('id', 0); // delete all rows
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Log a page view
router.post('/view', async (req, res) => {
  try {
    const { page, user_agent, referrer, ip_address } = req.body;
    const { error } = await supabase.from('page_views').insert([
      { page, user_agent, referrer, ip_address }
    ]);
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get summary stats
router.get('/stats', async (req, res) => {
  try {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const hourStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours());
    const last7DaysStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);

    // totalVisits
    const { count: totalVisits, error: totalError } = await supabase.from('page_views').select('*', { count: 'exact', head: true });
    if (totalError) throw totalError;

    // today
    const { count: today, error: todayError } = await supabase.from('page_views').select('*', { count: 'exact', head: true })
      .gte('timestamp', todayStart.toISOString());
    if (todayError) throw todayError;

    // currentHour
    const { count: currentHour, error: hourError } = await supabase.from('page_views').select('*', { count: 'exact', head: true })
      .gte('timestamp', hourStart.toISOString());
    if (hourError) throw hourError;

    // last7Days
    const { count: last7Days, error: last7Error } = await supabase.from('page_views').select('*', { count: 'exact', head: true })
      .gte('timestamp', last7DaysStart.toISOString());
    if (last7Error) throw last7Error;

    res.json({
      currentHour,
      today,
      totalVisits,
      last7Days
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get bar chart data (last 30 days)
router.get('/bar', async (req, res) => {
  try {
    // Default: last 30 days
    const period = req.query.period || '30days';
    let days = 30;
    if (period === '7days') days = 7;
    else if (period === '60days') days = 60;
    const since = new Date();
    since.setHours(0, 0, 0, 0);
    since.setDate(since.getDate() - days + 1);
    const { data, error } = await supabase.from('page_views')
      .select('timestamp')
      .gte('timestamp', since.toISOString());
    if (error) throw error;

    // Build all days in range
    const daysArr = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      daysArr.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }

    // Aggregate by day
    const counts = {};
    data.forEach(row => {
      const date = new Date(row.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      counts[date] = (counts[date] || 0) + 1;
    });

    // Fill missing days with zero views
    const result = daysArr.map(date => ({ date, views: counts[date] || 0 }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get hourly data (today)
router.get('/hourly', async (req, res) => {
  try {
    // Today only
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const { data, error } = await supabase.from('page_views')
      .select('timestamp')
      .gte('timestamp', today.toISOString());
    if (error) throw error;
    // Aggregate by hour
    const counts = {};
    data.forEach(row => {
      const hour = new Date(row.timestamp).getHours();
      const label = `${hour % 12 === 0 ? 12 : hour % 12} ${hour < 12 ? 'AM' : 'PM'}`;
      counts[label] = (counts[label] || 0) + 1;
    });
    // Return as array
    const result = Object.entries(counts).map(([hour, views]) => ({ hour, views }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get weekly data (last 7 days)
router.get('/weekly', async (req, res) => {
  try {
    // Last 7 days
    const since = new Date();
    since.setDate(since.getDate() - 6);
    const { data, error } = await supabase.from('page_views')
      .select('timestamp')
      .gte('timestamp', since.toISOString());
    if (error) throw error;
    // Aggregate by day of week
    const counts = {};
    data.forEach(row => {
      const day = new Date(row.timestamp).toLocaleDateString('en-US', { weekday: 'long' });
      counts[day] = (counts[day] || 0) + 1;
    });
    // Return as array
    const result = Object.entries(counts).map(([day, views]) => ({ day, views }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
