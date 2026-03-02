const express = require("express");
const userRouter = express.Router();
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync");

// Controllers
const {
  renderUserRegisterForm,
  renderUserLoginForm,
  userRegister,
  userLoginSuccess,
  userlogout,
} = require("../controller/userController");

// Middlewares
const { validateSignUpSchema } = require("../middlewares/userValidation");
const {
  isAlreadyLoggedIn,
  saveRedirectUrl,
} = require("../middlewares/authValidation");

// Register Routes
userRouter
  .route("/register")
  .get(isAlreadyLoggedIn, renderUserRegisterForm)
  .post(validateSignUpSchema, wrapAsync(userRegister));

// Login Routes
userRouter
  .route("/login")
  .get(isAlreadyLoggedIn, renderUserLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/api/auth/login",
      failureFlash: true,
    }),
    userLoginSuccess 
  );

// Logout Route
userRouter.route("/logout").get(userlogout);

module.exports = userRouter;