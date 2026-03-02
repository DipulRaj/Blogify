const Blog = require("../models/blogDB");
const Review = require("../models/reviewDB");

exports.createReview = async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
        req.flash("error", "Blog not found!");
        return res.redirect("/api/blogs");
    }

    const {review} = req.body; 
    
    const newReview = new Review({
        comment: review,
    });
    newReview.author = req.user._id;

    blog.reviews.push(newReview);

    await newReview.save();
    await blog.save();

    req.flash("success", "Comment added!");
    res.redirect(`/api/blogs/${blog._id}`);
};

exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params; 

    await Blog.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Comment deleted!");
    res.redirect(`/api/blogs/${id}`);
};