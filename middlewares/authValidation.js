const Blog = require("../models/blogDB");
const Review = require("../models/reviewDB");

module.exports.isAlreadyLoggedIn = (req, res, next) => {
    if (req.isAuthenticated()) {
        req.flash("error", "You are already logged in!");
        return res.redirect("/api/blogs"); 
    }
    next();
};

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in!");
        return res.redirect("/api/auth/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let blog = await Blog.findById(id);
    
    if (!blog.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this blog!");
        return res.redirect(`/api/blogs/${id}`);
    }
    next();
};


module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params; 
    let review = await Review.findById(reviewId);
    
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You didn't write this comment!");
        return res.redirect(`/api/blogs/${id}`);
    }
    next();
};