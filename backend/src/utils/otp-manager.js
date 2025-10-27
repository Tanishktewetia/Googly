/**
 * OTP Manager
 * Handles generation, storage, and validation of OTPs for admin login
 * - OTPs are 6 digits
 * - Valid for 5 minutes or until new OTP is requested
 */

// In-memory storage for OTPs
// In production, consider using Redis or database
const otpStorage = new Map();

/**
 * Generate a random 6-digit OTP
 * @returns {string} 6-digit OTP
 */
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Store OTP with expiration time (5 minutes)
 * @param {string} identifier - Unique identifier (e.g., admin)
 * @param {string} otp - The OTP to store
 * @returns {Object} OTP data
 */
export const storeOTP = (identifier, otp) => {
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes from now

  const otpData = {
    otp,
    identifier,
    createdAt: Date.now(),
    expiresAt,
    attempts: 0,
    maxAttempts: 5,
  };

  // If OTP already exists, invalidate the previous one
  if (otpStorage.has(identifier)) {
    console.log(`Invalidating previous OTP for ${identifier}`);
  }

  otpStorage.set(identifier, otpData);
  console.log(`OTP stored for ${identifier}: ${otp} (expires in 5 minutes)`);

  return otpData;
};

/**
 * Validate OTP
 * @param {string} identifier - Unique identifier (e.g., admin)
 * @param {string} providedOTP - OTP provided by user
 * @returns {Object} Validation result
 */
export const validateOTP = (identifier, providedOTP) => {
  const otpData = otpStorage.get(identifier);

  // Check if OTP exists
  if (!otpData) {
    return {
      valid: false,
      error: "OTP not found or expired",
    };
  }

  // Check if OTP has expired
  if (Date.now() > otpData.expiresAt) {
    otpStorage.delete(identifier);
    return {
      valid: false,
      error: "OTP has expired",
    };
  }

  // Check maximum attempts
  if (otpData.attempts >= otpData.maxAttempts) {
    otpStorage.delete(identifier);
    return {
      valid: false,
      error: "Maximum OTP attempts exceeded",
    };
  }

  // Increment attempts
  otpData.attempts++;

  // Validate OTP
  if (otpData.otp !== providedOTP) {
    return {
      valid: false,
      error: `Invalid OTP. ${
        otpData.maxAttempts - otpData.attempts
      } attempts remaining`,
      attemptsRemaining: otpData.maxAttempts - otpData.attempts,
    };
  }

  // OTP is valid, delete it from storage
  otpStorage.delete(identifier);
  return {
    valid: true,
    error: null,
  };
};

/**
 * Generate and store new OTP
 * @param {string} identifier - Unique identifier (e.g., admin)
 * @returns {Object} OTP data with the OTP code
 */
export const generateAndStoreOTP = (identifier) => {
  const otp = generateOTP();
  const otpData = storeOTP(identifier, otp);
  return {
    otp,
    ...otpData,
  };
};

/**
 * Check if OTP exists for identifier
 * @param {string} identifier - Unique identifier (e.g., admin)
 * @returns {boolean} True if OTP exists and is not expired
 */
export const hasValidOTP = (identifier) => {
  const otpData = otpStorage.get(identifier);
  if (!otpData) return false;

  if (Date.now() > otpData.expiresAt) {
    otpStorage.delete(identifier);
    return false;
  }

  return true;
};

/**
 * Get remaining time for OTP in seconds
 * @param {string} identifier - Unique identifier (e.g., admin)
 * @returns {number} Remaining seconds or 0 if expired
 */
export const getOTPRemainingTime = (identifier) => {
  const otpData = otpStorage.get(identifier);
  if (!otpData) return 0;

  const remaining = Math.max(
    0,
    Math.floor((otpData.expiresAt - Date.now()) / 1000)
  );
  return remaining;
};

/**
 * Cleanup expired OTPs from memory
 * This is called periodically to free up memory
 */
export const cleanupExpiredOTPs = () => {
  const now = Date.now();
  let cleaned = 0;

  for (const [identifier, otpData] of otpStorage.entries()) {
    if (now > otpData.expiresAt) {
      otpStorage.delete(identifier);
      cleaned++;
    }
  }

  if (cleaned > 0) {
    console.log(`Cleaned up ${cleaned} expired OTPs`);
  }
};

// Cleanup expired OTPs every 5 minutes
setInterval(cleanupExpiredOTPs, 5 * 60 * 1000);
