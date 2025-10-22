import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { verifyAdmin, setActiveSession, clearActiveSession } from '../middleware/auth.js';
import {
  getAllSubmissions,
  getSubmissionById,
  deleteSubmissionById,
  deleteAllSubmissions,
  updateSubmissionStatus,
  getSubmissionsStats,
} from '../utils/contact-submissions.js';

const router = express.Router();

/**
 * Admin Authentication Routes
 * 
 * Password verification:
 * 1. Admin password is stored as hashed value in .env
 * 2. bcrypt.compare() checks if submitted password matches hash
 * 
 * JWT handling (Supabase):
 * 1. On successful login, generates JWT signed with Supabase secret
 * 2. Token includes admin role and metadata
 * 3. Token is stored as active session
 * 4. Previous session token (if any) is invalidated
 */

// Admin login endpoint
router.post('/login', async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }

    // Get stored hash from env
    const storedHash = process.env.ADMIN_PASS;
    
    // Compare submitted password with stored hash
    const isMatch = await bcrypt.compare(password, storedHash);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Generate JWT token using Supabase secret (expires in 2 hours)
    const token = jwt.sign(
      { 
        role: 'admin',
        admin: true,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + (2 * 60 * 60)
      },
      process.env.SUPABASE_JWT_SECRET
    );

    // Set as active session (invalidates any previous session)
    setActiveSession(token);

    res.json({ token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin logout endpoint
router.post('/logout', verifyAdmin, (req, res) => {
  clearActiveSession();
  res.json({ message: 'Logged out successfully' });
});

// Protected test route
router.get('/test', verifyAdmin, (req, res) => {
  res.json({ message: 'You have access to protected admin route' });
});

/**
 * Contact Submissions Management Routes (Protected)
 */

// Get all contact submissions with pagination
router.get('/contact-submissions', verifyAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;

    const result = await getAllSubmissions(page, pageSize);
    res.json(result);
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch submissions' });
  }
});

// Get submissions statistics
router.get('/contact-submissions/stats', verifyAdmin, async (req, res) => {
  try {
    const result = await getSubmissionsStats();
    res.json(result);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
});

// Get single submission
router.get('/contact-submissions/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await getSubmissionById(id);
    res.json(result);
  } catch (error) {
    console.error('Error fetching submission:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch submission' });
  }
});

// Delete single submission
router.delete('/contact-submissions/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteSubmissionById(id);
    res.json(result);
  } catch (error) {
    console.error('Error deleting submission:', error);
    res.status(500).json({ success: false, message: 'Failed to delete submission' });
  }
});

// Delete all submissions
router.delete('/contact-submissions', verifyAdmin, async (req, res) => {
  try {
    const result = await deleteAllSubmissions();
    res.json(result);
  } catch (error) {
    console.error('Error deleting all submissions:', error);
    res.status(500).json({ success: false, message: 'Failed to delete all submissions' });
  }
});

// Update submission status
router.patch('/contact-submissions/:id/status', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'Status is required' });
    }

    const result = await updateSubmissionStatus(id, status);
    res.json(result);
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
});

/**
 * Simplified Contact Submissions Endpoints (for frontend)
 */

// Get all submissions (simple format for frontend)
router.get('/submissions', verifyAdmin, async (req, res) => {
  try {
    const result = await getAllSubmissions(1, 1000);
    // Transform response format for frontend
    res.json({
      success: true,
      submissions: result.data || [],
      count: result.pagination?.total || 0
    });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch submissions', submissions: [] });
  }
});

// Delete a single submission by ID
router.delete('/submissions/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteSubmissionById(parseInt(id));
    res.json(result);
  } catch (error) {
    console.error('Error deleting submission:', error);
    res.status(500).json({ success: false, message: 'Failed to delete submission' });
  }
});

// Delete all submissions
router.delete('/submissions', verifyAdmin, async (req, res) => {
  try {
    const result = await deleteAllSubmissions();
    res.json(result);
  } catch (error) {
    console.error('Error deleting all submissions:', error);
    res.status(500).json({ success: false, message: 'Failed to delete all submissions' });
  }
});

export default router;