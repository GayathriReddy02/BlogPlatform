const Tag = require("../models/tag.model");
const mongoose = require("mongoose");
const Article = require("../models/article.model");

const generateSlug = (name) => {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

const validateId = (id) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        const error = new Error("Invalid tag ID");
        error.statusCode = 400;
        throw error;
    }
};




const createTag = async (tagData) => {
    const name = tagData.name.trim().toLowerCase();
    const slug = generateSlug(name);

    const existingTag = await Tag.findOne({
        $or: [
            { name },
            { slug }
        ]
    });

    if (existingTag) {
        const error = new Error("Tag already exists");
        error.statusCode = 409;
        throw error;
    }

    const tag = await Tag.create({
        name,
        slug
    });

    return tag;
};




const getAllTags = async () => {
    const tags = await Tag.find()
        .sort({ name: 1 });

    return tags;
};



const getTagById = async (id) => {
    validateId(id);

    const tag = await Tag.findById(id);

    if (!tag) {
        const error = new Error("Tag not found");
        error.statusCode = 404;
        throw error;
    }

    return tag;
};


const updateTag = async (id, tagData) => {
    const tag = await getTagById(id);

    const name = tagData.name.trim().toLowerCase();
    const slug = generateSlug(name);

    const existingTag = await Tag.findOne({
        _id: { $ne: id },
        $or: [
            { name },
            { slug }
        ]
    });

    if (existingTag) {
        const error = new Error("Tag already exists");
        error.statusCode = 409;
        throw error;
    }

    tag.name = name;
    tag.slug = slug;

    await tag.save();

    return tag;
};




const deleteTag = async (id) => {
    validateId(id);

    const tag = await Tag.findById(id);

    if (!tag) {
        const error = new Error("Tag not found");
        error.statusCode = 404;
        throw error;
    }

    const isTagUsed = await Article.exists({
        tags: id
    });

    if (isTagUsed) {
        const error = new Error(
            "Cannot delete a tag associated with articles"
        );

        error.statusCode = 409;
        throw error;
    }

    await tag.deleteOne();

    return tag;
};


module.exports = {
    createTag,
    getAllTags,
    getTagById,
    updateTag,
    deleteTag
};