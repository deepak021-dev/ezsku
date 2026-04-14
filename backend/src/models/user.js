const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(

    {
        name: {
            type: String,
            required: true,
            

        },
        roleID:{
             type:Number,
             require:true,
             default:0

        },
        email: {
            type: String,
            required: true,
            unique: true,


        },


        mobile: {
            type: String,
            require: true,

        },


        country: {
            type: String,
            require: true,

        },


        countrycode: {
            type: String,
            require: true,
        },



        status: {
            type: String,
            default: true,
            require: true
        },


        otp: {
            type: String,

        },


        isotpverified: {
            type: Number
        },


        password: {
            type: String,
            //   required:true,
        },
        profile_image: {
            type: String,
            default: null
        }



    },

    {
        timestamps: true
    },



);
const User = mongoose.model('User', userSchema)


module.exports = User;
