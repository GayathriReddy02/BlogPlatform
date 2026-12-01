const express = require("express");

const userController = require("../controllers/user.controller");

const authenticate = require("../middleware/auth.middleware");

const authorize = require("../middleware/role.middleware");

const { validateRoleUpdate } = require("../validators/user.validator");

const router = express.Router();

router.use(authenticate);

router.get("/", authorize("author"), userController.getAllUsers);

router.get("/:id", authorize("author"), userController.getUserById);

router.patch(
  "/:id/role",
  authorize("author"),
  validateRoleUpdate,
  userController.updateUserRole,
);

router.get(
  "/:id/articles",
  authorize("reader", "author"),
  userController.getUserArticles,
);

module.exports = router;
