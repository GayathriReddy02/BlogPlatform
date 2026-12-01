const validateRoleUpdate = (req, res, next) => {
    const { role } = req.body || {};

    const allowedRoles = ["reader", "author"];

    if (!allowedRoles.includes(role)) {
        return res.status(400).json({
            success: false,
            message: "Role must be reader or author"
        });
    }

    next();
};

module.exports = {
    validateRoleUpdate
};