const mongoose = require("mongoose");

const validateFields = (body, isUpdate = false) => {
    const fields = ["title", "summary", "body", "tags"];

    if (!body || typeof body !== "object" ||
        Array.isArray(body)) {
        return "Invalid request body";
    }

    if (isUpdate &&
        !fields.some(field => body[field] !== undefined)) {
        return "Provide at least one field to update";
    }

    for (const field of ["title", "summary", "body"]) {
        if (!isUpdate || body[field] !== undefined) {
            if (
                typeof body[field] !== "string" ||
                !body[field].trim()
            ) {
                return `${field} is required`;
            }
        }
    }

    if (body.title !== undefined &&
        body.title.trim().length > 200) {
        return "Title cannot exceed 200 characters";
    }

    if (body.summary !== undefined &&
        body.summary.trim().length > 500) {
        return "Summary cannot exceed 500 characters";
    }

    if (!isUpdate || body.tags !== undefined) {
        if (
            !Array.isArray(body.tags) ||
            body.tags.length === 0
        ) {
            return "At least one tag is required";
        }

        const validTags = body.tags.every(
            id => typeof id === "string" &&
                mongoose.isObjectIdOrHexString(id)
        );

        if (!validTags) {
            return "Invalid tag ID";
        }
    }

    return null;
};

const validateArticle = (req, res, next) => {
    const error = validateFields(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    next();
};

const validateArticleUpdate = (req, res, next) => {
    const error = validateFields(req.body, true);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    next();
};


const validateArticleQuery = (req, res, next) => {
    const { search, tag, sort, page, limit } = req.query;

    if (
        search !== undefined &&
        (
            typeof search !== "string" ||
            search.length > 100
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid search value"
        });
    }

    if (
        tag !== undefined &&
        (
            typeof tag !== "string" ||
            tag.length > 100
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid tag value"
        });
    }

    if (
        sort !== undefined &&
        !["newest", "oldest"].includes(sort)
    ) {
        return res.status(400).json({
            success: false,
            message: "Sort must be newest or oldest"
        });
    }

    for (const value of [page, limit]) {
        if (
            value !== undefined &&
            (
                typeof value !== "string" ||
                !/^[1-9]\d*$/.test(value)
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Page and limit must be positive integers"
            });
        }
    }

    next();
};

module.exports = {
    validateArticle,
    validateArticleUpdate,
    validateArticleQuery
};