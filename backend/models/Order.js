const { timeStamp } = require('console');
const mongoose=require('mongoose');

const orderSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },

    orderItems:[
        {
            name:String,
            quantity:String,
            price:Number,
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product'
            }
        }
    ],

    shippingAddress:{
        address:String,
        city:String,
        pincode:Number,
        country:String
    },
    totalprice:Number

},{

   timestamps:true

});


module.exports=mongoose.model('Order',orderSchema);