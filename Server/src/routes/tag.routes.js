const express = require("express");

const tagController = require("../controllers/tag.controller");

const authenticate = require("../middleware/auth.middleware");

const authorize = require("../middleware/role.middleware");

const { validateTag } = require("../validators/tag.validator");

const router = express.Router();



router.use(authenticate);



router.post(
    "/",
    authorize("author"),
    validateTag,
    tagController.createTag
);



router.get(
    "/",
    authorize("reader", "author"),
    tagController.getAllTags
);



router.get(
    "/:id",
    authorize("reader", "author"),
    tagController.getTagById
);


router.patch(
    "/:id",
    authorize("author"),
    validateTag,
    tagController.updateTag
);



router.delete(
    "/:id",
    authorize("author"),
    tagController.deleteTag
);


module.exports = router;