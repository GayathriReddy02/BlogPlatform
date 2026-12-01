const validateTag = (req, res, next) => {
    const { name } = req.body || {};

    if (
        typeof name !== "string" ||
        !name.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Tag name is required"
        });
    }

    if (name.trim().length > 50) {
        return res.status(400).json({
            success: false,
            message: "Tag name cannot exceed 50 characters"
        });
    }

    if (!/[a-zA-Z0-9]/.test(name)) {
        return res.status(400).json({
            success: false,
            message: "Tag must contain letters or numbers"
        });
    }

    next();
};

module.exports = { validateTag };