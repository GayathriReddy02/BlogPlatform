const mongoose = require("mongoose");

const Comment = require("../models/comment.model");

const Article = require("../models/article.model");

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const validateId = (id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw createError("Invalid ID", 400);
  }
};

const createComment = async (articleId, userId, commentData) => {
  validateId(articleId);

  const article = await Article.findById(articleId);

  if (!article) {
    throw createError("Article not found", 404);
  }

  if (article.status !== "published") {
    throw createError("Comments are allowed only on published articles", 409);
  }

  const comment = await Comment.create({
    article: articleId,
    user: userId,
    content: commentData.content,
    isHidden: false,
  });

  await comment.populate("user", "displayName");

  return comment;
};

const getArticleComments = async (articleId, userRole) => {
  validateId(articleId);

  const article = await Article.findById(articleId);

  if (!article) {
    throw createError("Article not found", 404);
  }

  if (article.status === "draft" && userRole !== "author") {
    throw createError("Article not found", 404);
  }

  const filter = {
    article: articleId,
  };

  if (userRole !== "author") {
    filter.isHidden = false;
  }

  const comments = await Comment.find(filter)
    .populate("user", "displayName")
    .sort({ createdAt: -1, _id: -1 });

  return comments;
};



const updateCommentVisibility = async (id, isHidden) => {
  validateId(id);

  const comment = await Comment.findByIdAndUpdate(
    id,
    {
      $set: {
        isHidden: isHidden,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!comment) {
    throw createError("Comment not found", 404);
  }

  return comment;
};


const updateComment = async (commentId, userId, content) => {

  validateId(commentId);

  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw createError("Comment not found", 404);
  }

  if (
    !comment.user ||
    comment.user.toString() !== userId.toString()
  ) {
    throw createError(
      "You can only edit your own comments",
      403
    );
  }

  if (typeof content !== "string" || !content.trim()) {
    throw createError("Comment content is required", 400);
  }

  comment.content = content.trim();

  await comment.save();

  await comment.populate("user", "displayName");

  return comment;
};


const deleteComment = async (commentId, userId, role) => {

  validateId(commentId);

  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw createError("Comment not found", 404);
  }

  const isOwner =
    comment.user?.toString() === userId.toString();

  const isAuthor = role === "author";

  if (!isOwner && !isAuthor) {
    throw createError(
      "You are not authorized to delete this comment",
      403
    );
  }

  await comment.deleteOne();

  return {
    message: "Comment deleted successfully"
  };
};

module.exports = {
  createComment,
  getArticleComments,
  deleteComment,
  updateCommentVisibility,
  updateComment,
  deleteComment
};
