const mongoose = require('mongoose')
const orderSchema = new mongoose.Schema({
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    items:[
        {
       productid:[{
        type: mongoose.Schema.Types.ObjectId,
        ref :'Product',
       }],


    }
    ]
},{timestamps:true})

module.exports = mongoose.model("Order", orderSchema );