const mongoose = require('mongoose');
const { schema } = require('./user');
const category = require('./category');
const { Types } = require('../db/connection');
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    categoryId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'category'
        }
})
module.exports = mongoose.model("Product", productSchema);