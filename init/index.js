const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");

let mongo_url='mongodb://127.0.0.1:27017/MilesToExplore';

async function main() {
    await mongoose.connect(mongo_url);
}

main().then(()=>{
    console.log("connected to DB")
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(mongo_url);
}

const initDB=async ()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"6b0eba1cc411a99948a3b476"}));
    await Listing.insertMany(initData.data);

}

initDB();  