const { timeStamp } = require("console");
const mongoose  = require("mongoose");


const   USERSCHEMA = new mongoose.Schema({

    status:{
        type:String,
        enum:['active','inactive'],
        default:'active'
    },
    name:{
        type:String,
        required:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        trim:true,
    },

    password:{
    type:String,
    required:true,
    },

    phone:{
        type:String,
    },

    profileImage:{
        type:String
    },

    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },

    isVerified:{
        type:Boolean,
        default:false
    }
},{
timestamp:true});


const USERMODEL = mongoose.model("User",USERSCHEMA);

module.exports = USERMODEL;

