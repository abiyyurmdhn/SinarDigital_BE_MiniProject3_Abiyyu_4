require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

const authRoutes = require("./src/Routes/authRoutes.js");
app.use("/api/auth", authRoutes);

const profileRoutes = require("./src/Routes/profileRoutes.js");
app.use("/api", profileRoutes);

const postRoutes = require("./src/Routes/postRoutes.js");
app.use("/api", postRoutes);

const PORT = process.env.PORT || 40000;
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
