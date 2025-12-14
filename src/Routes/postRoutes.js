const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const postController = require("../controllers/postController");

const postRoutes = require("./src/Routes/postRoutes.js");
app.use("/api", postRoutes);

router.use(authMiddleware);

router.post("/posts", postController.createPost);
router.get("/posts", postController.getPosts);
router.get("/posts/:id", postController.getPostById);
router.put("/posts/:id", postController.updatePost);
router.delete("/posts/:id", postController.deletePost);

module.exports = router;
