const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");//. ya .. files se phele lagate hai and bina dot ka kuch toh uska matlab woh npm package hai
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");







//index Route 
router.get("/",wrapAsync(async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}));
//show route
router.get("/:id/show",wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"},}).populate("owner");   
    if(!list){
        req.flash("error","listing does not exist");
        return res.redirect("/listing");
    }
    res.render("listings/show.ejs",{list:list});
}));

router.get("/new",isLoggedIn,(req,res)=>{
    
    res.render("listings/new.ejs");
});

//post route
router.post("/",isLoggedIn,isOwner,validateListing,wrapAsync(async (req,res,next)=>{
    let newListing=new Listing(req.body.listing);
    await newListing.save();
    req.flash("success","New listing added");
    res.redirect("/listing");
}));
//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","listing does not exist");
        return res.redirect("/listing");
    }
    res.render("listings/edit.ejs",{listing});
}));
//update Route
router.put("/:id/edit",isLoggedIn,isOwner,validateListing,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});//this is deconstruction of js object
    req.flash("success","listing updated");
    res.redirect(`/listing/${id}/show`);
}));
//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","listing deleted");
    res.redirect("/listing");
}));


module.exports=router;