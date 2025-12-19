const {onRequest} = require("firebase-functions/v2/https");
const axios = require("axios");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

// Cloud Function to handle contact form submission with reCAPTCHA verification
exports.submitContactForm = onRequest({
  cors: true,
  memory: "512MiB",
}, async (req, res) => {
  // Only accept POST requests
  if (req.method !== "POST") {
    return res.status(405).json({error: "Method not allowed"});
  }

  try {
    const {name, email, company, message, recaptchaToken} = req.body;

    // Validate required fields
    if (!name || !email || !message || !recaptchaToken) {
      return res.status(400).json({error: "Missing required fields"});
    }

    // Verify reCAPTCHA token with Google
    // Use environment variables for v2 functions
    const secret = process.env.RECAPTCHA_SECRET;

    console.log("Environment check - Secret exists:", !!secret);
    console.log("Secret first 10 chars:", secret ? secret.substring(0, 10) : "MISSING");

    if (!secret) {
      console.error("reCAPTCHA secret not configured");
      return res.status(500).json({error: "Server configuration error"});
    }

    console.log("Verifying reCAPTCHA token...");

    const verificationResponse = await axios.post(
        "https://www.google.com/recaptcha/api/siteverify",
        null,
        {
          params: {
            secret: secret,
            response: recaptchaToken,
          },
        },
    );

    const {success, score, "error-codes": errorCodes} = verificationResponse.data;

    // Log the full response for debugging
    console.log("reCAPTCHA verification response:", JSON.stringify(verificationResponse.data));
    console.log("reCAPTCHA score:", score);
    console.log("reCAPTCHA success:", success);
    if (errorCodes) {
      console.log("reCAPTCHA error codes:", errorCodes);
    }

    // Check if reCAPTCHA verification passed
    // Score ranges from 0.0 (bot) to 1.0 (human)
    // Adjust threshold as needed (0.5 is recommended)
    if (!success || (score !== undefined && score < 0.3)) {
      console.log("reCAPTCHA verification failed. Score:", score);
      return res.status(400).json({
        error: "reCAPTCHA verification failed",
        score: score,
      });
    }

    // Store the form submission in Firestore
    let submissionRef = null;
    try {
      const db = admin.firestore();
      submissionRef = await db.collection("contact_submissions").add({
        name,
        email,
        company: company || "",
        message,
        recaptchaScore: score || null,
        timestamp: admin.firestore.FieldValue.serverTimestamp(),
        processed: false,
      });
      console.log("Form submission stored in Firestore:", submissionRef.id);
    } catch (firestoreError) {
      console.warn("Firestore not available, skipping database storage:", firestoreError.message);
      // Continue without Firestore
    }

    // Send email notification
    try {
      const gmailUser = process.env.GMAIL_USER;
      const gmailPassword = process.env.GMAIL_PASSWORD;

      if (!gmailUser || !gmailPassword) {
        console.warn("Gmail credentials not configured, skipping email");
        // Continue without sending email
      } else {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: gmailUser,
            pass: gmailPassword,
          },
        });

        const mailOptions = {
          from: gmailUser,
          to: "hello@sigmaticlabs.io",
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Company:</strong> ${company || "N/A"}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
            <hr>
            <p><small>reCAPTCHA Score: ${score || "N/A"}</small></p>
            <p><small>Submission ID: ${submissionRef ? submissionRef.id : "Not stored"}</small></p>
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log("Email notification sent successfully");
      }
    } catch (emailError) {
      console.error("Error sending email:", emailError);
      // Don't fail the whole request if email fails
    }

    // Success response
    return res.status(200).json({
      success: true,
      message: "Form submitted successfully",
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});
