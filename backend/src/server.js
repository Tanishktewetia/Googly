// Request logging middleware
app.use((req, res, next) => {
  console.log(`🌐 [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log(`   Origin: ${req.headers.origin || 'No origin'}`);
  console.log(`   User-Agent: ${req.headers['user-agent']?.substring(0, 50)}...`);
  next();
});

// Specific API route logging
app.use('/api', (req, res, next) => {
  console.log(`📡 API Request: ${req.method} ${req.path}`);
  next();
});

// API Documentation and health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'GooglyPet Backend',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0'
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    service: 'GooglyPet Backend API',
    status: 'operational',
    baseUrl: 'https://googlypet.onrender.com',
    timestamp: new Date().toISOString(),
    availableEndpoints: {
      socialLinks: 'GET /api/footer/social-links',
      services: 'GET /api/footer/services', 
      contactInfo: 'GET /api/footer/contact-info',
      bottomBar: 'GET /api/footer/bottom-bar',
      adminLogin: 'POST /api/admin/login',
      adminVerify: 'GET /api/admin/verify',
      adminLogout: 'POST /api/admin/logout',
      adminSendOTP: 'POST /api/admin/send-otp',
      adminContactSubmissions: 'GET /api/admin/contact-submissions',
      contactForm: 'POST /api/contact',
      deals: 'GET /api/deals',
      banners: 'GET /api/banners',
      about: 'GET /api/about',
      homePage: 'GET /api/home-page',
      servicesPage: 'GET /api/services-page',
      gallery: 'GET /api/gallery'
    },
    cors: {
      allowedOrigins: [
        'https://googlypet.vercel.app',
        'https://admin-eight-rho-41.vercel.app',
        'http://localhost:3000'
      ]
    }
  });
});

// API base route
app.get('/api', (req, res) => {
  res.json({
    message: 'GooglyPet API is running ✅',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/api/health',
      footer: {
        socialLinks: '/api/footer/social-links',
        services: '/api/footer/services',
        contactInfo: '/api/footer/contact-info',
        bottomBar: '/api/footer/bottom-bar'
      },
      admin: {
        login: '/api/admin/login',
        verify: '/api/admin/verify',
        contactSubmissions: '/api/admin/contact-submissions'
      },
      contact: '/api/contact',
      deals: '/api/deals',
      banners: '/api/banners',
      about: '/api/about'
    }
  });
});

// Also handle /api/ for consistency
app.get('/api/', (req, res) => {
  res.redirect('/api');
});

// Test endpoint for frontend connection
app.get('/api/test-connection', (req, res) => {
  res.json({
    success: true,
    message: 'Backend connection successful!',
    backend: 'GooglyPet Render',
    frontend: req.headers.origin || 'Unknown',
    timestamp: new Date().toISOString(),
    data: {
      socialLinks: 'Available at /api/footer/social-links',
      services: 'Available at /api/footer/services',
      contactInfo: 'Available at /api/footer/contact-info'
    }
  });
});

// Debug endpoint to check all mounted routes
app.get('/api/debug/routes', (req, res) => {
  const routes = [];
  app._router.stack.forEach((middleware) => {
    if (middleware.route) {
      routes.push({
        path: middleware.route.path,
        methods: Object.keys(middleware.route.methods)
      });
    } else if (middleware.name === 'router') {
      middleware.handle.stack.forEach((handler) => {
        if (handler.route) {
          routes.push({
            path: handler.route.path,
            methods: Object.keys(handler.route.methods)
          });
        }
      });
    }
  });
  res.json({
    totalRoutes: routes.length,
    routes: routes
  });
});

// Environment info endpoint
app.get('/api/debug/environment', (req, res) => {
  res.json({
    nodeEnv: process.env.NODE_ENV,
    port: process.env.PORT,
    databaseUrl: process.env.DATABASE_URL ? 'Set' : 'Not set',
    emailUser: process.env.EMAIL_USER ? 'Set' : 'Not set',
    corsOrigins: [
      'https://googlypet.vercel.app',
      'https://admin-eight-rho-41.vercel.app'
    ]
  });
});
// ...existing code...
// ...existing code...
// ...existing code...
// ...existing code...
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail, sendOTPEmail } from "./utils/mailer.js";
import {
  generateAndStoreOTP,
  validateOTP,
  hasValidOTP,
} from "./utils/otp-manager.js";
import {
  saveContactSubmission,
  cleanupExpiredSubmissions,
} from "./utils/contact-db.js";
import {
  verifyAdmin,
  setActiveSession,
  clearActiveSession,
} from "./middleware/auth.js";
import { initializeContactTables } from "./utils/init-contact-tables.js";
import { initializeHomePageTables } from "./utils/init-home-page-tables.js";
import { recordAdminLogin, recordAdminLogout } from "./utils/admin-login-db.js";
import dealsRouter from "./routes/deals.js";
import bannersRouter from "./routes/banners.js";
import navbarsRouter from "./routes/navbars.js";
import whatsappsRouter from "./routes/whatsapps.js";
import footersRouter from "./routes/footers.js";
import aboutRoutes from "./routes/about.js";
import contactRoutes from "./routes/contact.js";
import adminLoginHistoryRoutes from "./routes/admin-login-history.js";
import homePageRoutes from "./routes/home-page.js";
import servicesPageRoutes from "./routes/services-page.js";
import galleryRoutes from "./routes/gallery.js";
import galleryStatsRoutes from "./routes/gallery-stats.js";
import uploadRoutes from "./routes/upload.js";
import analyticsRouter from "./routes/analytics.js";

// Load environment variables from parent directory
dotenv.config({ path: "../.env" });

// Ensure required environment variables are set
const requiredEnvVars = ["SUPABASE_JWT_SECRET", "ADMIN_PASS"];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}

const app = express();
const port = process.env.PORT || 5002;

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5174",
      "http://localhost:5175",
      "http://localhost:5173", // Add Vite default port
      "http://localhost:5002", // Backend port for testing
      "https://googlypet.vercel.app", // Vercel deployed frontend
      "https://admin-eight-rho-41.vercel.app", // Vercel deployed admin panel
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Analytics routes
app.use("/api/analytics", analyticsRouter);

// Admin Routes

// Send OTP for admin login
app.post("/api/admin/send-otp", async (req, res) => {
  try {
    const identifier = "admin"; // Fixed identifier for admin

    // Generate and store OTP
    const { otp } = generateAndStoreOTP(identifier);

    // Send OTP via email
    const adminEmail = process.env.EMAIL_USER;

    if (!adminEmail) {
      console.error("EMAIL_USER not configured");
      return res.status(500).json({ message: "Email service not configured" });
    }

    const mailOptions = {
      from: {
        name: "GooglyPet Admin",
        address: process.env.EMAIL_USER,
      },
      to: adminEmail,
      subject: "Admin Login OTP",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #4F46E5; margin-bottom: 20px;">Admin Login OTP</h1>
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p style="font-size: 24px; font-weight: bold; color: #1F2937; text-align: center; letter-spacing: 8px;">
              ${otp}
            </p>
          </div>
          <p style="color: #6B7280; font-size: 14px;">
            This OTP is valid for 5 minutes. If you didn't request this OTP, please ignore this email.
          </p>
          <p style="color: #6B7280; font-size: 12px; margin-top: 20px;">
            Time: ${new Date().toLocaleString()}
          </p>
        </div>
      `,
      text: `Your admin login OTP is: ${otp}\n\nThis OTP is valid for 5 minutes.\n\nIf you didn't request this OTP, please ignore this email.`,
    };

    // Send OTP email
    await sendOTPEmail(mailOptions);

    console.log(`OTP sent to admin email: ${adminEmail}`);

    res.json({
      success: true,
      message: "OTP sent successfully",
      expiresIn: 300, // 5 minutes in seconds
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});

// Admin login with password and OTP verification
app.post("/api/admin/login", async (req, res) => {
  try {
    const { password, otp } = req.body;

    // Validate input
    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    if (!otp) {
      return res.status(400).json({ message: "OTP is required" });
    }

    // Verify password
    const storedHash = process.env.ADMIN_PASS;
    const isPasswordMatch = await bcrypt.compare(password, storedHash);

    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Verify OTP
    const otpResult = validateOTP("admin", otp);

    if (!otpResult.valid) {
      return res.status(401).json({
        message: otpResult.error,
        attemptsRemaining: otpResult.attemptsRemaining,
      });
    }

    // Both password and OTP are valid, generate JWT token (expires in 30 minutes)
    const token = jwt.sign(
      {
        role: "admin",
        admin: true,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 30 * 60, // 30 minutes
      },
      process.env.SUPABASE_JWT_SECRET
    );

    // Set as active session (invalidates any previous session)
    setActiveSession(token);

    // Record login to database
    try {
      await recordAdminLogin({
        adminId: "admin",
        sessionToken: token,
        ipAddress: req.ip || "Unknown",
        userAgent: req.get("user-agent") || "Unknown",
      });
    } catch (loginHistoryError) {
      console.error("Error recording login history:", loginHistoryError);
      // Don't fail the login if history recording fails
    }

    res.json({ token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get OTP status (for checking if OTP has been sent)
app.get("/api/admin/otp-status", async (req, res) => {
  try {
    const hasOTP = hasValidOTP("admin");

    if (hasOTP) {
      const { getOTPRemainingTime } = await import("./utils/otp-manager.js");
      const remainingTime = getOTPRemainingTime("admin");
      res.json({
        hasOTP: true,
        remainingTime,
      });
    } else {
      res.json({
        hasOTP: false,
        remainingTime: 0,
      });
    }
  } catch (error) {
    console.error("Error checking OTP status:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/admin/logout", verifyAdmin, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    // Record logout to database
    try {
      if (token) {
        await recordAdminLogout(token);
      }
    } catch (logoutHistoryError) {
      console.error("Error recording logout history:", logoutHistoryError);
      // Don't fail the logout if history recording fails
    }

    clearActiveSession();
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Error during logout" });
  }
});

// Verify token endpoint
app.get("/api/admin/verify", verifyAdmin, (req, res) => {
  res.json({
    message: "Token is valid",
    authenticated: true,
  });
});

// Contact form submission endpoint
app.post("/api/contact", async (req, res) => {
  try {
    console.log("Received contact form submission:", req.body);
    const { name, email, subject, message } = req.body;

    // Validate required fields (dogName/phone/service are optional)
    if (!name || !email || !subject || !message) {
      console.log("Missing required fields");
      return res.status(400).json({
        success: false,
        message:
          "Please provide all required fields: name, email, subject, message",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log("Invalid email format:", email);
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    let emailResult = null;
    let dbResult = null;
    const errors = [];

    // Send email
    console.log("Attempting to send email...");
    try {
      // forward entire body so mailer can use optional fields
      emailResult = await sendEmail(req.body);
      console.log("Email sent successfully:", emailResult);
    } catch (emailError) {
      console.error("Error sending email:", emailError);
      errors.push(
        "Failed to send email: " + (emailError.message || emailError)
      );
    }

    // Save to database
    console.log("Attempting to save to database...");
    try {
      dbResult = await saveContactSubmission(req.body);
      console.log("Saved to database successfully:", dbResult);
    } catch (dbError) {
      console.error("Error saving to database:", dbError);
      errors.push(
        "Failed to save to database: " + (dbError.message || dbError)
      );
    }

    // Return response based on what succeeded
    if (emailResult && dbResult) {
      res.json({
        success: true,
        message: "Email sent and submission saved successfully.",
        emailId: emailResult.messageId,
        submissionId: dbResult.id,
      });
    } else if (emailResult) {
      res.status(207).json({
        success: true,
        message: "Email sent but failed to save to database.",
        emailId: emailResult.messageId,
        warning: errors,
      });
    } else if (dbResult) {
      res.status(207).json({
        success: true,
        message: "Submission saved but failed to send email.",
        submissionId: dbResult.id,
        warning: errors,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to process contact form.",
        errors: errors,
      });
    }
  } catch (error) {
    console.error("General error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message || error,
    });
  }
});

// Admin: Get all contact submissions
app.get("/api/admin/contact-submissions", verifyAdmin, async (req, res) => {
  try {
    const { getContactSubmissions } = await import("./utils/contact-db.js");
    const submissions = await getContactSubmissions();
    res.json({
      success: true,
      data: submissions,
      count: submissions.length,
    });
  } catch (error) {
    console.error("Error fetching submissions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
      error: error.message,
    });
  }
});

// Admin: Update submission status
app.put("/api/admin/contact-submissions/:id", verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["new", "read", "replied"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Must be: new, read, or replied",
      });
    }

    const { updateSubmissionStatus } = await import("./utils/contact-db.js");
    const updated = await updateSubmissionStatus(parseInt(id), status);

    res.json({
      success: true,
      message: "Status updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating submission:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update submission",
      error: error.message,
    });
  }
});

// Admin: Delete a submission
app.delete(
  "/api/admin/contact-submissions/:id",
  verifyAdmin,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { deleteSubmission } = await import("./utils/contact-db.js");

      await deleteSubmission(parseInt(id));

      res.json({
        success: true,
        message: "Submission deleted successfully",
      });
    } catch (error) {
      console.error("Error deleting submission:", error);
      res.status(500).json({
        success: false,
        message: "Failed to delete submission",
        error: error.message,
      });
    }
  }
);

// Admin: Delete all submissions
app.delete("/api/admin/contact-submissions", verifyAdmin, async (req, res) => {
  try {
    const { deleteAllSubmissions } = await import("./utils/contact-db.js");
    const deletedCount = await deleteAllSubmissions();

    res.json({
      success: true,
      message: "All submissions deleted successfully",
      deletedCount,
    });
  } catch (error) {
    console.error("Error deleting all submissions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete submissions",
      error: error.message,
    });
  }
});

// Admin: Cleanup expired submissions
app.post("/api/admin/cleanup-submissions", verifyAdmin, async (req, res) => {
  try {
    const { cleanupExpiredSubmissions } = await import("./utils/contact-db.js");
    const deletedCount = await cleanupExpiredSubmissions();

    res.json({
      success: true,
      message: `Deleted ${deletedCount} expired submissions`,
      deletedCount,
    });
  } catch (error) {
    console.error("Error cleaning up submissions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to cleanup submissions",
      error: error.message,
    });
  }
});

// Routes
app.use("/api/deals", dealsRouter);
app.use("/api/banners", bannersRouter);
app.use("/api/navbars", navbarsRouter);
app.use("/api/whatsapps", whatsappsRouter);
app.use("/api/footer", footersRouter);
app.use("/api/about", aboutRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin/login-history", adminLoginHistoryRoutes);
app.use("/api/home-page", homePageRoutes);
app.use("/api/services-page", servicesPageRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/gallery/stats", galleryStatsRoutes);
app.use("/api/upload", uploadRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('GooglyPet backend is running ✅');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Start server
app.listen(port, async () => {
  console.log(`Server running on port ${port}`);
  try {
    const { verifyConnection } = await import("./utils/mailer.js");
    await verifyConnection();
  } catch (error) {
    console.error("Failed to verify email connection:", error);
  }

  // Initialize contact page tables on startup
  try {
    await initializeContactTables();
  } catch (error) {
    console.error("Failed to initialize contact tables:", error);
  }

  // Initialize home page tables on startup
  try {
    await initializeHomePageTables();
  } catch (error) {
    console.error("Failed to initialize home page tables:", error);
  }
});
