const express=require("express");
const router=express.Router();
const user=require("../models/user.js");
const wrapAsync=require("../utils/wrapAsync.js");
const passport = require("passport");

router.get("/signup",(req,res)=>{
    res.render("./users/signup.ejs");
});

router.post("/signup",wrapAsync(async(req,res)=>{
    try{
        let {username,email,password}=req.body;
    let newUser=new user({username,email});
    let registeredUser= await user.register(newUser,password);
    console.log(registeredUser);
    req.flash("success","welcome to MilesToExplore");
    res.redirect("/listing");
    }catch(e){
        req.flash("error","the user is already registered");
        res.redirect("/signup");
    }
}));

router.get("/login",(req,res)=>{
    res.render("./users/login.ejs");
});

router.post("/login",passport.authenticate('local',{failureFlash:true}),async(req,res)=>{
req.flash("success","welcom to MilesToExplore");
res.redirect("/listing");
});

module.exports=router;