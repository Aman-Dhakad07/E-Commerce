const mongoose  = require("mongoose");


const WISHLISTSCHEMA  = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    products:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product'
        }
    ]
},
{
    timestamps:true
});


const WISHLISTSMODEL = mongoose.model("wishlist",WISHLISTSCHEMA);

module.exports = WISHLISTSCHEMA;


