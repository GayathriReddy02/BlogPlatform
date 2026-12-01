const validateComment = (req, res, next) => {
    const { content } = req.body || {};

    if (
        typeof content !== "string" ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Comment content is required"
        });
    }

    if (content.trim().length > 500) {
        return res.status(400).json({
            success: false,
            message: "Comment cannot exceed 500 characters"
        });
    }

    next();
};

module.exports = { validateComment };