import { sendGeneralEmail } from "../services/emailService.js";

const errorHandling = (err, req, res, next) => {
  console.error(err.stack);

  const isProd = process.env.NODE_ENV === "production";

  if (req.accepts("html")) {
    res.status(500).render("error", {
      errorMessage: isProd ? null : err.message,
      stylesheets: ["/css/tailwind.css", "/css/global.css"],
      title: "Something went wrong",
    });
  } else if (req.accepts("json")) {
    res.status(500).json({
      status: 500,
      message: "Something went wrong",
      error: err.message,
    });
  } else {
    res.status(500).type("txt").send("Internal Server Error");
  }

  if (isProd) {
    const errorDetails = `
      <p><strong>500 Error occurred</strong></p>
      <p><strong>URL:</strong> ${req.originalUrl}</p>
      <p><strong>Method:</strong> ${req.method}</p>
      <p><strong>User-Agent:</strong> ${req.headers["user-agent"]}</p>
      <p><strong>Error Message:</strong> ${err.message}</p>
      <p><strong>Query Params:</strong> ${JSON.stringify(req.query)}</p>
      <p><strong>Body:</strong> ${JSON.stringify(req.body)}</p>
      <pre style="background:#f9f9f9; padding:10px; border-radius:5px;">${err.stack}</pre>
    `;

    sendGeneralEmail(
      "phil@hilltoplodgeparking.com",
      "🚨 500 Server Error",
      errorDetails,
    ).catch((emailErr) => {
      console.error("Failed to send error alert email:", emailErr);
    });
  }
};

export default errorHandling;
