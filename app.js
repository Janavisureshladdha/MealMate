const express=require("express");
const app = express();
const foodListing = require("./models/foodlistings.js");
const mongoose = require('mongoose');
const path=require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

app.set('view engine', 'ejs'); 
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'))
app.engine('ejs',ejsMate);


main()
.then(()=>{
    console.log("Connected with database");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/learning');
}

app.get("/",(req,res)=>{
    res.send("I am on the main page");
})

// app.get("/testing",async(req,res)=>{
//     let sampledata=new foodListing(
//         {
//             title:"Biriyani",
//             size:["S","M","L"],
//             location:"tathawde,Pune",
//             price:200
//         }
//     )
//     await sampledata.save();
//     console.log("data is saved");
//     res.send("Successful Testing");
// })

//index Route
app.get("/listing",async (req,res)=>{
    let allListings=await foodListing.find();
    res.render("listings/index.ejs",{allListings}); 
})

//New Route
app.get("/listing/new",(req,res)=>{
    res.render("listings/new.ejs");
})

//createRoute
app.post("/listing/create",async(req,res)=>{
    let listing = req.body.listing;
    const newListing = new foodListing(listing);
    await newListing.save();
    res.redirect("/listing");
})

//delete Route
app.delete("/listing/:id",async (req,res)=>{
    let {id} = req.params;
    const del = await foodListing.findByIdAndDelete(id);
    res.redirect("/listing");
})

//edit route
app.get("/listing/:id/edit",async (req,res)=>{
    let {id} = req.params;
    const listing = await foodListing.findById(id);
    console.log(listing);
    res.render("listings/edit.ejs",{listing});
})

app.patch("/listing/:id",async (req,res)=>{
    let {id} = req.params;
    const updatedListing =await foodListing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listing/${id}`);
})

//show Route
app.get("/listing/:id",async (req,res)=>{
    let {id} = req.params;  //object destructuring
    let listing = await foodListing.findById(id);
    console.log(listing);
    res.render("listings/show.ejs",{listing});
})

app.listen(8080,()=>{
    console.log("app is listening at port 8080");
})