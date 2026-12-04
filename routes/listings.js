const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controller/listing.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});


router.route("/").get(wrapAsync(listingController.index)).post(isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(listingController.saveNewListing));

router.route("/new").get(isLoggedIn,listingController.showNewForm);

router.route("/:id/show").get(wrapAsync(listingController.showListing));

router.route("/:id/edit").get(isLoggedIn,isOwner,wrapAsync(listingController.editListingForm)).put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updateListing));

router.route("/:id").delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));

module.exports=router;