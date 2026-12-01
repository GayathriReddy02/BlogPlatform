const mongoose = require("mongoose");

const User = require("../models/user.model");
const Article = require("../models/article.model");
const getPagination = require("../utils/pagination");

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateId = (id) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw createError("Invalid user ID", 400);
    }
};

const getAllUsers = async () => {
    const users = await User.find()
        .select("displayName email role createdAt")
        .sort({ createdAt: -1, _id: -1 });

    return users;
};

const getUserById = async (id) => {
    validateId(id);

    const user = await User.findById(id)
        .select("displayName email role createdAt");

    if (!user) {
        throw createError(
            "User not found",
            404
        );
    }

    return user;
};


const updateUserRole = async (
    targetUserId,
    currentUserId,
    newRole
) => {
    validateId(targetUserId);

    if (
        !["reader", "author"].includes(newRole)
    ) {
        throw createError("Invalid role", 400);
    }

    if (
        targetUserId.toLowerCase() ===
        currentUserId.toString().toLowerCase()
    ) {
        throw createError(
            "You cannot change your own role",
            403
        );
    }

    const user = await User.findById(targetUserId);

    if (!user) {
        throw createError(
            "User not found",
            404
        );
    }

    if (user.role !== newRole) {
        user.role = newRole;

        await user.save();
    }

    return {
        id: user._id,
        displayName: user.displayName,
        email: user.email,
        role: user.role
    };
};


const getUserArticles = async (userId, query = {}) => {
    validateId(userId);

    const { page, limit, skip } =
        getPagination(query);

    const user = await User.findById(userId)
        .select("displayName");

    if (!user) {
        throw createError(
            "User not found",
            404
        );
    }

    const filter = {
        author: userId,
        status: "published"
    };

    const [articles, totalArticles] =
        await Promise.all([
            Article.find(filter)
                .select("-body")
                .populate("tags", "name slug")
                .sort({ publishedAt: -1, _id: -1 })
                .skip(skip)
                .limit(limit),

            Article.countDocuments(filter)
        ]);

    const totalPages = Math.ceil(
        totalArticles / limit
    );

    return {
        author: user,
        count: articles.length,
        articles,
        pagination: {
            page,
            limit,
            totalArticles,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage:
                page > 1 && totalPages > 0
        }
    };
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    getUserArticles
};