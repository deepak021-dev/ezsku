const bcrypt = require("bcrypt")
const Category = require("../../models/category")
// const Product = require("../")


// Category Add
exports.addCategory = async (req, res) => {

    // try {
        const { name,category_image } = req.body

        if (!name) return res.status(400).json({ status: false, message: "All Fields  Requierd" })

        const existCategory = await Category.findOne({ name })

        if (existCategory) return res.status(400).json({ status: false, message: "Category Already Exists" })

        const category = new Category({ name,category_image });
        await category.save();
        res.status(200).json({ status: true, message: "Category Add successfull", id: category._id })

    // } catch (error) {
    //     res.status(500).json({ status: false, message: "Server Error" })
    // }
}


// // Category Edit

 exports.editCategory = async (req,res) => {
    try {
         const { name, description, category_id, category_image } = req.body

         if(!name)
            return res.status(400).json({message:"all fieldes is required"})

         const updatedCategory = await Category.findByIdAndUpdate(
            category_id,
            { name, description, category_image },
            { new:true }
         )

         if(!updatedCategory) return res.status(404).json({message:"User Not Found "})

        res.status(200).json ({status : true , message:"Category Edited Successfully!"})
       
        } catch (error) {
         res.status(500).json({status: false , message:"Server Error"})
       }
    }



// Get Category List
exports.getcategoryList = async (req, res) => {

    try {

        const category = await Category.find()

        res.status(200).json({ status: true, message: "Show Category List", categoryList: category })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error ", error: error })
    }
}


// Category Delete
exports.deleteCategory = async (req, res) => {

    try {
        const { id } = req.body

        const category = await Category.findById(id)
        if (!category) return res.status(400).json({ status: false, message: "Category Not Found" })

        const productsCount = await Product.countDocuments({ category: id });

        if (productsCount > 0) {

            return res.status(400).json({
                status: false,
                message: 'Category Cannot Be Deleted As It Is Associated With Products.',
            });
        }

        await Category.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: 'Category Deleted !',
        })

    } catch (error) {
        return res.status(500).json({ status: false, message: "Server Error", error: error })
    }
}





//  Category status
exports.Categorystatus = async (req, res) => {

    try {

        const { id, status } = req.body

        if (!id) return res.status(400).json({ status: false, message: " Category Id Required" })

        const  category = await  Category.findById(id)

        if (!category) return res.status(400).json({ status: false, message: " Category Not Found" })

         category.status = status

        await category.save()

        res.status(200).json({ status: true, message: "Status Change Successfully" })

    } catch (error) {
        res.status(500).json({ status: false, message: "Server error", error })
    }
}






//getOneCategory 

exports.getOneCategory = async (req, res) => {

    try {
        const { id } = req.body;

        const category = await Category.findById(id);
        if (!category) return res.status(404).json({ message: 'Category Not Found' });

        await category.save();

        res.status(200).json({ status: true, message: 'Fetch Successfully!', oneCategory : category });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Server Error' });
    }
};

























































