const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },

        summary: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        body: {
            type: String,
            required: true,
            trim: true
        },

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        tags: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Tag"
                }
            ],
            required: true,
            validate: {
                validator: function (value) {
                    return value.length > 0;
                },
                message: "At least one tag is required"
            }
        },

        status: {
            type: String,
            enum: ["draft", "published", "archived"],
            default: "draft"
        },

        publishedAt: {
            type: Date,
            default: null
        },
        readingTime: {
            type: Number,
            default: 1,
            min: 1
        },
    },
    {
        timestamps: true
    }
);

articleSchema.index({ status: 1, publishedAt: -1 });
articleSchema.index({ author: 1 });
articleSchema.index({ tags: 1 });

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;