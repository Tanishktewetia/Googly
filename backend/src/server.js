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
  setActiveSession,
  clearActiveSession,
} from "./middleware/auth.js";
import { verifySupabaseToken } from "./middleware/verifySupabaseToken.js";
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

// Load environment variables
dotenv.config();

// Ensure required environment variables are set
const requiredEnvVars = ["SUPABASE_JWT_SECRET", "ADMIN_PASS", "RESEND_API_KEY"];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`❌ Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}

const app = express();
const port = process.env.PORT || 5002;

// Parse FRONTEND_URL from environment (supports comma-separated values)
const allowedOrigins = process.env.FRONTEND_URL 
  ? process.env.FRONTEND_URL.split(',').map(url => url.trim())
  : [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:5173",
      "http://localhost:5174",
    ];

console.log("🌐 Allowed CORS Origins:", allowedOrigins);

// Request logging middleware
app.use((req, res, next) => {
  console.log(`🌐 [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log(`   Origin: ${req.headers.origin || 'No origin'}`);
  next();
});

// CORS Configuration with dynamic origin handling
app.use(
  cors({
    origin: function(origin, callback) {
      // Allow requests with no origin (mobile apps, Postman, curl, etc.)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        console.warn(`⚠️ Blocked by CORS: ${origin}`);
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    service: "GooglyPet Backend",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    version: "1.0.0"
  });
});

// API status endpoint
app.get("/api/status", (req, res) => {
  res.json({
    service: "GooglyPet Backend API",
    status: "operational",
    baseUrl: "https://googlypet.onrender.com",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    cors: {
      allowedOrigins: allowedOrigins
    }
  });
});

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "GooglyPet Backend API ✅",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    documentation: "/api/status"
  });
});

// API base route
app.get("/api", (req, res) => {
  res.json({
    message: "GooglyPet API is running ✅",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    endpoints: {
      health: "/api/health",
      status: "/api/status",
      footer: "/api/footer/*",
      admin: "/api/admin/*",
      contact: "/api/contact",
      deals: "/api/deals",
      banners: "/api/banners",
      about: "/api/about",
      homePage: "/api/home-page",
      servicesPage: "/api/services-page",
      gallery: "/api/gallery"
    }
  });
});

// Send OTP for admin login
app.post("/api/admin/send-otp", async (req, res) => {
  try {
    const identifier = "admin";

    // Generate and store OTP
    const { otp } = generateAndStoreOTP(identifier);

    // Send OTP via email
    const adminEmail = "goooglypetboarding@gmail.com";

    await sendOTPEmail({
      to: adminEmail,
      subject: "Admin Login OTP",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #4F46E5; margin-bottom: 20px;">Admin Login OTP</h1>
          <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p style="font-size: 1.25rem; color: #111827;">Your OTP code is:</p>
            <p style="font-size: 2rem; color: #4F46E5; font-weight: bold; letter-spacing: 2px;">${otp}</p>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 10px;">This code will expire in 5 minutes.</p>
          </div>
        </div>
      `,
      text: `Your OTP code is: ${otp}\nThis code will expire in 5 minutes.`
    });

    console.log("✅ OTP sent successfully to:", adminEmail);
    return res.status(200).json({ 
      success: true,
      message: "OTP sent successfully" 
    });
  } catch (error) {
    console.error("❌ Error sending OTP email:", error);
    return res.status(500).json({ 
      success: false,
      message: "Failed to send OTP email",
      error: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

// Admin login with password and OTP verification
app.post("/api/admin/login", async (req, res) => {
  try {
    const { password, otp } = req.body;

    // Validate input
    if (!password) {
      return res.status(400).json({ 
        success: false,
        message: "Password is required" 
      });
    }

    if (!otp) {
      return res.status(400).json({ 
        success: false,
        message: "OTP is required" 
      });
    }

    // Verify password
    const storedHash = process.env.ADMIN_PASS;
    const isPasswordMatch = await bcrypt.compare(password, storedHash);

    if (!isPasswordMatch) {
      return res.status(401).json({ 
        success: false,
        message: "Invalid password" 
      });
    }

    // Verify OTP
    const otpResult = validateOTP("admin", otp);

    if (!otpResult.valid) {
      return res.status(401).json({
        success: false,
        message: otpResult.error,
        attemptsRemaining: otpResult.attemptsRemaining,
      });
    }

    // Generate JWT token (expires in 30 minutes)
    const token = jwt.sign(
      {
        role: "admin",
        admin: true,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 30 * 60,
      },
      process.env.SUPABASE_JWT_SECRET
    );

    // Set as active session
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
      console.error("⚠️ Error recording login history:", loginHistoryError);
    }

    console.log("✅ Admin login successful");
    res.json({ 
      success: true,
      token 
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ 
      success: false,
      message: "Server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

// Get OTP status
app.get("/api/admin/otp-status", async (req, res) => {
  try {
    const hasOTP = hasValidOTP("admin");

    if (hasOTP) {
      const { getOTPRemainingTime } = await import("./utils/otp-manager.js");
      const remainingTime = getOTPRemainingTime("admin");
      res.json({
        success: true,
        hasOTP: true,
        remainingTime,
      });
    } else {
      res.json({
        success: true,
        hasOTP: false,
        remainingTime: 0,
      });
    }
  } catch (error) {
    console.error("❌ Error checking OTP status:", error);
    res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
});

// Admin logout
app.post("/api/admin/logout", verifySupabaseToken, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    // Record logout to database
    try {
      if (token) {
        await recordAdminLogout(token);
      }
    } catch (logoutHistoryError) {
      console.error("⚠️ Error recording logout history:", logoutHistoryError);
    }

    clearActiveSession();
    console.log("✅ Admin logout successful");
    res.json({ 
      success: true,
      message: "Logged out successfully" 
    });
  } catch (error) {
    console.error("❌ Logout error:", error);
    res.status(500).json({ 
      success: false,
      message: "Error during logout" 
    });
  }
});

// Verify token endpoint
app.get("/api/admin/verify", verifySupabaseToken, (req, res) => {
  res.json({
    success: true,
    message: "Token is valid",
    authenticated: true,
  });
});

// Contact form submission
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields: name, email, subject, message",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    let emailResult = null;
    let dbResult = null;
    const errors = [];

    // Send email
    try {
      emailResult = await sendEmail(req.body);
      console.log("✅ Email sent successfully");
    } catch (emailError) {
      console.error("❌ Error sending email:", emailError);
      errors.push("Failed to send email: " + (emailError.message || emailError));
    }

    // Save to database
    try {
      dbResult = await saveContactSubmission(req.body);
      console.log("✅ Saved to database successfully");
    } catch (dbError) {
      console.error("❌ Error saving to database:", dbError);
      errors.push("Failed to save to database: " + (dbError.message || dbError));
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
    console.error("❌ Contact form error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Admin: Get all contact submissions
app.get("/api/admin/contact-submissions", verifySupabaseToken, async (req, res) => {
  try {
    const { getContactSubmissions } = await import("./utils/contact-db.js");
    const submissions = await getContactSubmissions();
    res.json({
      success: true,
      data: submissions,
      count: submissions.length,
    });
  } catch (error) {
    console.error("❌ Error fetching submissions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Admin: Update submission status
app.put("/api/admin/contact-submissions/:id", verifySupabaseToken, async (req, res) => {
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
    console.error("❌ Error updating submission:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update submission",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Admin: Delete a submission
app.delete("/api/admin/contact-submissions/:id", verifySupabaseToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { deleteSubmission } = await import("./utils/contact-db.js");

    await deleteSubmission(parseInt(id));

    res.json({
      success: true,
      message: "Submission deleted successfully",
    });
  } catch (error) {
    console.error("❌ Error deleting submission:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete submission",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Admin: Delete all submissions
app.delete("/api/admin/contact-submissions", verifySupabaseToken, async (req, res) => {
  try {
    const { deleteAllSubmissions } = await import("./utils/contact-db.js");
    const deletedCount = await deleteAllSubmissions();

    res.json({
      success: true,
      message: "All submissions deleted successfully",
      deletedCount,
    });
  } catch (error) {
    console.error("❌ Error deleting all submissions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete submissions",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Admin: Cleanup expired submissions
app.post("/api/admin/cleanup-submissions", verifySupabaseToken, async (req, res) => {
  try {
    const { cleanupExpiredSubmissions } = await import("./utils/contact-db.js");
    const deletedCount = await cleanupExpiredSubmissions();

    res.json({
      success: true,
      message: `Deleted ${deletedCount} expired submissions`,
      deletedCount,
    });
  } catch (error) {
    console.error("❌ Error cleaning up submissions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to cleanup submissions",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

// Protect admin routes
app.use("/api/admin", verifySupabaseToken);
app.use("/api/dashboard", verifySupabaseToken);
app.use("/api/settings", verifySupabaseToken);

// Public routes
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
app.use("/api/analytics", analyticsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Start server
app.listen(port, async () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`🔒 CORS enabled for: ${allowedOrigins.join(", ")}`);
  
  try {
    const { verifyConnection } = await import("./utils/mailer.js");
    await verifyConnection();
    console.log("✅ Email service connected");
  } catch (error) {
    console.error("❌ Failed to verify email connection:", error.message);
  }

  // Initialize contact tables
  try {
    await initializeContactTables();
    console.log("✅ Contact tables initialized");
  } catch (error) {
    console.error("❌ Failed to initialize contact tables:", error.message);
  }

  // Initialize home page tables
  try {
    await initializeHomePageTables();
    console.log("✅ Home page tables initialized");
  } catch (error) {
    console.error("❌ Failed to initialize home page tables:", error.message);
  }
  
  console.log("✅ Server initialization complete!");
});