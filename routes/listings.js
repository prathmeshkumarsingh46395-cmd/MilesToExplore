const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const expressError=require("../utils/expressError.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const Listing=require("../models/listing.js")//. ya .. files se phele lagate hai and bina dot ka kuch toh uska matlab woh npm package hai


const validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new expressError(400,errMsg);
    }else{
        next();
    }
}




//index Route 
router.get("/",wrapAsync(async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}));
//show route
router.get("/:id/show",wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id).populate("reviews");   
    res.render("listings/show.ejs",{list:list});
}));

router.get("/new",(req,res)=>{
    res.render("listings/new.ejs");
});

//post route
router.post("/",validateListing,wrapAsync(async (req,res,next)=>{
    let newListing=new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listing");
}));
//edit route
router.get("/:id/edit",wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
}));
//update Route
router.put("/:id/edit",validateListing,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});//this is deconstruction of js object
    res.redirect(`/listing/${id}/show`);
}));
//delete route
router.delete("/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listing");
}));


module.exports=router;