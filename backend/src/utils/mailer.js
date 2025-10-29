import { Resend } from 'resend';
import dotenv from "dotenv";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

// For backward compatibility, verify connection
export const verifyConnection = async () => {
  try {
    console.log("Verifying Resend API connection...");
    await resend.emails.send({
      from: "Googly Pet <onboarding@resend.dev>",
      to: "goooglypetboarding@gmail.com",
      subject: "Connection Test",
      text: "Resend API connection test successful"
    });
    console.log("Resend API connection established successfully");
    return true;
  } catch (error) {
    console.error("Resend API connection failed:", error);
    return false;
  }
};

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

  const emailOptions = {
    from: "Googly Pet <onboarding@resend.dev>",
    to: "goooglypetboarding@gmail.com",
    reply_to: formData.email,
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
    }\n\nSubmitted at: ${new Date().toLocaleString()}`
  };

  try {
    const { data, error } = await resend.emails.send(emailOptions);
    if (error) throw error;
    console.log("Email sent successfully:", data);
    return { messageId: data.id }; // Keep consistent with nodemailer's response format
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
    const { data, error } = await resend.emails.send({
      from: "Googly Pet Admin <onboarding@resend.dev>",
      to: mailOptions.to,
      subject: mailOptions.subject,
      html: mailOptions.html,
      text: mailOptions.text
    });
    
    if (error) throw error;
    console.log("OTP email sent successfully:", data);
    return { messageId: data.id }; // Keep consistent with nodemailer's response format
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw error;
  }
};
