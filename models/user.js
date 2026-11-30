const mongoose=require("mongoose");
const Schema=mongoose.Schema;//taki baar baar mongoose.Schema na likhna pade
const passportLocalMongoose=require("passport-local-mongoose");

const userSchema=new Schema({
    email:{
        type:String,
        required:true
    }
});

userSchema.plugin(passportLocalMongoose);
module.exports=mongoose.model("User",userSchema);