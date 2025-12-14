const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const adminRoutes = require("./src/Routes/adminRoutes.js");
app.use("/api", adminRoutes);

router.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    message: "Halo admin 👑",
    user: req.user
  });
});

module.exports = router;