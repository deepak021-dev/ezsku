const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
    {

        name: {
            type: String,
            required: true
        },

        description: {
            type: String,

        },

        status: {
            type: String,
            enum: ['active', 'inactive'],
            default: 'active'
        },
          category_image :{
          type:String,
          default:null
       },
    },
    
    {
        timestamps: true
    }
)

const Category = mongoose.model('Category', categorySchema)


module.exports = Category;