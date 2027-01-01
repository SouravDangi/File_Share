import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { apiLimiter } from "./middleware/rateLimiters.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import downloadRoutes from "./routes/downloadRoutes.js";

const app = express();

app.use(express.json());
app.use("/api", apiLimiter);

// API routes
app.use("/api", authRoutes);
app.use("/api", fileRoutes);
app.use("/api", downloadRoutes);

// Serve the built React client (single-server deployment) with SPA fallback,
// so links like /share/:key load the app instead of returning 404.
const dist = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../client/dist",
);
app.use(express.static(dist));
app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));

app.use(errorHandler);

export default app;
