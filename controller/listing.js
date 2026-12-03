const Listing=require("../models/listing.js");

module.exports.index=async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}

module.exports.showListing=async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"},}).populate("owner");   
    if(!list){
        req.flash("error","listing does not exist");
        return res.redirect("/listing");
    }
    res.render("listings/show.ejs",{list:list});
}

module.exports.showNewForm=(req,res)=>{
    
    res.render("listings/new.ejs");
}

module.exports.saveNewListing=async (req,res,next)=>{
    let newListing=new Listing(req.body.listing);
    await newListing.save();
    req.flash("success","New listing added");
    res.redirect("/listing");
}

module.exports.editListingForm=async (req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","listing does not exist");
        return res.redirect("/listing");
    }
    res.render("listings/edit.ejs",{listing});
}

module.exports.updateListing=async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});//this is deconstruction of js object
    req.flash("success","listing updated");
    res.redirect(`/listing/${id}/show`);
}

module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","listing deleted");
    res.redirect("/listing");
}