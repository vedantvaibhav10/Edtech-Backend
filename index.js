const express = require("express");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const cors = require("cors");
const { connect } = require("./config/database");

// Load environment variables
dotenv.config();

// Connect to database
connect();

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors());

// Import routes
const authRoutes = require("./routes/auth");
const categoryRoutes = require("./routes/category");
const courseRoutes = require("./routes/course");
const contactRoutes = require("./routes/contact");
const profileRoutes = require("./routes/profile");
const paymentsRoutes = require("./routes/payments");
const ratingRoutes = require("./routes/rating");
const sectionRoutes = require("./routes/section");
const subsectionRoutes = require("./routes/subsection");

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/course", courseRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/rating", ratingRoutes);
app.use("/api/section", sectionRoutes);
app.use("/api/subsection", subsectionRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Error handling middleware (optional)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
