const express=require("express");
const router=express.Router();
const user=require("../models/user.js");
const wrapAsync=require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirectUrl}=require("../middleware.js");

router.get("/signup",(req,res)=>{
    res.render("./users/signup.ejs");
});

router.post("/signup",wrapAsync(async(req,res)=>{
    try{
        let {username,email,password}=req.body;
    let newUser=new user({username,email});
    let registeredUser= await user.register(newUser,password);
    req.logIn(registeredUser,(err)=>{
        if(err){
             next(err);
        }
        req.flash("success","welcome to MilesToExplore");
    res.redirect("/listing");
    });
    
    }catch(e){
        req.flash("error","the user is already registered");
        res.redirect("/signup");
    }
}));

router.get("/login",(req,res)=>{
    res.render("./users/login.ejs");
});

router.post("/login",saveRedirectUrl,passport.authenticate('local',{failureFlash:true}),async(req,res)=>{
req.flash("success","welcome to MilesToExplore");
let redirectUrl= res.locals.redirectUrl ||"/listing";
res.redirect(redirectUrl);
});

router.get("/logout",(req,res,next)=>{
req.logOut((err)=>{
    if(err){
     return next(err);   
    }
});
    req.flash("success","You logged out successfully");
    res.redirect("/listing");
});

module.exports=router;