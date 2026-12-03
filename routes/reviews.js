const express=require("express");
const router=express.Router({mergeParams:true});
const Review=require("../models/reviews.js")
const wrapAsync=require("../utils/wrapAsync.js");
const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js");
const reviewController=require("../controller/review.js");




//post review route 
router.route("/").post(isLoggedIn,validateReview,wrapAsync(reviewController.addNewReview));

//delete review route
router.route("/:reviewId").delete(isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports=router;