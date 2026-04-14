const mongoose = require('mongoose');
// const Category = require('./category');

const prodectSchema = new mongoose.Schema(
    {

        name: {
            type: String,
            required: true
        },

        description: {
            type: String,

        },
        price: {
            type: Number,

        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category'
        },

        status: {
            type: String,
            enum: ['active', 'inactive'],
            default: 'active'
        },
            prodect_image :{
          type:String,
          default:null
       },
    },
    {
        timestamps: true
    }
)

const Prodect = mongoose.model('prodect', prodectSchema)


module.exports = Prodect;