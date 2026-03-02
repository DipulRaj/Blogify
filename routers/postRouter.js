const express = require("express");

const { validateCreateBlog } = require("../middlewares/postValidation");

const wrapAsync = require("../utils/wrapAsync");

const {upload} = require("../config/cloudConfig")

const {
  blogs,
  createBlog,
  renderNewBlogForm,
  showBlog,
  renderEditBlogForm,
  updateBlog,
  deleteBlog,
} = require("../controller/postController");

const { isLoggedIn, isOwner} = require("../middlewares/authValidation");

const postRouter = express.Router();

// --------------  Home All Post Router || Create New Post(Post Method) -------------------
postRouter
  .route("/")
  .get(wrapAsync(blogs))
  .post(isLoggedIn, upload.single("image"), validateCreateBlog, wrapAsync(createBlog));

// --------------  Render New Form To Create New Post  -------------------
postRouter.route("/new").get(isLoggedIn, renderNewBlogForm);

// --------------  Show Post || Edit Post(Put Method) || Destroy Post -------------------

postRouter
  .route("/:id")
  .get(wrapAsync(showBlog))
  .put(isLoggedIn, isOwner, upload.single("image"), validateCreateBlog, wrapAsync(updateBlog))
  .delete(isLoggedIn, isOwner, wrapAsync(deleteBlog));

// --------------  Render Edit Form To Update Post  -------------------

postRouter.route("/:id/edit").get(isLoggedIn, isOwner, renderEditBlogForm);

module.exports = postRouter;
