const Blog = require("../models/blogDB");
const Review = require("../models/reviewDB");
const cloudinary = require("cloudinary").v2;
const mongoose = require("mongoose");

// --------------  Home All Post Controller  -------------------
exports.blogs = async (req, res) => {
  const blogs = await Blog.find();
  blogs.forEach((blog) => {
    blog.shortTitle = blog.title.slice(0, 50) + "...";
    blog.shortContent = blog.content.slice(0, 30) + "...";
  });

  const ltBlogs = await Blog.find().sort({ createdAt: -1 }).limit(12);
  ltBlogs.forEach((blog) => {
    blog.shortTitle = blog.title.slice(0, 50) + "...";
    blog.shortContent = blog.content.slice(0, 30) + "...";
  });

  res.render("blogs/index", { blogs, ltBlogs });
};

// --------------  Create New Post Controller  -------------------

exports.renderNewBlogForm = (req, res) => {
  res.render("blogs/createNew");
};

exports.createBlog = async (req, res) => {
  const { title, content, category } = req.body;
  const blog = new Blog({ title, content, category });

  if (req.file) {
    blog.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  blog.author = req.user._id;

  await blog.save();

  req.flash("success", "Blog created successfully");
  return res.redirect(`/api/blogs/${blog._id}`);
};

// --------------  Show Post Controller  -------------------
exports.showBlog = async (req, res) => {
  let { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    console.log(`Invalid ID detected: ${id}`); 
    return res.redirect("/api/blogs");
  }

  const blog = await Blog.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("author");

  if (!blog) {
    req.flash("error", "Blog not found!");
    return res.redirect("/api/blogs");
  }

  res.render("blogs/show", { blog });
};

// --------------  Edit Post Controller  -------------------
exports.renderEditBlogForm = async (req, res) => {
  let { id } = req.params;
  const blog = await Blog.findById(id);

  if (!blog) {
    req.flash("error", "Blog not found!");
    return res.redirect("/api/blogs");
  }

  let originalImageUrl = blog.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

  res.render("blogs/editBlog", { blog, originalImageUrl });
};

exports.updateBlog = async (req, res) => {
  let { id } = req.params;

  let blog = await Blog.findById(id);

  if (!blog) {
    req.flash("error", "Blog not found!");
    return res.redirect("/api/blogs");
  }

  blog.title = req.body.title;
  blog.content = req.body.content;
  blog.category = req.body.category;

  if (req.file) {
    if (blog.image.filename !== "default_blog_image") {
      await cloudinary.uploader.destroy(blog.image.filename);
    }

    blog.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  await blog.save();

  req.flash("success", "Blog Updated successfully");
  return res.redirect(`/api/blogs/${id}`);
};

// -------------- Delete Post Controller  -------------------
exports.deleteBlog = async (req, res) => {
  let { id } = req.params;

  const blog = await Blog.findById(id);

  if (!blog) {
    req.flash("error", "Blog not found!");
    return res.redirect("/api/blogs");
  }

  if (blog.image.filename !== "default_blog_image") {
    await cloudinary.uploader.destroy(blog.image.filename);
  }

  await Blog.findByIdAndDelete(id);
  res.redirect("/api/blogs");
};
