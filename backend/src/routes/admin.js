import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { verifyAdmin, setActiveSession, clearActiveSession } from '../middleware/auth.js';

const router = express.Router();

/**
 * Admin Authentication Routes
 * 
 * Password verification:
 * 1. Admin password is stored as hashed value in .env
 * 2. bcrypt.compare() checks if submitted password matches hash
 * 
 * JWT handling:
 * 1. On successful login, generates JWT with 2hr expiration
 * 2. Token is stored as active session
 * 3. Previous session token (if any) is invalidated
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

    // Generate JWT token (expires in 2 hours)
    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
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

export default router;