const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const { rateLimit } = require("express-rate-limit");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const tagRoutes = require("./routes/tag.routes");
const articleRoutes = require("./routes/article.routes");
const commentRoutes = require("./routes/comment.routes");
const userRoutes = require("./routes/user.routes");
const notFound = require("./middleware/notFound.middleware");

const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

app.use(
  express.json({
    limit: "100kb",
  }),
);

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Try again later.",
  },
});

if (process.env.NODE_ENV !== "test") {
  app.use("/api", apiLimiter);
}

app.get("/api/health", (req, res) => {
  res.status(200).json({
    message: "Blog Platform API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);

app.use(errorHandler);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Invalid endpoint. The requested API does not exist.",
    path: req.originalUrl,
  });
});

module.exports = app;
