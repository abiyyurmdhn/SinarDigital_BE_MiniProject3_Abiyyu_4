const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Berhasil masuk route protected ✅",
    userFromToken: req.user,
  });
});

module.exports = router;
