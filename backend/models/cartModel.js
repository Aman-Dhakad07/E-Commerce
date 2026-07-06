const mongoose = require("mongoose");

const CARTSCHEMA = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product'
            },

            quantity:{
                type:Number,
                default:1
            }
        }
    ],

    totalPrice:{
        type:Number,
        default:0
    }
},
{
    timestamps:true
});

const CARTMODEL = mongoose.model("cart",CARTSCHEMA);

module.exports = CARTMODEL;
