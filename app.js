import cors from "cors";
import path from "path";
import ejs from "ejs";
import pkg from "pg";
import db from "./src/models/index.js";
import express from "express";
import session from "express-session";
import pgSession from "connect-pg-simple";
import expressLayouts from "express-ejs-layouts";
import cookieParser from "cookie-parser";
import userRoutes from "./src/routes/api/userRoutes.js";
import supplierRoutes from "./src/routes/api/supplierRoutes.js";
import carParkRoutes from "./src/routes/api/carParkRoutes.js";
import rateBandRoutes from "./src/routes/api/rateBandRoutes.js";
import priceRoutes from "./src/routes/api/priceRoutes.js";
import bookingRoutes from "./src/routes/api/bookingRoutes.js";
import overageRateRoutes from "./src/routes/api/overageRateRoutes.js";
import discountCodeRoutes from "./src/routes/api/discountCodeRoutes.js";
import frontendRoutes from "./src/routes/web/frontEndRoutes.js";
import setHeaderVariant from "./src/middleware/setHeaderVariant.js";
import errorHandling from "./src/middleware/errorHandler.js";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PgSession = pgSession(session);
const { Pool } = pkg;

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
    store: new PgSession({ pool: pgPool, tableName: "session" }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7,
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
app.use(express.static(path.join(__dirname, "public")));

// Web Routes
app.use("/", frontendRoutes);
app.use(express.static("src/public"));

// API Private Routes
app.use("/api/u", userRoutes);
app.use("/api/sp", supplierRoutes);
app.use("/api/cp", carParkRoutes);
app.use("/api/rb", rateBandRoutes);
app.use("/api/pr", priceRoutes);
app.use("/api/ov", overageRateRoutes);
app.use("/api/dc", discountCodeRoutes);

// API Public Routes
app.use("/api/bk", bookingRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/debug-session", (req, res) => {
  res.json({
    userId: req.session.userId,
    session: req.session,
  });
});

// Global 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: "Not Found" });
});

// Error handling middleware
app.use(errorHandling);

export default app;
