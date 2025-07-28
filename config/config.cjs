const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const envFile =
  process.env.NODE_ENV === "production" ? ".env.production" : ".env";

if (fs.existsSync(envFile)) {
  dotenv.config({ path: path.resolve(__dirname, "../" + envFile) });
  console.log(`✅ Loaded environment variables from ${envFile}`);
} else {
  console.warn(`⚠️ Environment file ${envFile} not found`);
}

module.exports = {
  development: {
    use_env_variable: "DATABASE_URL",
    dialect: "postgres",
  },
  test: {
    use_env_variable: "DATABASE_URL",
    dialect: "postgres",
  },
  production: {
    use_env_variable: "DATABASE_URL",
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};
