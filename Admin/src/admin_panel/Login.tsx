/// <reference types="vite/client" />
/// <reference types="node" />

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "./contexts/ThemeContext";
import { useAuth } from "./contexts/AuthContext";

const API_URL = `${import.meta.env.VITE_API_URL}/api/admin`;

export default function Login() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { login } = useAuth();
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingOTP, setIsSendingOTP] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [otpSent, setOtpSent] = useState(false);
  const timerIntervalRef = useRef<number | null>(null);

  console.log("🔓 Login component rendered, isDark:", isDark);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  // Timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      timerIntervalRef.current = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [resendTimer]);

  // Auto-dismiss error message after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 5000); // 5 seconds

      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleSendOTP = async () => {
    setError("");
    setOtp(""); // Clear the old OTP input
    setIsSendingOTP(true);

    try {
      const response = await fetch(`${API_URL}/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send OTP");
      }

      setOtpSent(true);
      setResendTimer(30); // 30 seconds timer
      console.log("✅ OTP sent successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send OTP");
      console.error("❌ Failed to send OTP:", err);
    } finally {
      setIsSendingOTP(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!otp) {
      setError("Please request and enter OTP first");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Use auth context to store token
      login(data.token);
      console.log("✅ Login successful");
      navigate("/admin-panel");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      console.error("❌ Login failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen w-screen overflow-x-hidden flex items-center justify-center transition-colors ${
        isDark
          ? "bg-gradient-to-b from-dark-bg to-dark-sidebar"
          : "bg-gradient-to-b from-gray-100 to-gray-200"
      }`}
    >
      <div
        className={`w-full max-w-md mx-4 rounded-2xl shadow-lg p-8 ${
          isDark
            ? "bg-dark-card border border-gray-800"
            : "bg-white/80 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <h1
            className={`text-2xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            <span className="text-accent-orange">Admin</span> Login
          </h1>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded transition-colors ${
              isDark
                ? "bg-dark-sidebar hover:bg-gray-700"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>
        <p
          className={`text-sm ${
            isDark ? "text-gray-400" : "text-gray-500"
          } text-center mb-6`}
        >
          Enter your password to access the admin panel
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium ${
                isDark ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                isDark
                  ? "bg-dark-sidebar border-gray-700 text-white placeholder-gray-500 focus:ring-accent-orange"
                  : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-orange-400"
              } focus:outline-none focus:ring-2`}
              placeholder="••••••••"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                className={`block text-sm font-medium ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                OTP
              </label>
              <button
                type="button"
                onClick={handleSendOTP}
                disabled={resendTimer > 0 || isSendingOTP}
                className={`text-xs font-medium transition-colors ${
                  isDark
                    ? resendTimer > 0 || isSendingOTP
                      ? "text-gray-600"
                      : "text-accent-orange hover:text-orange-500"
                    : resendTimer > 0 || isSendingOTP
                    ? "text-gray-400"
                    : "text-orange-600 hover:text-orange-700"
                } disabled:cursor-not-allowed`}
              >
                {isSendingOTP
                  ? "Sending..."
                  : resendTimer > 0
                  ? `Resend in ${resendTimer}s`
                  : otpSent
                  ? "Resend OTP"
                  : "Send OTP"}
              </button>
            </div>
            <input
              type="text"
              value={otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtp(value);
              }}
              className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                isDark
                  ? "bg-dark-sidebar border-gray-700 text-white placeholder-gray-500 focus:ring-accent-orange"
                  : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-orange-400"
              } focus:outline-none focus:ring-2 font-mono text-center text-lg tracking-widest`}
              placeholder="000000"
              maxLength={6}
              required
              disabled={isLoading}
            />
            {otpSent && resendTimer === 0 && (
              <p
                className={`text-xs mt-1 ${
                  isDark ? "text-gray-500" : "text-gray-400"
                }`}
              >
                OTP sent! Check your email. Valid for 5 minutes.
              </p>
            )}
          </div>

          {error && (
            <div
              className={`text-sm rounded-md p-3 ${
                isDark
                  ? "bg-red-900/30 text-red-400 border border-red-900/50"
                  : "bg-red-50 text-red-600 border border-red-200"
              }`}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !otp || !password}
            className={`w-full mt-4 py-3 rounded-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-medium ${
              isDark
                ? "bg-gradient-to-r from-accent-orange to-orange-600 text-white hover:from-orange-600 hover:to-orange-700"
                : "bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700"
            }`}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div
          className={`text-center text-xs mt-6 ${
            isDark ? "text-gray-500" : "text-gray-400"
          }`}
        >
          <p>© 2024 Googly Pet. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
