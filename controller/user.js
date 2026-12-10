const user=require("../models/user.js");


module.exports.renderSignUpPage=(req,res)=>{
    res.render("../views/users/signup.ejs");
}

module.exports.signUp=async(req,res,next)=>{
    try{
        let {username,email,password}=req.body;
    let newUser=new user({username,email});
    let registeredUser= await user.register(newUser,password);
    req.logIn(registeredUser,(err)=>{
        if(err){
             return next(err);
        }
        req.flash("success","welcome to MilesToExplore");
    res.redirect("/listing");
    });
    
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginPage=(req,res)=>{
    res.render("./users/login.ejs");
}

module.exports.logIn=async(req,res)=>{
req.flash("success","welcome to MilesToExplore");
let redirectUrl=res.locals.redirectUrl || "listing";
res.redirect(redirectUrl);
}

module.exports.logOut=(req,res,next)=>{
req.logOut((err)=>{
    if(err){
     return next(err);   
    }
});
    req.flash("success","You logged out successfully");
    res.redirect("/listing");
}