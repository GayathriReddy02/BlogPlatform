const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    article: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Article",
      required: true,
    },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
},

    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    isHidden: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

commentSchema.index({
  article: 1,
  createdAt: -1,
});

commentSchema.index({ user: 1 });

const Comment = mongoose.model("Comment", commentSchema);

module.exports = Comment;
