const router = require("express").Router();
const controller = require("@src/controllers/post.controller");

// router.get("/", controller.getAllPosts);
/**
 * URL: ?page=1&limit=20
 */
router.get("/", controller.getPostsPerPage);
router.get("/:user_id", controller.getPostsByUserId);

module.exports = router;
