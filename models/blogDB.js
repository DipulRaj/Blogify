const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    image: {
      url: {
        type: String,
        default: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format&fit=crop",
      },
      filename: {
        type: String,
        default: "default_image",
      },
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
  },
  { timestamps: true },
);

blogSchema.post("findOneAndDelete", async function (blog) {
  if (blog) {
    const Review = mongoose.model("Review");
    await Review.deleteMany({
      _id: { $in: blog.reviews },
    });
  }
});

module.exports = mongoose.model("Blog", blogSchema);
