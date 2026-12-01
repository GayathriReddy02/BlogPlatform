const express = require("express");

const articleController = require("../controllers/article.controller");

const authenticate = require("../middleware/auth.middleware");

const authorize = require("../middleware/role.middleware");


const {
  validateArticle,
  validateArticleUpdate,
  validateArticleQuery
} = require("../validators/article.validator");

const commentController = require("../controllers/comment.controller");

const { validateComment } = require("../validators/comment.validator");


const router = express.Router();

router.use(authenticate);

router.post(
  "/",
  authorize("author"),
  validateArticle,
  articleController.createArticle,
);

router.post(
    "/:id/comments",
    authorize("reader", "author"),
    validateComment,
    commentController.createComment
);

router.get(
    "/",
    authorize("reader", "author"),
    validateArticleQuery,
    articleController.getAllArticles
);

router.get("/mine", authorize("author"), articleController.getMyArticles);

router.get(
  "/manage",
  authorize("author"),
  articleController.getManagedArticles,
);

router.get(
  "/slug/:slug",
  authorize("reader", "author"),
  articleController.getArticleBySlug,
);


router.get(
    "/:id/comments",
    authorize("reader", "author"),
    commentController.getArticleComments
);

router.patch(
  "/:id",
  authorize("author"),
  validateArticleUpdate,
  articleController.updateArticle,
);

router.delete("/:id", authorize("author"), articleController.deleteArticle);

router.get(
  "/:id/preview",
  authorize("author"),
  articleController.previewArticle,
);

router.patch(
  "/:id/publish",
  authorize("author"),
  articleController.publishArticle,
);

router.patch(
  "/:id/unpublish",
  authorize("author"),
  articleController.unpublishArticle,
);

router.patch(
  "/:id/archive",
  authorize("author"),
  articleController.archiveArticle,
);

module.exports = router;
