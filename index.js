const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const articleRoutes = require("./routes/articleRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const therapistRoutes = require("./routes/therapistRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Use Routes
app.use("/api/auth", authRoutes);          
app.use("/api/user", userRoutes);         
app.use("/api/article", articleRoutes);   
app.use("/api/session", sessionRoutes);   
app.use("/api/therapist", therapistRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



