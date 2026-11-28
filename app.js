const express=require("express")
const app=express();
const mongoose=require("mongoose")
const path=require("path")
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const expressError=require("./utils/expressError.js");
const listings=require("./routes/listings");
const reviews=require("./routes/reviews");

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





main().then(()=>{
    console.log("connected to DB")
}).catch((err)=>{
    console.log(err);
})

//listings routes
app.use("/listing",listings);

//reviews routes
app.use("/listing/:id/review",reviews);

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