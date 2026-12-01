const Article = require("../models/article.model");

const generateBaseSlug = (title) => {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "article";
};

const generateUniqueSlug = async (title) => {
    const baseSlug = generateBaseSlug(title);

    let slug = baseSlug;
    let suffix = 2;

    while (await Article.exists({ slug })) {
        slug = `${baseSlug}-${suffix}`;
        suffix++;
    }

    return slug;
};

module.exports = generateUniqueSlug;