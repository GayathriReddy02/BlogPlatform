const articleService = require("../services/article.service");

const handleError = (res, error) => {
    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Article slug already exists"
        });
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode
            ? error.message
            : "Internal server error"
    });
};

const createArticle = async (req, res) => {
    try {
        const article = await articleService.createArticle(
            req.body,
            req.user._id
        );

        return res.status(201).json({
            success: true,
            message: "Article created successfully",
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};

const getAllArticles = async (req, res) => {
    try {
        const result =
            await articleService.getAllArticles(
                req.query
            );

        return res.status(200).json({
            success: true,
            count: result.articles.length,
            data: result.articles,
            pagination: result.pagination
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const getArticleBySlug = async (req, res) => {
    try {
        const article =
            await articleService.getArticleBySlug(
                req.params.slug,
                req.user
            );

        return res.status(200).json({
            success: true,
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const getMyArticles = async (req, res) => {
    try {
        const articles =
            await articleService.getMyArticles(
                req.user._id
            );

        return res.status(200).json({
            success: true,
            count: articles.length,
            data: articles
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const getManagedArticles = async (req, res) => {
    try {
        const articles =
            await articleService.getManagedArticles();

        return res.status(200).json({
            success: true,
            count: articles.length,
            data: articles
        });

    } catch (error) {
        return handleError(res, error);
    }
};



const updateArticle = async (req, res) => {
    try {
        const article =
            await articleService.updateArticle(
                req.params.id,
                req.body
            );

        return res.status(200).json({
            success: true,
            message: "Article updated successfully",
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};



const previewArticle = async (req, res) => {
    try {
        const article =
            await articleService.previewArticle(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const publishArticle = async (req, res) => {
    try {
        const article =
            await articleService.publishArticle(
                req.params.id,
                req.user._id
            );

        return res.status(200).json({
            success: true,
            message: "Article published successfully",
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const unpublishArticle = async (req, res) => {
    try {
        const article =
            await articleService.unpublishArticle(
                req.params.id
            );

        return res.status(200).json({
            success: true,
            message: "Article unpublished successfully",
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};

const archiveArticle = async (req, res) => {
    try {
        const article =
            await articleService.archiveArticle(
                req.params.id,
                req.user._id
            );

        return res.status(200).json({
            success: true,
            message: "Article archived successfully",
            data: article
        });

    } catch (error) {
        return handleError(res, error);
    }
};



const deleteArticle = async (req, res) => {
    try {
        await articleService.deleteArticle(
            req.params.id,
            req.user._id
        );

        return res.status(200).json({
            success: true,
            message: "Article deleted successfully"
        });

    } catch (error) {
        return handleError(res, error);
    }
};


module.exports = {
    createArticle,
    getAllArticles,
    getArticleBySlug,
    getMyArticles,
    getManagedArticles,
    updateArticle,
    deleteArticle,
    previewArticle,
    publishArticle,
    unpublishArticle,
    archiveArticle
};