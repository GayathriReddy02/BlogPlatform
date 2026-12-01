const userService = require("../services/user.service");

const handleError = (res, error) => {
    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode
            ? error.message
            : "Internal server error"
    });
};


const getAllUsers = async (req, res) => {
    try {
        const users =
            await userService.getAllUsers();

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const getUserById = async (req, res) => {
    try {
        const user =
            await userService.getUserById(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const updateUserRole = async (req, res) => {
    try {
        const user =
            await userService.updateUserRole(
                req.params.id,
                req.user._id,
                req.body.role
            );

        return res.status(200).json({
            success: true,
            message: "User role updated successfully",
            data: user
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const getUserArticles = async (req, res,next) => {
    try {


        const data =
    await userService.getUserArticles(
        req.params.id,
        req.query
    );

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    getUserArticles
};