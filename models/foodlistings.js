const mongoose = require('mongoose');

const Schema= mongoose.Schema;

const foodListingSchema=new Schema(
    {
        title:{
            type : String,
            required : true
        },
        size:{
            type:Array,
        },
        image:{
            type:String,
            default:"https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            set:(v)=>v==="" ? "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" : v
        },
        location:{
            type:String,
            required:true
        },
        price:{
            type:Number,
            required:true
        }
    }
)

const foodListing = mongoose.model("foodListing",foodListingSchema);

module.exports = foodListing;