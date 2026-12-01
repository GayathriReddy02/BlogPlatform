const commentService = require("../services/comment.service");


const handleError = (res, error) => {
  return res.status(error.statusCode || 500).json({
    success: false,
    message: error.statusCode ? error.message : "Internal server error",
  });
};

const createComment = async (req, res) => {
  try {
    const comment = await commentService.createComment(
      req.params.id,
      req.user._id,
      req.body,
    );

    return res.status(201).json({
      success: true,
      message: "Comment created successfully",
      data: comment,
    });
  } catch (error) {
    console.error("Create Comment Error:", error);

    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode
            ? error.message
            : "Internal server error"
    });
  }
};

const getArticleComments = async (req, res) => {
  try {
    const comments = await commentService.getArticleComments(
      req.params.id,
      req.user.role,
    );

    return res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    console.error("Get Article Comments Error:", error);

    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode
            ? error.message
            : "Internal server error"
    });
  }
};


const updateComment = async (req, res) => {

    try {

        const comment =
            await commentService.updateComment(
                req.params.id,
                req.user._id,
                req.body.content
            );

        return res.status(200).json({
            success: true,
            message: "Comment updated successfully",
            data: comment
        });

    } catch (error) {

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });

    }
};

const deleteComment = async (req, res) => {
    try {

        await commentService.deleteComment(
            req.params.id,
            req.user._id,
            req.user.role
        );

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully"
        });

    } catch (error) {

        console.error("Delete Comment Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });

    }
};

const hideComment = async (req, res) => {
  try {
    const comment = await commentService.updateCommentVisibility(
      req.params.id,
      true,
    );

    return res.status(200).json({
      success: true,
      message: "Comment hidden successfully",
      data: comment,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

const unhideComment = async (req, res) => {
  try {
    const comment = await commentService.updateCommentVisibility(
      req.params.id,
      false,
    );

    return res.status(200).json({
      success: true,
      message: "Comment restored successfully",
      data: comment,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  createComment,
  getArticleComments,
  updateComment,
  deleteComment,
  hideComment,
  unhideComment,
};
