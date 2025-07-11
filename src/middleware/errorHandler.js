import { sendGeneralEmail } from "../services/emailService.js";

const errorHandling = (err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    status: 500,
    message: "Something went wrong",
    error: err.message,
  });

  // Only send alert if running in production
  if (process.env.NODE_ENV === "production") {
    const errorDetails = `
      <p><strong>500 Error occurred</strong></p>
      <p><strong>URL:</strong> ${req.originalUrl}</p>
      <p><strong>Method:</strong> ${req.method}</p>
      <p><strong>User-Agent:</strong> ${req.headers["user-agent"]}</p>
      <p><strong>Error Message:</strong> ${err.message}</p>
      <pre style="background:#f9f9f9; padding:10px; border-radius:5px;">${err.stack}</pre>
    `;

    sendGeneralEmail(
      "philip@hilltoplodgeparking.com",
      "🚨 500 Server Error",
      errorDetails,
    ).catch((emailErr) => {
      console.error("Failed to send error alert email:", emailErr);
    });
  }
};

export default errorHandling;
