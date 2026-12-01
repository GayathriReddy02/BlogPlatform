const tagService = require("../services/tag.service");

const handleError = (res, error) => {
    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Tag already exists"
        });
    }

    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode
            ? error.message
            : "Internal server error"
    });
};




const createTag = async (req, res) => {
    try {
        const tag = await tagService.createTag(req.body);

        return res.status(201).json({
            success: true,
            message: "Tag created successfully",
            data: tag
        });

    } catch (error) {
        return handleError(res, error);
    }
};


const getAllTags = async (req, res) => {
    try {
        const tags = await tagService.getAllTags();

        return res.status(200).json({
            success: true,
            count: tags.length,
            data: tags
        });

    } catch (error) {
        return handleError(res, error);
    }
};




const getTagById = async (req, res) => {
    try {
        const tag = await tagService.getTagById(
            req.params.id
        );

        return res.status(200).json({
            success: true,
            data: tag
        });

    } catch (error) {
        return handleError(res, error);
    }
};




const updateTag = async (req, res) => {
    try {
        const tag = await tagService.updateTag(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Tag updated successfully",
            data: tag
        });

    } catch (error) {
        return handleError(res, error);
    }
};



const deleteTag = async (req, res) => {
    try {
        await tagService.deleteTag(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Tag deleted successfully"
        });

    } catch (error) {
        return handleError(res, error);
    }
};


module.exports = {
    createTag,
    getAllTags,
    getTagById,
    updateTag,
    deleteTag
};