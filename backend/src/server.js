import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sendEmail } from './utils/mailer.js';
import { verifyAdmin, setActiveSession, clearActiveSession } from './middleware/auth.js';

// Load environment variables from parent directory
dotenv.config({ path: '../.env' });

// Ensure required environment variables are set
const requiredEnvVars = ['JWT_SECRET', 'ADMIN_PASS'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5174',
  credentials: true
}));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Admin Routes
app.post('/api/admin/login', async (req, res) => {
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

app.post('/api/admin/logout', verifyAdmin, (req, res) => {
  clearActiveSession();
  res.json({ message: 'Logged out successfully' });
});

// Protected test route
app.get('/api/admin/test', verifyAdmin, (req, res) => {
  res.json({ message: 'You have access to protected admin route' });
});

// Contact form submission endpoint
app.post('/api/contact', async (req, res) => {
  try {
    console.log('Received contact form submission:', req.body);
    const { name, email, subject, message } = req.body;

    // Validate required fields (dogName/phone/service are optional)
    if (!name || !email || !subject || !message) {
      console.log('Missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, subject, message',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('Invalid email format:', email);
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address',
      });
    }

    // Send email
    console.log('Attempting to send email...');
    try {
      // forward entire body so mailer can use optional fields
      const emailResult = await sendEmail(req.body);
      console.log('Email sent successfully:', emailResult);
      res.json({
        success: true,
        message: 'Email sent successfully.',
        emailId: emailResult.messageId
      });
    } catch (emailError) {
      console.error('Error sending email:', emailError);
      res.status(500).json({
        success: false,
        message: 'Failed to send email.',
        error: emailError.message || emailError
      });
    }
  } catch (error) {
    console.error('General error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message || error
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Start server
app.listen(port, async () => {
  console.log(`Server running on port ${port}`);
  try {
    const { verifyConnection } = await import('./utils/mailer.js');
    await verifyConnection();
  } catch (error) {
    console.error('Failed to verify email connection:', error);
  }
});