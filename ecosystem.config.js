// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "hilltop",
      script: "./server.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "development",
        DOTENV_CONFIG_PATH: ".env",
      },
      env_production: {
        NODE_ENV: "production",
        DOTENV_CONFIG_PATH: ".env.production",
      },
    },
  ],
};
