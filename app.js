import cors from "cors";
import path from "path";
import ejs from "ejs";
import pkg from "pg";
import express from "express";
import session from "express-session";
import pgSession from "connect-pg-simple";
import expressLayouts from "express-ejs-layouts";
import cookieParser from "cookie-parser";
import frontendRoutes from "./src/routes/web/frontEndRoutes.js";
import setHeaderVariant from "./src/middleware/setHeaderVariant.js";
import errorHandling from "./src/middleware/errorHandler.js";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PgSession = pgSession(session);
const { Pool } = pkg;

const origLog = console.log;
const origError = console.error;

console.log = (...args) => {
  const timestamp = new Date().toISOString();
  origLog(`[${timestamp}]`, ...args);
};

console.error = (...args) => {
  const timestamp = new Date().toISOString();
  origError(`[${timestamp}]`, ...args);
};

const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : false,
});

app.set("trust proxy", 1);
app.use(
  session({
    store: new PgSession({
      pool: pgPool,
      tableName: "session",
      pruneSessionInterval: 60 * 60, // every hour
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  }),
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(expressLayouts);
app.use(setHeaderVariant);

app.engine("ejs", ejs.renderFile);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));
app.set("layout", "layout");

// Serve static files - css, js
app.use(express.static(path.join(__dirname, "src/public")));

// Inject current URL into template for page-specific filtering
app.use((req, res, next) => {
  res.locals.currentUrl = req.originalUrl;
  next();
});

// Web Routes
app.use("/", frontendRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Global 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: "Not Found" });
});

// Error handling middleware
app.use(errorHandling);

export default app;
