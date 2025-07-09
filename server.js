import dotenv from "dotenv";
import fs from "fs";

const HOST = process.env.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1";

// Load the appropriate .env file
const envFile =
  process.env.NODE_ENV === "production" ? ".env.production" : ".env";
if (fs.existsSync(envFile)) {
  dotenv.config({ path: envFile });
  console.log(`✅ Loaded environment variables from ${envFile}`);
} else {
  console.error(`❌ Environment file ${envFile} not found`);
}

console.log("Loaded ENV:", process.env);

import app from "./app.js";
import { sequelize } from "./src/models/index.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully.");

    app.listen(PORT, HOST, () => {
      console.log(`🚀 Server is running at http://${HOST}:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect to the database:", err.message);
    process.exit(1);
  }
}

startServer();
