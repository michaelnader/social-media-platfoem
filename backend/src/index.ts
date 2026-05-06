import express, { type ErrorRequestHandler } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { config } from "./config.js";
import { HttpError } from "./lib/httpError.js";
import authRoutes from "./routes/auth.js";
import chatRoutes from "./routes/chats.js";
import "./db.js";

const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (config.corsOrigins.includes(origin)) return cb(null, true);
      cb(new HttpError(403, "cors_blocked", `Origin ${origin} not allowed`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", env: config.nodeEnv, time: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);

app.use((req, _res, next) => {
  next(new HttpError(404, "not_found", `Cannot ${req.method} ${req.originalUrl}`));
});

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({
      error: { code: err.code, message: err.message, details: err.details },
    });
    return;
  }
  console.error("[unhandled]", err);
  res.status(500).json({ error: { code: "internal", message: "Internal server error" } });
};
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`[elama-backend] listening on http://localhost:${config.port}`);
  console.log(`[elama-backend] env=${config.nodeEnv}, db=${config.databasePath}`);
  console.log(`[elama-backend] cors=${config.corsOrigins.join(", ")}`);
});
