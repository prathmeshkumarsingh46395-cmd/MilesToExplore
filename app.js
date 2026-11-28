const express=require("express")
const app=express();
const mongoose=require("mongoose")
const Listing=require("./models/listing.js")//. ya .. files se phele lagate hai and bina dot ka kuch toh uska matlab woh npm package hai
const path=require("path")
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const wrapAsync=require("./utils/wrapAsync.js");
const expressError=require("./utils/expressError.js");
const {listingSchema,reviewSchema}=require("./schema.js");
const Review=require("./models/reviews.js")

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")))
let mongo_url='mongodb://127.0.0.1:27017/MilesToExplore';

async function main() {
    await mongoose.connect(mongo_url);
}

const validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new expressError(400,errMsg);
    }else{
        next();
    }
}

const validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new expressError(400,errMsg);
    }else{
        next();
    }
}



main().then(()=>{
    console.log("connected to DB")
}).catch((err)=>{
    console.log(err);
})

//index Route 
app.get("/listing",wrapAsync(async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}));
//show route
app.get("/listing/:id/show",wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id).populate("reviews");   
    res.render("listings/show.ejs",{list:list});
}));

app.get("/listing/new",(req,res)=>{
    res.render("listings/new.ejs");
});

//post route
app.post("/listing",validateListing,wrapAsync(async (req,res,next)=>{
    let newListing=new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listing");
}));
//edit route
app.get("/listing/:id/edit",wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
}));
//update Route
app.put("/listing/:id/edit",validateListing,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});//this is deconstruction of js object
    res.redirect(`/listing/${id}/show`);
}));
//delete route
app.delete("/listing/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listing");
}));

//post review route 
app.post("/listing/:id/review",validateReview,wrapAsync(async(req,res)=>{
    let listing=await Listing.findById(req.params.id);
    let newReview= new Review(req.body.review);
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    console.log("review is saved");
    res.redirect(`/listing/${req.params.id}/show`);
}));

//delete review route
app.delete("/listing/:id/reviews/:reviewId",wrapAsync(async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull : {reviews: reviewId    }});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listing/${id}/show`);
}));

app.all("/*splat",(req,res,next)=>{
next(new expressError(404,"page not found!"));
})

app.use((err,req,res,next)=>{
    let {statusCode=500,message="something went wrong"}=err;
    res.render("error.ejs",{message});
    // res.status(statusCode).send(message);
});


app.listen(8080,(req,res)=>{
    console.log("listening on port ");
});