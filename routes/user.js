const express=require("express");
const router=express.Router();
const user=require("../models/user.js");
const wrapAsync=require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirectUrl}=require("../middleware.js");
const userController=require("../controller/user.js");

router.route("/signup").get(userController.renderSignUpPage).post(wrapAsync(userController.signUp));

router.route("/login").get(userController.renderLoginPage).post(saveRedirectUrl,passport.authenticate('local',{failureFlash:true}),userController.logIn);

router.route("/logout").get(userController.logOut);

module.exports=router;