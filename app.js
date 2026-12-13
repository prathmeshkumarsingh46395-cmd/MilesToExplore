if(process.env.NODE_ENV!="production"){
require('dotenv').config()
}

const express=require("express")
const app=express();
const mongoose=require("mongoose")
const path=require("path")
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const expressError=require("./utils/expressError.js");
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash=require('connect-flash');
const User=require("./models/user.js");
const LocalStrategy=require("passport-local");
const passport = require("passport");


app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")))

const listingRouter=require("./routes/listings");
const reviewRouter=require("./routes/reviews");
const userRouter=require("./routes/user");

const mongoAtlasUrl=process.env.AtlasDB_URL;

async function main() {
    await mongoose.connect(mongoAtlasUrl);
}





main().then(()=>{
    console.log("connected to DB")
}).catch((err)=>{
    console.log(err);
})

console.log(MongoStore);

const store=MongoStore.default.create({
    mongoUrl:mongoAtlasUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600,
});


const sessionOptions={
    store,
     resave:false,
    saveUninitialized:true,
    secret:process.env.SECRET,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
};


store.on("error",(err)=>{
    console.log("Error in MongoSession Store",err);
});


app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//used to initialize locals variables
app.use((req,res,next)=>{
    res.locals.success=req.flash('success');
    res.locals.error=req.flash('error');
    res.locals.user=req.user;
    next();
});

//listings routes
app.use("/listing",listingRouter);

//reviews routes
app.use("/listing/:id/review",reviewRouter);

//reviews routes
app.use("/",userRouter);

app.get("/", (req, res) => {
    res.redirect("/listing");
});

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