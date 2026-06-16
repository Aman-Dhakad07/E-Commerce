const mongoose  = require("mongoose");

const ADDRESSSCHEMA = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    fullName:{
        type:String,
        required:true
    },

    phone:{
        type:String,
        required:true
    },

    addressLine1:{
        type:String,
        required:true
    },

    addressLine2:{
        type:String
    },

    city:{
        type:String,
        required:true
    },

    state:{
        type:String,
        required:true
    },

    country:{
        type:String,
        default:'India'
    },

    pincode:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

const ADDRESSMODEL = mongoose.model("address",ADDRESSSCHEMA);

module.exports = ADDRESSMODEL;