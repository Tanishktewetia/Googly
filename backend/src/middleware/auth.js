import jwt from 'jsonwebtoken';

// Store the active admin session token
let activeSession = null;

/**
 * Middleware to verify admin JWT tokens and ensure single active session
 * 
 * How it works:
 * 1. Extracts JWT from Authorization header
 * 2. Verifies token signature and expiration
 * 3. Ensures token matches the current active session
 * 4. If valid, allows request to proceed
 * 
 * Single session enforcement:
 * - Only one token can be active at a time
 * - When a new login occurs, the previous token is invalidated
 * - This ensures only one admin can be logged in at once
 */
const verifyAdmin = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    // Verify token signature and expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if this is the active session
    if (token !== activeSession) {
      return res.status(401).json({ message: 'Session expired or invalidated' });
    }

    // Add decoded user info to request
    req.admin = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' });
    }
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Export both the middleware and the active session manager
export const setActiveSession = (token) => {
  activeSession = token;
};

export const clearActiveSession = () => {
  activeSession = null;
};

export { verifyAdmin };