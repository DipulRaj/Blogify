const express = require("express");
const router = express.Router({mergeParams: true});

const wrapAsync = require("../utils/wrapAsync");
const {isLoggedIn, isReviewAuthor} = require("../middlewares/authValidation");

const {createReview, deleteReview} = require("../controller/reviewController");

router.route("/")
    .post(isLoggedIn, wrapAsync(createReview))


router.route("/:reviewId")
    .delete(isLoggedIn, isReviewAuthor, wrapAsync(deleteReview))


module.exports = router;