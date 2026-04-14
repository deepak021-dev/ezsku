const User = require("../../models/user");
const Product = require("../../models/prodect");
const Category = require("../../models/category");

exports.getDashboardCount = async (req, res) => {
    try {
        const userCount = await User.countDocuments({roleID : 0});
        const productCount = await Product.countDocuments();
        const categoryCount = await Category.countDocuments();

        res.status(200).json({ status: true, totalUser: userCount, totalProduct: productCount, totalCategory: categoryCount });

    } catch (error) {
        res.status(500).json({status: false,message: "Server Error",error: error.message});
    }
};