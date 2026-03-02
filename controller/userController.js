const User = require("../models/usersDB");

// --------------  USER REGISTER -------------------

exports.renderUserRegisterForm = (req, res) => {
  res.render("users/register");
};

exports.userRegister = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    const newUser = new User({
      name,
      username,
      email,
      role: "user",
      isVerified: false,
    });
    const registeredUser = await User.register(newUser, password);

    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash("success", `Welcome to Blogify, ${name}!`);
      return res.redirect("/api/blogs");
    });
  } catch (e) {
    req.flash("error", e.message);
    return res.redirect("/api/auth/register");
  }
};

// --------------  USER LOGIN -------------------

exports.renderUserLoginForm = (req, res) => {
  res.render("users/login");
};

// userController.js
exports.userLoginSuccess = (req, res) => {
  req.flash("success", "Welcome back!");
  const redirectUrl = res.locals.redirectUrl || "/api/blogs";
  delete req.session.redirectUrl;
  return res.redirect(redirectUrl);
};

// --------------  USER LOGOUT -------------------
module.exports.userlogout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "Goodbye! See you soon.");
    return res.redirect("/api/auth/login");
  });
};
