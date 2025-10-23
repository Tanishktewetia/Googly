import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import {
  getAdminSessionInfo,
  getAdminLoginHistory,
  recordAdminLogin,
  recordAdminLogout,
  updateSessionInfo,
} from '../utils/admin-login-db.js';

const router = express.Router();

// ============================================================
// PUBLIC ENDPOINTS - LOGIN TRACKING
// ============================================================

/**
 * Record admin login
 * Called when admin successfully logs in
 */
router.post('/login', async (req, res) => {
  try {
    const { adminId, sessionToken, ipAddress, userAgent } = req.body;

    if (!adminId || !sessionToken) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: adminId, sessionToken',
      });
    }

    const result = await recordAdminLogin({
      adminId,
      sessionToken,
      ipAddress: ipAddress || 'Unknown',
      userAgent: userAgent || 'Unknown',
    });

    res.json({
      success: true,
      message: 'Login recorded successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error recording login:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to record login',
      error: error.message,
    });
  }
});

/**
 * Record admin logout
 * Called when admin logs out
 */
router.post('/logout', async (req, res) => {
  try {
    const { sessionToken } = req.body;

    if (!sessionToken) {
      return res.status(400).json({
        success: false,
        message: 'Missing required field: sessionToken',
      });
    }

    const result = await recordAdminLogout(sessionToken);

    res.json({
      success: true,
      message: 'Logout recorded successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error recording logout:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to record logout',
      error: error.message,
    });
  }
});

// ============================================================
// PROTECTED ENDPOINTS - ADMIN ONLY
// ============================================================

/**
 * Get current session info for logged-in admin
 */
router.get('/session', verifyAdmin, async (req, res) => {
  try {
    const adminId = 'admin'; // Default admin ID

    const sessionInfo = await getAdminSessionInfo(adminId);

    res.json({
      success: true,
      data: sessionInfo,
    });
  } catch (error) {
    console.error('Error fetching session info:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch session info',
      error: error.message,
    });
  }
});

/**
 * Get login history for admin
 * Optional query params: limit, offset
 */
router.get('/history', verifyAdmin, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;
    const adminId = 'admin'; // Default admin ID

    const history = await getAdminLoginHistory(adminId, limit, offset);

    res.json({
      success: true,
      data: history,
    });
  } catch (error) {
    console.error('Error fetching login history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch login history',
      error: error.message,
    });
  }
});

export default router;
