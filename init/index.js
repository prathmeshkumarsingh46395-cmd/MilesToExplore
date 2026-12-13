const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");
require('dotenv').config({ path: "../.env" })

let mongo_url=process.env.AtlasDB_URL;

async function main() {
    await mongoose.connect(mongo_url);
}

main().then(()=>{
    console.log("connected to DB")
}).catch((err)=>{
    console.log(err);
})


const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6b19798fb420c1c898fe5cd8",
        geometry: { type: "Point", coordinates: [77.209, 28.6139] },
    }));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();  