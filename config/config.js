import dotenv from "dotenv";
dotenv.config();

const { DATABASE_URL } = process.env;

export default {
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
        rejectUnauthorized: false, // accept Amazon RDS self-signed cert
      },
    },
  },
};
