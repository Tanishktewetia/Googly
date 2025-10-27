import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Verify SMTP connection configuration
export const verifyConnection = async () => {
  try {
    console.log("Verifying SMTP connection...");
    console.log("Using email:", process.env.EMAIL_USER);
    await transporter.verify();
    console.log("SMTP connection established successfully");
    return true;
  } catch (error) {
    console.error("SMTP connection failed:", error);
    console.error("Error Code:", error.code);
    console.error("Response:", error.response);
    console.error("Command:", error.command);
    return false;
  }
};

// Create reusable transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App Password generated for 'Mail' app
  },
  pool: true, // Use pooled connections
  maxConnections: 1, // Limits simultaneous connections
  maxMessages: Infinity,
  debug: true, // Enable debug logging
  logger: true, // Log to console
});

/**
 * Creates an HTML email body with professional formatting
 * @param {Object} data - The form submission data
 * @returns {string} HTML formatted email body
 */
const createEmailBody = (data) => {
  const timestamp = new Date().toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "long",
  });

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
      <h1 style="color: #4F46E5; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #E5E7EB;">
        New Pet Care Inquiry
      </h1>
      
      <h2 style="color: #4B5563; margin-top: 20px;">Contact Information</h2>
      <div style="background: #F3F4F6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
      </div>

      <h2 style="color: #4B5563; margin-top: 20px;">Pet Information</h2>
      <div style="background: #F3F4F6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
        <p><strong>Dog's Name:</strong> ${data.dogName || "Not provided"}</p>
        <p><strong>Service Requested:</strong> ${
          data.service || "Not specified"
        }</p>
      </div>

      <h2 style="color: #4B5563; margin-top: 20px;">Message</h2>
      <div style="background: #F3F4F6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
        <p style="white-space: pre-wrap;">${data.message}</p>
      </div>

      <div style="color: #6B7280; font-size: 0.875rem; margin-top: 30px; padding-top: 10px; border-top: 1px solid #E5E7EB;">
        <p>Submitted at: ${timestamp}</p>
      </div>
    </div>
  `;

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
          .field { margin-bottom: 20px; }
          .label { font-weight: bold; color: #2c5282; margin-bottom: 5px; }
          .content { background-color: #fff; padding: 10px; border-left: 3px solid #e2e8f0; }
          .timestamp { font-size: 0.9em; color: #718096; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2 style="margin:0;color:#2d3748">New Contact Form Submission</h2>
          </div>
          <div class="field">
            <div class="label">Name:</div>
            <div class="content">${data.name}</div>
          </div>
          <div class="field">
            <div class="label">Email:</div>
            <div class="content">${data.email}</div>
          </div>
          <div class="field">
            <div class="label">Subject:</div>
            <div class="content">${data.subject}</div>
          </div>
          <div class="field">
            <div class="label">Message:</div>
            <div class="content">${data.message}</div>
          </div>
                  <div class="field">
                    <div class="label">Dog's Name:</div>
                    <div class="content">${data.dogName || "N/A"}</div>
                  </div>
                  <div class="field">
                    <div class="label">Phone:</div>
                    <div class="content">${data.phone || "N/A"}</div>
                  </div>
                  <div class="field">
                    <div class="label">Service Interested In:</div>
                    <div class="content">${data.service || "N/A"}</div>
                  </div>
          <div class="timestamp">
            Submitted on: ${timestamp}
          </div>
        </div>
      </body>
    </html>
  `;
};

/**
 * Sends an email using the configured transport
 * @param {Object} formData - The form submission data
 * @returns {Promise} Resolves when email is sent
 */
export const sendEmail = async (formData) => {
  console.log("Attempting to send email with data:", {
    name: formData.name,
    email: formData.email,
    service: formData.service,
    dogName: formData.dogName,
  });

  const mailOptions = {
    from: {
      name: "GooglyPet Contact Form",
      address: process.env.EMAIL_USER,
    },
    to: process.env.EMAIL_USER,
    replyTo: formData.email,
    subject: formData.subject || `New inquiry from ${formData.name}`,
    html: createEmailBody(formData),
    text: `New inquiry from ${formData.name}\n\nContact Info:\nName: ${
      formData.name
    }\nEmail: ${formData.email}\nPhone: ${
      formData.phone || "Not provided"
    }\n\nPet Info:\nDog's Name: ${
      formData.dogName || "Not provided"
    }\nService: ${formData.service || "Not specified"}\n\nMessage:\n${
      formData.message
    }\n\nSubmitted at: ${new Date().toLocaleString()}`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

/**
 * Send OTP email
 * @param {Object} mailOptions - The mail options object
 * @returns {Promise} Resolves when email is sent
 */
export const sendOTPEmail = async (mailOptions) => {
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("OTP email sent successfully:", info);
    return info;
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw error;
  }
};
