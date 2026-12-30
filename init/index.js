const mongoose=require("mongoose");
const initData=require("./data.js");
const foodListing=require("../models/foodlistings");

main()
.then(()=>{
    console.log("Connected with database");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/learning');
}
const initDb = async()=>{
    await foodListing.deleteMany({});
    await foodListing.insertMany(initData.data);
    console.log("data was initalized");
}

initDb();
