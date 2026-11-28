const mongoose=require("mongoose");
const Schema=mongoose.Schema;//taki baar baar mongoose.Schema na likhna pade

const reviewSchema=new Schema({
    comment:String,
    rating:{
        type:Number,
        min:1,
        max:5
    },
    date:{
        type:Date,
        default:Date.now()
    }
});

module.exports=new mongoose.model("Review",reviewSchema);