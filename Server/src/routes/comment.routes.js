const express = require("express");

const commentController = require("../controllers/comment.controller");

const authenticate = require("../middleware/auth.middleware");

const authorize = require("../middleware/role.middleware");
const { validateComment } = require("../validators/comment.validator");

const router = express.Router();

router.use(authenticate);

router.delete(
  "/:id",
  authorize("reader", "author"),
  commentController.deleteComment,
);

router.patch("/:id/hide", authorize("author"), commentController.hideComment);

router.patch(
  "/:id/unhide",
  authorize("author"),
  commentController.unhideComment,
);



router.patch(
    "/:id",
    authorize("reader", "author"),
    validateComment,
    commentController.updateComment
);



router.delete(
    "/:id",
    authorize("reader", "author"),
    commentController.deleteComment
);

module.exports = router;
