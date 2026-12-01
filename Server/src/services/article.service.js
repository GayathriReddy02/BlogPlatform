const mongoose = require("mongoose");

const Article = require("../models/article.model");
const Tag = require("../models/tag.model");
const Comment = require("../models/comment.model");
const getPagination = require("../utils/pagination");

const generateUniqueSlug = require("../utils/slug");
const calculateReadingTime = require("../utils/readingTime");
const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const escapeRegex = (text) => {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const validateId = (id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw createError("Invalid article ID", 400);
  }
};

const validateTags = async (tags) => {
  const uniqueTags = [...new Set(tags.map((id) => id.toLowerCase()))];

  const count = await Tag.countDocuments({
    _id: { $in: uniqueTags },
  });

  if (count !== uniqueTags.length) {
    throw createError("One or more tags do not exist", 400);
  }

  return uniqueTags;
};

const createArticle = async (articleData, userId) => {
  const { title, summary, body, tags } = articleData;

  const validTags = await validateTags(tags);

  for (let attempt = 0; attempt < 5; attempt++) {
    const slug = await generateUniqueSlug(title);

    try {
      const article = await Article.create({
        title,
        slug,
        summary,
        body,
        tags: validTags,
        author: userId,
        status: "draft",
        readingTime: calculateReadingTime(body),
        publishedAt: null,
      });

      return article;
    } catch (error) {
      if (error.code === 11000 && error.keyPattern?.slug) {
        continue;
      }

      throw error;
    }
  }

  throw createError("Unable to allocate unique article slug", 409);
};

const getAllArticles = async (query = {}) => {
    const {
        search,
        tag,
        sort = "newest"
    } = query;

    const {
        page,
        limit,
        skip
    } = getPagination(query);
const filter = {
    status: "published"
};

if (search && search.trim()) {

    const searchRegex = new RegExp(
        escapeRegex(search.trim()),
        "i"
    );

     const matchingTags = await Tag.find({
        name: searchRegex
    }).select("_id");

    const tagIds = matchingTags.map(tag => tag._id);

    filter.$or = [
        { title: searchRegex },
        { summary: searchRegex },
          { tags: { $in: tagIds } }
    ];

}
    if (tag && tag.trim()) {
        const tagDocument = await Tag.findOne({
            slug: tag.trim().toLowerCase()
        });

        if (!tagDocument) {
            return {
                articles: [],
                pagination: {
                    page,
                    limit,
                    totalArticles: 0,
                    totalPages: 0,
                    hasNextPage: false,
                    hasPreviousPage: false
                }
            };
        }

        filter.tags = tagDocument._id;
    }

    const sortOrder = sort === "oldest" ? 1 : -1;

    const [articles, totalArticles] =
        await Promise.all([
            Article.find(filter)
                .select("-body")
                .populate("author", "displayName")
                .populate("tags", "name slug")
                .sort({
                    publishedAt: sortOrder,
                    _id: sortOrder
                })
                .skip(skip)
                .limit(limit),

            Article.countDocuments(filter)
        ]);

    const totalPages = Math.ceil(
        totalArticles / limit
    );

    return {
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

const getArticleBySlug = async (slug, user) => {
  const filter = { slug };

  if (user.role === "reader") {
    filter.status = {
      $in: ["published", "archived"],
    };
  }

  const article = await Article.findOne(filter)
    .populate("author", "displayName")
    .populate("tags", "name slug");

  if (!article) {
    throw createError("Article not found", 404);
  }

  return article;
};

const getMyArticles = async (userId) => {
  return await Article.find({
    author: userId,
  })
    .populate("tags", "name slug")
    .sort({ createdAt: -1 });
};

const getManagedArticles = async () => {
  return await Article.find()
    .populate("author", "displayName")
    .populate("tags", "name slug")
    .sort({ createdAt: -1 });
};

const updateArticle = async (id, articleData) => {
  validateId(id);

  const article = await Article.findById(id);

  if (!article) {
    throw createError("Article not found", 404);
  }

  const allowedFields = ["title", "summary", "body"];

  for (const field of allowedFields) {
    if (articleData[field] !== undefined) {
      article[field] = articleData[field];
    }
  }

  if (articleData.tags !== undefined) {
    article.tags = await validateTags(articleData.tags);
  }

  if (articleData.body !== undefined) {
    article.readingTime = calculateReadingTime(article.body);
  }

  await article.save();

  return article;
};

const previewArticle = async (id) => {
  validateId(id);

  const article = await Article.findById(id)
    .populate("author", "displayName")
    .populate("tags", "name slug");

  if (!article) {
    throw createError("Article not found", 404);
  }

  return article;
};

const publishArticle = async (id, userId) => {
  validateId(id);

  const article = await Article.findById(id);

  if (!article) {
    throw createError("Article not found", 404);
  }

  if (article.author.toString() !== userId.toString()) {
    throw createError("You can publish only your own articles", 403);
  }

  if (article.status !== "draft") {
    throw createError("Only draft articles can be published", 409);
  }

  await validateTags(article.tags.map((tag) => tag.toString()));

  article.status = "published";
  article.publishedAt = new Date();

  article.readingTime = calculateReadingTime(article.body);

  await article.save();

  return article;
};

const unpublishArticle = async (id) => {
  validateId(id);

  const article = await Article.findById(id);

  if (!article) {
    throw createError("Article not found", 404);
  }

  if (article.status !== "published") {
    throw createError("Only published articles can be unpublished", 409);
  }

  article.status = "draft";
  article.publishedAt = null;

  await article.save();

  return article;
};

const archiveArticle = async (id, userId) => {
  validateId(id);

  const article = await Article.findById(id);

  if (!article) {
    throw createError("Article not found", 404);
  }

  if (article.author.toString() !== userId.toString()) {
    throw createError("You can archive only your own articles", 403);
  }

  if (article.status !== "published") {
    throw createError("Only published articles can be archived", 409);
  }

  article.status = "archived";

  await article.save();

  return article;
};

const deleteArticle = async (id, userId) => {
  validateId(id);

  const article = await Article.findOneAndDelete({
    _id: id,
    author: userId,
  });

  if (!article) {
    throw createError("Article not found or you are not its owner", 404);
  }

  await Comment.deleteMany({
    article: id,
  });

  return article;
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
  archiveArticle,

};
